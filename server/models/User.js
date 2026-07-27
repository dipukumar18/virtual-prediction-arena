import mongoose from "mongoose";

const bankSchema = new mongoose.Schema(
  {
    accountHolder: {
      type: String,
      default: "",
    },

    accountNumber: {
      type: String,
      default: "",
    },

    ifsc: {
      type: String,
      default: "",
    },

    bankName: {
      type: String,
      default: "",
    },

    upiId: {
      type: String,
      default: "",
    },

    isAdded: {
      type: Boolean,
      default: false,
    },

    canEdit: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: false,
  }
);

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    wallet: {
      type: Number,
      default: 1000,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    active: {
      type: Boolean,
      default: true,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    // OTP Verification
    isVerified: {
      type: Boolean,
      default: false,
    },

    // Referral
    referralCode: {
      type: String,
      unique: true,
      sparse: true,
    },

    referredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    totalReferral: {
      type: Number,
      default: 0,
    },

    referralIncome: {
      type: Number,
      default: 0,
    },

    // Statistics
    totalBet: {
      type: Number,
      default: 0,
    },

    totalWin: {
      type: Number,
      default: 0,
    },

    totalLoss: {
      type: Number,
      default: 0,
    },

    // Bank Details
    bank: {
      type: bankSchema,
      default: () => ({}),
    },

    // Fraud Detection
    fraudDetected: {
      type: Boolean,
      default: false,
    },

    fraudReason: {
      type: String,
      default: "",
    },

    // Login
    lastLogin: {
      type: Date,
    },

    preferences: {
      notificationsEnabled: { type: Boolean, default: true },
      resultAlerts: { type: Boolean, default: true },
      transactionAlerts: { type: Boolean, default: true },
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;
