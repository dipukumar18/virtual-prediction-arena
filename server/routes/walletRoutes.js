import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {

    depositRequest,

    withdrawRequest,

    getWallet,

    getTransactions

} from "../controllers/walletController.js";

const router = express.Router();

router.get("/", protect, getWallet);

router.get("/history", protect, getTransactions);

router.post("/deposit", protect, depositRequest);

router.post("/withdraw", protect, withdrawRequest);

export default router;