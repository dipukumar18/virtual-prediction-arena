import Bet from "../models/Bet.js";
import User from "../models/User.js";
import GameRound from "../models/GameRound.js";
import Transaction from "../models/Transaction.js";
import GameSetting from "../models/GameSetting.js";

export const placeBet = async (req, res) => {

    try {

        const { betType, betValue, amount } = req.body;

        if (!betType || !betValue || !amount) {

            return res.status(400).json({

                success: false,

                message: "All fields are required"

            });

        }

        if (amount <= 0) {

            return res.status(400).json({

                success: false,

                message: "Invalid Amount"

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

        if (user.wallet < amount) {

            return res.status(400).json({

                success: false,

                message: "Insufficient Wallet Balance"

            });

        }

        user.wallet -= amount;

        await user.save();
                const bet = await Bet.create({

            user: user._id,

            round: currentRound._id,

            period: currentRound.roundId,

            betType,

            betValue,

            amount

        });

        await Transaction.create({

            user: user._id,

            type: "bet",

            amount,

            description: `Bet placed on ${betType} (${betValue})`

        });

        res.status(201).json({

            success: true,

            message: "Bet Placed Successfully",

            bet,

            wallet: user.wallet

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};