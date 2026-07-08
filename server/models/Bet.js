import mongoose from "mongoose";

const betSchema = new mongoose.Schema(

    {

        user: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "User",

            required: true

        },

        round: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "GameRound",

            required: true

        },

        period: {

            type: Number,

            required: true

        },

        betType: {

            type: String,

            enum: [

                "number",

                "bigSmall",

                "color"

            ],

            required: true

        },

        betValue: {

            type: String,

            required: true

        },

        amount: {

            type: Number,

            required: true

        },

        result: {

            type: String,

            enum: [

                "pending",

                "win",

                "loss"

            ],

            default: "pending"

        },

        winAmount: {

            type: Number,

            default: 0

        }

    },

    {

        timestamps: true

    }

);

export default mongoose.model("Bet", betSchema);