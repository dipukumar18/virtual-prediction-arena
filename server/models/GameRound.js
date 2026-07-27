import mongoose from "mongoose";

const gameRoundSchema = new mongoose.Schema(
  {
    roundId: {
      type: Number,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["waiting", "running", "waiting_manual", "completed"],
      default: "waiting",
    },

    startTime: {
      type: Date,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    result: {
      type: Number,
      default: null,
    },

    bigSmall: {
      type: String,
      enum: ["Big", "Small", null],
      default: null,
    },

    totalBetAmount: {
      type: Number,
      default: 0,
    },

    isSettled: {
      type: Boolean,
      default: false,
    },

    resultDeclaredAt: {
      type: Date,
      default: null,
    },

    scheduledManualResult: {
      number: { type: Number, min: 0, max: 9, default: null },
      bigSmall: { type: String, enum: ["Big", "Small", null], default: null },
      savedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
      savedAt: { type: Date, default: null },
    },
  },
  {
    timestamps: true,
  }
);

gameRoundSchema.index({ roundId: -1 });

const GameRound = mongoose.model("GameRound", gameRoundSchema);

export default GameRound;
