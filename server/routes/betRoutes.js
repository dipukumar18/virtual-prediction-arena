import express from "express";
import {
    placeBet,
    getBetHistory
} from "../controllers/betController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/place", protect, placeBet);
router.get("/history", protect, getBetHistory);

export default router;