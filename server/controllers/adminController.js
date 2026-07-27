import GameSetting from "../models/GameSetting.js";
import { getAdminSummary } from "../services/adminSummary.js";
import GameRound from "../models/GameRound.js";
import { settleRound } from "../services/betSettlement.js";
import { createNewRound } from "../utils/roundUtils.js";
import { getIO } from "../socket.js";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";
import Bet from "../models/Bet.js";
import BankDetails from "../models/BankDetails.js";
import { userRoom } from "../socket.js";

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

        const { number, bigSmall } = req.body;

        if (!Number.isInteger(Number(number)) || Number(number) < 0 || Number(number) > 9) {

            return res.status(400).json({
                success: false,
                message: "Number must be between 0 and 9",
            });

        }

        const derivedBigSmall = Number(number) >= 5 ? "Big" : "Small";
        if (bigSmall && bigSmall !== derivedBigSmall) {
            return res.status(400).json({
                success: false,
                message: `Number ${number} must use ${derivedBigSmall}`,
            });
        }

        const currentRound = await GameRound.findOne({
            status: { $in: ["running", "waiting_manual"] },
        });

        if (!currentRound) {

            return res.status(404).json({
                success: false,
                message: "No active round found",
            });

        }

        if (new Date() >= new Date(currentRound.endTime)) {
            return res.status(409).json({ success: false, message: "This round has ended; wait for the next round" });
        }
        currentRound.scheduledManualResult = { number: Number(number), bigSmall: derivedBigSmall, savedBy: req.user._id, savedAt: new Date() };

        await currentRound.save();

        return res.status(200).json({
            success: true,
            message: "Manual result saved. You can edit it until this round ends.",
            roundId: currentRound.roundId,
            scheduledResult: currentRound.scheduledManualResult,
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Server Error",
        });

    }
};

export const getPaymentRequests = async (req, res) => {
    try {
        const { type, status = "pending" } = req.query;
        if (!['deposit', 'withdraw'].includes(type)) {
            return res.status(400).json({ success: false, message: "Payment type is required" });
        }
        const transactions = await Transaction.find({ type, status })
            .populate("user", "fullName mobile wallet")
            .sort({ createdAt: -1 });
        return res.status(200).json({ success: true, transactions });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const getUsers = async (req, res) => {
    try {
        const search = String(req.query.search || "").trim();
        const filter = search ? { $or: [{ fullName: { $regex: search, $options: "i" } }, { mobile: { $regex: search, $options: "i" } }] } : {};
        const users = await User.find(filter).select("fullName mobile wallet role isBlocked active totalBet totalWin totalLoss lastLogin createdAt").sort({ createdAt: -1 }).limit(100);
        return res.json({ success: true, users });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Unable to load users" });
    }
};

export const getUserDetails = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).select("-password");
        if (!user) return res.status(404).json({ success: false, message: "User not found" });
        const [transactions, bets, banks] = await Promise.all([
            Transaction.find({ user: user._id }).sort({ createdAt: -1 }).limit(30),
            Bet.find({ user: user._id }).sort({ createdAt: -1 }).limit(30),
            BankDetails.find({ user: user._id }).select("accountLabel accountHolderName bankName accountNumber ifscCode upiId isDefault isVerified"),
        ]);
        return res.json({ success: true, user, transactions, bets, banks });
    } catch (error) {
        return res.status(400).json({ success: false, message: "Unable to load user details" });
    }
};

export const updatePaymentRequest = async (req, res) => {
    try {
        const { status } = req.body;
        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid payment status" });
        }
        const transaction = await Transaction.findById(req.params.transactionId);
        if (!transaction || transaction.status !== 'pending') {
            return res.status(404).json({ success: false, message: "Pending payment request not found" });
        }
        const user = await User.findById(transaction.user);
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        transaction.status = status;
        if (transaction.type === 'deposit' && status === 'approved') user.wallet += transaction.amount;
        if (transaction.type === 'withdraw' && status === 'rejected') user.wallet += transaction.amount;

        await Promise.all([transaction.save(), user.save()]);
        getIO().to(userRoom(user._id)).emit("walletUpdated", {
            wallet: user.wallet, totalWin: user.totalWin, totalLoss: user.totalLoss, totalBet: user.totalBet,
            reason: `${transaction.type}_${status}`,
        });
        return res.status(200).json({ success: true, message: `Request ${status}`, transaction });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};
