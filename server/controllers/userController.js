import User from "../models/User.js";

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

    if (fullName) {

      user.fullName = fullName;

    }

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