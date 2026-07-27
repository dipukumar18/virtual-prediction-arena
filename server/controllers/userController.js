import User from "../models/User.js";
import Bet from "../models/Bet.js";
import Transaction from "../models/Transaction.js";

// ===========================
// GET PROFILE
// ===========================

export const getProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user._id)
      .select("-password")
      .populate(
        "referredBy",
        "fullName mobile referralCode"
      );

    if (!user) {

      return res.status(404).json({

        success: false,

        message: "User Not Found",

      });

    }

    return res.status(200).json({

      success: true,

      user,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ===========================
// UPDATE PROFILE
// ===========================

export const updateProfile = async (req, res) => {

  try {

    const { fullName } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {

      return res.status(404).json({

        success: false,

        message: "User Not Found",

      });

    }

    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2 || fullName.trim().length > 80) {
      return res.status(400).json({ success: false, message: "Enter a valid full name" });
    }

    user.fullName = fullName.trim();

    await user.save();

    const updatedUser = await User.findById(user._id)
      .select("-password")
      .populate(
        "referredBy",
        "fullName mobile referralCode"
      );

    return res.status(200).json({

      success: true,

      message: "Profile Updated Successfully",

      user: updatedUser,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

export const getPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("preferences");
    return res.json({ success: true, preferences: user?.preferences || {} });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load settings" });
  }
};

export const updatePreferences = async (req, res) => {
  try {
    const allowed = ["notificationsEnabled", "resultAlerts", "transactionAlerts"];
    const updates = Object.fromEntries(allowed.filter((key) => typeof req.body[key] === "boolean").map((key) => [key, req.body[key]]));
    const user = await User.findByIdAndUpdate(req.user._id, { $set: Object.fromEntries(Object.entries(updates).map(([key, value]) => [`preferences.${key}`, value])) }, { new: true }).select("preferences");
    return res.json({ success: true, message: "Settings saved", preferences: user.preferences });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to save settings" });
  }
};

export const getActivity = async (req, res) => {
  try {
    const [bets, transactions] = await Promise.all([
      Bet.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50).select("betType betValue amount result winAmount period createdAt"),
      Transaction.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50).select("type amount status description createdAt"),
    ]);
    const activity = [
      ...bets.map((bet) => ({ id: `bet-${bet._id}`, category: "bet", title: `${bet.betType} bet: ${bet.betValue}`, detail: `${bet.result === "pending" ? "Pending" : bet.result} | Period ${bet.period}`, amount: bet.result === "win" ? bet.winAmount : -bet.amount, createdAt: bet.createdAt })),
      ...transactions.map((item) => ({ id: `transaction-${item._id}`, category: "wallet", title: `${item.type} ${item.status}`, detail: item.description || "Wallet activity", amount: ["withdraw", "bet", "loss"].includes(item.type) ? -item.amount : item.amount, createdAt: item.createdAt })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 100);
    return res.json({ success: true, activity });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Unable to load activity" });
  }
};

// ===========================
// ADD BANK DETAILS
// ===========================

export const addBankDetails = async (req, res) => {

  try {

    const {

      accountHolder,

      accountNumber,

      ifsc,

      bankName,

      upiId,

    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {

      return res.status(404).json({

        success: false,

        message: "User Not Found",

      });

    }

    // User ek hi baar add kar sakta hai
    if (
      user.bank.isAdded &&
      user.bank.canEdit === false
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Bank Details Locked. Contact Admin.",

      });

    }

    user.bank = {

      accountHolder,

      accountNumber,

      ifsc,

      bankName,

      upiId,

      isAdded: true,

      canEdit: false,

    };

    await user.save();

    return res.status(200).json({

      success: true,

      message: "Bank Details Saved",

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ===========================
// GET BANK DETAILS
// ===========================

export const getBankDetails = async (req, res) => {

  try {

    const user = await User.findById(req.user._id)
      .select("bank");

    return res.status(200).json({

      success: true,

      bank: user.bank,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};
