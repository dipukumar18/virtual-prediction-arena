import GameRound from "../models/GameRound.js";
import Bet from "../models/Bet.js";
import User from "../models/User.js";
import GameSetting from "../models/GameSetting.js";
import Transaction from "../models/Transaction.js";
import { getIO, userRoom } from "../socket.js";

export const getCurrentRound = async (req, res) => {

  try {

    const round = await GameRound.findOne({
      status: {
        $in: ["running", "waiting_manual"],
      },
    }).sort({ startTime: -1 });

    if (!round) {

      return res.status(503).json({
        success: false,
        message: "Game Engine Initializing",
      });

    }

    const serverTime = Date.now();

    const endTime = new Date(round.endTime).getTime();

    const remainingSeconds = Math.max(
      0,
      Math.ceil((endTime - serverTime) / 1000)
    );

    return res.status(200).json({

      success: true,

      round,

      serverTime,

      endTime: round.endTime,

      remainingSeconds,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

export const placeBet = async (req, res) => {

  try {

    const { betType, betValue, amount } = req.body;
    const numericAmount = Number(amount);
    const validBet =
      (betType === "number" && /^[0-9]$/.test(String(betValue))) ||
      (betType === "bigSmall" && ["Big", "Small"].includes(betValue)) ||
      (betType === "color" && ["Green", "Red", "Violet"].includes(betValue));

    if (!validBet || !Number.isFinite(numericAmount) || numericAmount < 2) {

      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });

    }

    const round = await GameRound.findOne({
      status: "running",
    });

    if (!round) {

      return res.status(400).json({
        success: false,
        message: "No Active Round",
      });

    }

    const settings = await GameSetting.findOne();

    const betLockSeconds = settings?.betLockSeconds || 5;

    const remainingSeconds = Math.ceil(
      (new Date(round.endTime).getTime() - Date.now()) / 1000
    );

    if (remainingSeconds <= betLockSeconds) {

      return res.status(400).json({
        success: false,
        message: "Betting Closed",
      });

    }

    const user = await User.findById(req.user._id);

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });

    }

    if (user.wallet < numericAmount) {

      return res.status(400).json({
        success: false,
        message: "Insufficient Wallet Balance",
      });

    }

    user.wallet -= numericAmount;

    user.totalBet += numericAmount;

    await user.save();

    await Transaction.create({
      user: user._id,
      type: "bet",
      amount: numericAmount,
      description: `Bet placed on ${betType} (${betValue})`,
    });

    const bet = await Bet.create({

      user: user._id,

      round: round._id,

      period: round.roundId,

      betType,

      betValue,

      amount: numericAmount,

    });

    round.totalBetAmount += numericAmount;

    await round.save();

    getIO().to(userRoom(user._id)).emit("walletUpdated", {
      wallet: user.wallet,
      totalWin: user.totalWin,
      totalLoss: user.totalLoss,
      totalBet: user.totalBet,
      reason: "bet",
    });

    return res.status(201).json({

      success: true,

      message: "Bet Placed Successfully",

      bet,

      wallet: user.wallet,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};
export const getResultHistory = async (req, res) => {

  try {

    const history = await GameRound.find({
      status: "completed",
    })
      .sort({ roundId: -1 })
      .limit(20)
      .select(
        "roundId result bigSmall totalBetAmount createdAt"
      );

    return res.status(200).json({

      success: true,

      history,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

export const getMyBets = async (req, res) => {

  try {

    const bets = await Bet.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json({

      success: true,

      bets,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};
