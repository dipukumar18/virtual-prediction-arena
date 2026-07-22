import mongoose from "mongoose";

const bankDetailsSchema = new mongoose.Schema(

  {

    user: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,

      unique: true,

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

const BankDetails = mongoose.model(
  "BankDetails",
  bankDetailsSchema
);

export default BankDetails;