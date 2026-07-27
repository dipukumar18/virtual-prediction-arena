import Bet from "../models/Bet.js";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import GameRound from "../models/GameRound.js";
import { analyzeRoundRisk } from "./riskAnalysis.js";

export const getAdminSummary = async () => {

    try {

    const currentRound = await GameRound.findOne({ status: { $in: ["running", "waiting_manual"] } });

        if (!currentRound) {

            return {
                success: false,
                message: "No Active Round"
            };

        }

        const bets = await Bet.find({
            round: currentRound._id
        });
        const riskAnalysis = await analyzeRoundRisk(currentRound);

        let totalCollection = 0;

        let bigCollection = 0;

        let smallCollection = 0;

        const numberCollection = {

            0:0,
            1:0,
            2:0,
            3:0,
            4:0,
            5:0,
            6:0,
            7:0,
            8:0,
            9:0

        };
                bets.forEach((bet) => {

            totalCollection += bet.amount;

            if (bet.betType === "bigSmall" && bet.betValue === "Big") {

                bigCollection += bet.amount;

            }

            else if (bet.betType === "bigSmall" && bet.betValue === "Small") {

                smallCollection += bet.amount;

            }

            else if (bet.betType === "number") {

                numberCollection[bet.betValue] += bet.amount;

            }

        });

        const totalUsers = await User.countDocuments();

        const totalDeposit = await Transaction.aggregate([
            {
                $match: {
                    type: "deposit",
                    status: "approved"
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        const totalWithdraw = await Transaction.aggregate([
            {
                $match: {
                    type: "withdraw",
                    status: "approved"
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]);
                return {

            success: true,

            currentRound: {

                roundId: currentRound.roundId,

                startTime: currentRound.startTime,

                endTime: currentRound.endTime,

                totalCollection,
                scheduledManualResult: currentRound.scheduledManualResult || null,

            },

            summary: {

                totalUsers,

                totalCollection,

                bigCollection,

                smallCollection,

                numberCollection,

                totalDeposit:
                    totalDeposit.length > 0
                        ? totalDeposit[0].total
                        : 0,

                totalWithdraw:
                    totalWithdraw.length > 0
                        ? totalWithdraw[0].total
                        : 0,

                estimatedProfit:
                    totalCollection -
                    (
                        (bigCollection * 2) +
                        (smallCollection * 2)
                    )

            },
            riskAnalysis

        };

    }

    catch (error) {

        console.log(error);

        return {

            success: false,

            message: "Server Error"

        };

    }

};
