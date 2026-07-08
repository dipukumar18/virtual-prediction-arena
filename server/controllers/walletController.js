import Transaction from "../models/Transaction.js";

import User from "../models/User.js";

export const depositRequest = async (req, res) => {

    try {

        const { amount } = req.body;

        if (!amount || amount <= 0) {

            return res.status(400).json({

                success: false,

                message: "Invalid Amount"

            });

        }

        const transaction = await Transaction.create({

            user: req.user._id,

            type: "deposit",

            amount,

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

        const { amount } = req.body;

        if (!amount || amount <= 0) {

            return res.status(400).json({

                success: false,

                message: "Invalid Amount"

            });

        }

        const user = await User.findById(req.user._id);

        if (user.wallet < amount) {

            return res.status(400).json({

                success: false,

                message: "Insufficient Wallet Balance"

            });

        }
                const transaction = await Transaction.create({

            user: req.user._id,

            type: "withdraw",

            amount,

            status: "pending",

            description: "Withdraw Request"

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