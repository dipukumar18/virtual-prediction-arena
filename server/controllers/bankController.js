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

    const existing = await BankDetails.findOne({

      user: req.user._id,

    });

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

    const bank = await BankDetails.create({

      user: req.user._id,

      accountHolderName,

      bankName,

      accountNumber,

      ifscCode,

      upiId,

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

    const bank = await BankDetails.findOne({

      user: req.user._id,

    });

    return res.status(200).json({

      success: true,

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