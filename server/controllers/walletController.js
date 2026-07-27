import Transaction from "../models/Transaction.js";

import User from "../models/User.js";
import BankDetails from "../models/BankDetails.js";
import { getIO, userRoom } from "../socket.js";

export const depositRequest = async (req, res) => {

    try {

        const numericAmount = Number(req.body.amount);

        if (!Number.isFinite(numericAmount) || numericAmount <= 0) {

            return res.status(400).json({

                success: false,

                message: "Invalid Amount"

            });

        }

        const transaction = await Transaction.create({

            user: req.user._id,

            type: "deposit",

            amount: numericAmount,

            status: "pending",

            description: "Deposit Request"

        });

        return res.status(201).json({

            success: true,

            message: "Deposit Request Submitted",

            transaction

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

export const withdrawRequest = async (req, res) => {

    try {

        const numericAmount = Number(req.body.amount);
        const { bankId } = req.body;

        if (!Number.isFinite(numericAmount) || numericAmount < 150) {

            return res.status(400).json({

                success: false,

                message: "Minimum withdrawal amount is ₹150"

            });

        }

        const user = await User.findById(req.user._id);

        const bank = bankId ? await BankDetails.findOne({ _id: bankId, user: req.user._id }) : null;

        if (!bank) {
            return res.status(400).json({
                success: false,
                message: "Select a saved bank account before withdrawing",
            });
        }

        if (user.wallet < numericAmount) {

            return res.status(400).json({

                success: false,

                message: "Insufficient Wallet Balance"

            });

        }
        // Reserve funds while the withdrawal is waiting for admin review.
        user.wallet -= numericAmount;
        await user.save();

        const transaction = await Transaction.create({

            user: req.user._id,

            bankAccount: bank._id,

            type: "withdraw",

            amount: numericAmount,

            status: "pending",

            description: "Withdraw Request"

        });

        getIO().to(userRoom(user._id)).emit("walletUpdated", {
            wallet: user.wallet,
            totalWin: user.totalWin,
            totalLoss: user.totalLoss,
            totalBet: user.totalBet,
            reason: "withdraw_pending",
        });

        return res.status(201).json({

            success: true,

            message: "Withdraw Request Submitted",

            transaction

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

export const getWallet = async (req, res) => {

    try {

        const user = await User.findById(req.user._id).select("-password");

        return res.status(200).json({

            success: true,

            wallet: user.wallet,

            totalWin: user.totalWin,

            totalLoss: user.totalLoss,

            totalBet: user.totalBet

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

export const getTransactions = async (req, res) => {

    try {

        const transactions = await Transaction.find({

            user: req.user._id

        }).sort({

            createdAt: -1

        });

        return res.status(200).json({

            success: true,

            transactions

        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};
