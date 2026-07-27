import Bet from "../models/Bet.js";
import User from "../models/User.js";
import Transaction from "../models/Transaction.js";
import GameSetting from "../models/GameSetting.js";
import { getIO, userRoom } from "../socket.js";

const getColor = (number) => {

    if ([1, 3, 7, 9].includes(number)) return "Green";

    if ([2, 4, 6, 8].includes(number)) return "Red";

    if (number === 0) return "RedViolet";

    if (number === 5) return "GreenViolet";

    return "";

};

export const settleRound = async (round) => {

    try {

        const settings = await GameSetting.findOne();

        const bigMultiplier = settings?.bigMultiplier || 1.98;

        const smallMultiplier = settings?.smallMultiplier || 1.98;

        const numberMultiplier = settings?.numberMultiplier || 9;

        const colorMultiplier = 2;

        const violetMultiplier = 4.5;

        const resultNumber = Number(round.result);

        const resultColor = getColor(resultNumber);

        const resultBigSmall = round.bigSmall || (resultNumber >= 5 ? "Big" : "Small");

        const bets = await Bet.find({

            round: round._id,

            result: "pending",

        });

        console.log("========== ROUND ==========");
        console.log(round.roundId);
        console.log(bets);

        for (const bet of bets) {

            let isWinner = false;

            let winAmount = 0;

            const user = await User.findById(bet.user);

            if (!user) continue;
                        // ===========================
            // NUMBER BET
            // ===========================

            if (bet.betType === "number") {

                if (Number(bet.betValue) === resultNumber) {

                    isWinner = true;

                    winAmount = bet.amount * numberMultiplier;

                }

            }

            // ===========================
            // BIG SMALL BET
            // ===========================

            else if (bet.betType === "bigSmall") {

                if (bet.betValue === resultBigSmall) {

                    isWinner = true;

                    winAmount = Math.round(
                        bet.amount * bigMultiplier
                    );

                }

            }

            // ===========================
            // COLOR BET
            // ===========================

            else if (bet.betType === "color") {

                // GREEN

                if (

                    bet.betValue === "Green" &&

                    (

                        resultColor === "Green" ||

                        resultColor === "GreenViolet"

                    )

                ) {

                    isWinner = true;

                    winAmount =

                        resultColor === "GreenViolet"

                            ? bet.amount * violetMultiplier

                            : bet.amount * colorMultiplier;

                }

                // RED

                else if (

                    bet.betValue === "Red" &&

                    (

                        resultColor === "Red" ||

                        resultColor === "RedViolet"

                    )

                ) {

                    isWinner = true;

                    winAmount =

                        resultColor === "RedViolet"

                            ? bet.amount * violetMultiplier

                            : bet.amount * colorMultiplier;

                }
                                // VIOLET

                else if (

                    bet.betValue === "Violet" &&

                    (

                        resultNumber === 0 ||

                        resultNumber === 5

                    )

                ) {

                    isWinner = true;

                    winAmount =
                        bet.amount * violetMultiplier;

                }

            }

            // ===========================
            // SETTLEMENT
            // ===========================

            if (isWinner) {

                bet.result = "win";

                bet.winAmount = winAmount;

                user.wallet += winAmount;

                user.totalWin += winAmount;

                await Transaction.create({

                    user: user._id,

                    type: "win",

                    amount: winAmount,

                    description: `Win Amount For Round ${round.roundId}`,

                });

                // 🔥 Winner Socket Event

                getIO().to(userRoom(user._id)).emit("winner", {

                    amount: winAmount,

                    wallet: user.wallet,

                    period: round.roundId,

                });

                getIO().to(userRoom(user._id)).emit("walletUpdated", {
                    wallet: user.wallet,
                    totalWin: user.totalWin,
                    totalLoss: user.totalLoss,
                    totalBet: user.totalBet,
                    reason: "win",
                });

            }

            else {

                bet.result = "loss";

                bet.winAmount = 0;

                user.totalLoss += bet.amount;

                await Transaction.create({
                    user: user._id,
                    type: "loss",
                    amount: bet.amount,
                    description: `Loss recorded for round ${round.roundId}`,
                });

            }

            await user.save();

            if (!isWinner) {
                getIO().to(userRoom(user._id)).emit("walletUpdated", {
                    wallet: user.wallet,
                    totalWin: user.totalWin,
                    totalLoss: user.totalLoss,
                    totalBet: user.totalBet,
                    reason: "loss",
                });
            }

            await bet.save();

        }
                console.log(
            `Settlement Completed : ${round.roundId}`
        );

    }

    catch (error) {

        console.log(
            "Settlement Error :",
            error
        );

    }

};
