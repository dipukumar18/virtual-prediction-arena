import mongoose from "mongoose";

const bankDetailsSchema = new mongoose.Schema(

  {

    user: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,


    },

    accountLabel: {
      type: String,
      default: "Bank account",
      trim: true,
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    accountHolderName: {

      type: String,

      required: true,

    },

    bankName: {

      type: String,

      required: true,

    },

    accountNumber: {

      type: String,

      required: true,

    },

    ifscCode: {

      type: String,

      required: true,

    },

    upiId: {

      type: String,

      default: "",

    },

    isVerified: {

      type: Boolean,

      default: false,

    },

    canEdit: {

      type: Boolean,

      default: true,

    },

  },

  {

    timestamps: true,

  }

);

bankDetailsSchema.index({ user: 1, accountNumber: 1 }, { unique: true });

const BankDetails = mongoose.model(
  "BankDetails",
  bankDetailsSchema
);

export default BankDetails;
