import GameSetting from "../models/GameSetting.js";
import { getAdminSummary } from "../services/adminSummary.js";
import GameRound from "../models/GameRound.js";
import { settleRound } from "../services/betSettlement.js";
import { createNewRound } from "../utils/roundUtils.js";

export const getGameSettings = async (req, res) => {
    try {

        let settings = await GameSetting.findOne();

        if (!settings) {

            settings = await GameSetting.create({
                roundDuration: 60,
                betLockSeconds: 5,
                bigMultiplier: 1.98,
                smallMultiplier: 1.98,
                numberMultiplier: 9,
                autoMode: true,
            });

        }

        return res.status(200).json({
            success: true,
            settings,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Server Error",
        });

    }
};

export const updateGameSettings = async (req, res) => {

    try {

        let settings = await GameSetting.findOne();

        if (!settings) {
            settings = await GameSetting.create({});
        }

        const {
            roundDuration,
            betLockSeconds,
            bigMultiplier,
            smallMultiplier,
            numberMultiplier,
            autoMode,
        } = req.body;

        if (roundDuration !== undefined)
            settings.roundDuration = roundDuration;

        if (betLockSeconds !== undefined)
            settings.betLockSeconds = betLockSeconds;

        if (bigMultiplier !== undefined)
            settings.bigMultiplier = bigMultiplier;

        if (smallMultiplier !== undefined)
            settings.smallMultiplier = smallMultiplier;

        if (numberMultiplier !== undefined)
            settings.numberMultiplier = numberMultiplier;

        if (autoMode !== undefined)
            settings.autoMode = autoMode;

        await settings.save();

        return res.status(200).json({
            success: true,
            message: "Settings Updated Successfully",
            settings,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Server Error",
        });

    }
};

export const adminDashboard = async (req, res) => {

    try {

        const summary = await getAdminSummary();

        if (!summary.success) {
            return res.status(400).json(summary);
        }

        return res.status(200).json(summary);

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Server Error",
        });

    }
};

export const declareManualResult = async (req, res) => {

    try {

        const { number } = req.body;

        if (number < 0 || number > 9) {

            return res.status(400).json({
                success: false,
                message: "Number must be between 0 and 9",
            });

        }

        const currentRound = await GameRound.findOne({
            status: "waiting_manual",
        });

        if (!currentRound) {

            return res.status(404).json({
                success: false,
                message: "No Waiting Manual Round Found",
            });

        }

        currentRound.result = number;
        currentRound.bigSmall = number >= 5 ? "Big" : "Small";
        currentRound.status = "completed";
        currentRound.resultDeclaredAt = new Date();

        await currentRound.save();

        if (!currentRound.isSettled) {

            await settleRound(currentRound);

            currentRound.isSettled = true;

            await currentRound.save();

        }

        const nextRound = await createNewRound();

        return res.status(200).json({
            success: true,
            message: "Manual Result Declared Successfully",
            result: number,
            nextRound: nextRound.roundId,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Server Error",
        });

    }
};