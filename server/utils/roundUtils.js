import GameRound from "../models/GameRound.js";
import GameSetting from "../models/GameSetting.js";

export const createNewRound = async () => {

    // Running ya Waiting Manual round already ho to wahi return karo
    const activeRound = await GameRound.findOne({
        status: {
            $in: ["running", "waiting_manual"]
        }
    });

    if (activeRound) {
        return activeRound;
    }

    const settings = await GameSetting.findOne();

    const roundDuration = settings?.roundDuration || 60;

    let round;

    while (true) {

        const lastRound = await GameRound.findOne().sort({
            roundId: -1
        });

        const nextRoundId = lastRound
            ? lastRound.roundId + 1
            : 202607070001;

        try {

            round = await GameRound.create({

                roundId: nextRoundId,

                status: "running",

                startTime: new Date(),

                endTime: new Date(
                    Date.now() + roundDuration * 1000
                ),

                totalBetAmount: 0,

                result: null,

                bigSmall: null,

                isSettled: false,

                resultDeclaredAt: null

            });

            break;

        } catch (err) {

            // Agar duplicate roundId mila to dubara try karo
            if (err.code === 11000) {

                continue;

            }

            throw err;

        }

    }

    return round;

};