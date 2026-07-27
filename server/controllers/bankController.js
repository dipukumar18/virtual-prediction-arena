import BankDetails from "../models/BankDetails.js";

// ======================================
// ADD BANK DETAILS
// ======================================

export const addBankDetails = async (req, res) => {

  try {

    const {

      accountHolderName,
      bankName,
      accountNumber,
      ifscCode,
      upiId,
      accountLabel,
      bankId,

    } = req.body;

    if (
      !accountHolderName ||
      !bankName ||
      !accountNumber ||
      !ifscCode
    ) {

      return res.status(400).json({

        success: false,

        message: "All required fields are mandatory",

      });

    }

    const existing = bankId ? await BankDetails.findOne({ _id: bankId, user: req.user._id }) : null;

    if (existing) {

      if (!existing.canEdit) {

        return res.status(403).json({

          success: false,

          message:
            "You cannot edit bank details. Contact Admin.",

        });

      }

      existing.accountHolderName = accountHolderName;
      existing.bankName = bankName;
      existing.accountNumber = accountNumber;
      existing.ifscCode = ifscCode;
      existing.upiId = upiId;

      existing.canEdit = false;

      await existing.save();

      return res.status(200).json({

        success: true,

        message: "Bank Details Updated",

        bank: existing,

      });

    }

    const bankCount = await BankDetails.countDocuments({ user: req.user._id });
    if (bankCount >= 5) {
      return res.status(400).json({ success: false, message: "You can save up to five bank accounts" });
    }

    const bank = await BankDetails.create({

      user: req.user._id,

      accountHolderName,

      bankName,

      accountNumber,

      ifscCode,

      upiId,

      accountLabel: accountLabel || `Bank account ${bankCount + 1}`,

      isDefault: bankCount === 0,

      canEdit: false,

    });

    return res.status(201).json({

      success: true,

      message: "Bank Details Added Successfully",

      bank,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};

// ======================================
// GET BANK DETAILS
// ======================================

export const getBankDetails = async (req, res) => {

  try {

    const banks = await BankDetails.find({ user: req.user._id }).sort({ isDefault: -1, createdAt: -1 });
    const bank = banks[0] || null;

    return res.status(200).json({

      success: true,

      bank,

      banks,

    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};
