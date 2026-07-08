import mongoose from "mongoose";

const gameSettingSchema = new mongoose.Schema(
  {
    roundDuration: {
      type: Number,
      default: 60,
      min: 10,
    },

    betLockSeconds: {
      type: Number,
      default: 5,
      min: 0,
    },

    bigMultiplier: {
      type: Number,
      default: 1.98,
    },

    smallMultiplier: {
      type: Number,
      default: 1.98,
    },

    numberMultiplier: {
      type: Number,
      default: 9,
    },

    autoMode: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const GameSetting = mongoose.model("GameSetting", gameSettingSchema);

export default GameSetting;