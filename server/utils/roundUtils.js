import GameRound from "../models/GameRound.js";
import GameSetting from "../models/GameSetting.js";
import {
    getCurrentRoundNumber,
    getRoundTimes,
} from "./timeUtils.js";

export const createNewRound = async () => {

    const settings = await GameSetting.findOne();

    const roundDuration = settings?.roundDuration || 60;

    // Current Time ke hisab se Round Number
    const roundId = getCurrentRoundNumber();

    // Agar ye round already exist karta hai to wahi return karo
    const existingRound = await GameRound.findOne({ roundId });

    if (existingRound) {

        // Agar waiting_manual me atka hua hai aur Auto Mode ON hai
        if (
            existingRound.status === "waiting_manual" &&
            settings?.autoMode === true
        ) {

            existingRound.status = "running";

            await existingRound.save();

        }

        return existingRound;

    }

    // Start Time & End Time
    const { startTime, endTime } = getRoundTimes(roundDuration);

    // New Round Create
    const round = await GameRound.create({

        roundId,

        status: "running",

        startTime,

        endTime,

        result: null,

        bigSmall: null,

        totalBetAmount: 0,

        isSettled: false,

        resultDeclaredAt: null,

    });

    return round;

};