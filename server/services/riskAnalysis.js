import Bet from "../models/Bet.js";

export const analyzeRoundRisk = async (round) => {

    try {

        const bets = await Bet.find({

            round: round._id,

            result: "pending"

        });

        const report = [];

        for (let number = 0; number <= 9; number++) {

            let payout = 0;

            bets.forEach((bet) => {

                if (bet.betType === "number") {

                    if (Number(bet.betValue) === number) {

                        payout += bet.amount * 10;

                    }

                }

                else if (bet.betType === "big") {

                    if (number >= 5) {

                        payout += bet.amount * 2;

                    }

                }

                else if (bet.betType === "small") {

                    if (number <= 4) {

                        payout += bet.amount * 2;

                    }

                }

            });

            report.push({

                number,

                payout

            });

        }
                // Lowest payout first
        report.sort((a, b) => a.payout - b.payout);

        const recommended = report[0];

        const highestRisk = report[report.length - 1];

        return {

            success: true,

            recommendation: {

                result: recommended.number,

                expectedPayout: recommended.payout,

                risk: recommended.payout === 0 ? "VERY LOW" : "LOW"

            },

            highestRisk: {

                result: highestRisk.number,

                expectedPayout: highestRisk.payout,

                risk: "HIGH"

            },

            report

        };

    }

    catch (error) {

        console.log(error);

        return {

            success: false,

            message: "Risk Analysis Failed"

        };

    }

};