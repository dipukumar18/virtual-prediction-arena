import Bet from "../models/Bet.js";
import User from "../models/User.js";
import GameRound from "../models/GameRound.js";
import Transaction from "../models/Transaction.js";
import GameSetting from "../models/GameSetting.js";

export const placeBet = async (req, res) => {

    try {

        const { betType, betValue, amount } = req.body;

        const numericAmount = Number(amount);

        if (!betType || !betValue || isNaN(numericAmount)) {

            return res.status(400).json({

                success: false,

                message: "All fields are required"

            });

        }

        if (numericAmount < 2) {

            return res.status(400).json({

                success: false,

                message: "Minimum Bet Amount is ₹2"

            });

        }

        const settings = await GameSetting.findOne();

        const currentRound = await GameRound.findOne({

            status: "running"

        });

        if (!currentRound) {

            return res.status(404).json({

                success: false,

                message: "No Active Round"

            });

        }

        const now = new Date();

        const remainingSeconds = Math.floor(

            (currentRound.endTime - now) / 1000

        );

        if (remainingSeconds <= settings.betLockSeconds) {

            return res.status(400).json({

                success: false,

                message: "Betting Closed"

            });

        }

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User Not Found"

            });

        }

        if (user.wallet < numericAmount) {

            return res.status(400).json({

                success: false,

                message: "Insufficient Wallet Balance"

            });

        }

        // Wallet Deduct
        user.wallet -= numericAmount;

        // Statistics
        user.totalBet += numericAmount;

        await user.save();

        const bet = await Bet.create({

            user: user._id,

            round: currentRound._id,

            period: currentRound.roundId,

            betType,

            betValue,

            amount: numericAmount

        });

        await Transaction.create({

            user: user._id,

            type: "bet",

            amount: numericAmount,

            description: `Bet placed on ${betType} (${betValue})`

        });

        return res.status(201).json({

            success: true,

            message: "Bet Placed Successfully",

            bet,

            wallet: user.wallet

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

export const getBetHistory = async (req, res) => {

    try {

        const bets = await Bet.find({

            user: req.user.id

        })

        .sort({

            createdAt: -1

        });

        return res.status(200).json({

            success: true,

            count: bets.length,

            bets

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};