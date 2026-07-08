import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(

    {

        user: {

            type: mongoose.Schema.Types.ObjectId,

            ref: "User",

            required: true

        },

        type: {

            type: String,

            enum: [

                "deposit",

                "withdraw",

                "bet",

                "win",

                "bonus",

                "refund"

            ],

            required: true

        },

        amount: {

            type: Number,

            required: true

        },

        status: {

            type: String,

            enum: [

                "pending",

                "approved",

                "rejected"

            ],

            default: "approved"

        },

        description: {

            type: String,

            default: ""

        }

    },

    {

        timestamps: true

    }

);

const Transaction = mongoose.model(

    "Transaction",

    transactionSchema

);

export default Transaction;