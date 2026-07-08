import GameRound from "../models/GameRound.js";
import Bet from "../models/Bet.js";
import User from "../models/User.js";
import GameSetting from "../models/GameSetting.js";

export const getCurrentRound = async (req, res) => {

    try {

        const round = await GameRound.findOne({
            status: {
                $in: ["running", "waiting_manual"]
            }
        });

        if (!round) {

            return res.status(503).json({

                success: false,

                message: "Game Engine Initializing"

            });

        }

        const remainingSeconds = Math.max(

            0,

            Math.floor(

                (new Date(round.endTime) - new Date()) / 1000

            )

        );

        return res.status(200).json({

            success: true,

            round,

            remainingSeconds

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

export const placeBet = async (req, res) => {

    try {

        const {

            betType,

            betValue,

            amount

        } = req.body;

        const round = await GameRound.findOne({

            status: "running"

        });

        if (!round) {

            return res.status(400).json({

                success: false,

                message: "No Active Round"

            });

        }

        const settings = await GameSetting.findOne();

        const betLockSeconds = settings?.betLockSeconds || 5;

        const remainingSeconds = Math.floor(

            (new Date(round.endTime) - new Date()) / 1000

        );

        if (remainingSeconds <= betLockSeconds) {

            return res.status(400).json({

                success: false,

                message: "Betting Closed"

            });

        }

        const user = await User.findById(req.user._id);

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User Not Found"

            });

        }

        if (user.wallet < amount) {

            return res.status(400).json({

                success: false,

                message: "Insufficient Wallet Balance"

            });

        }

        user.wallet -= amount;

        user.totalBet += 1;

        await user.save();

        const bet = await Bet.create({

            user: user._id,

            round: round._id,

            period: round.roundId,

            betType,

            betValue,

            amount

        });

        round.totalBetAmount += amount;

        await round.save();

        return res.status(201).json({

            success: true,

            message: "Bet Placed Successfully",

            bet,

            wallet: user.wallet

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

export const getResultHistory = async (req, res) => {

    try {

        const history = await GameRound.find({
            status: "completed"
        })
            .sort({ roundId: -1 })
            .limit(20)
            .select("roundId result bigSmall totalBetAmount createdAt");

        return res.status(200).json({

            success: true,

            history

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};