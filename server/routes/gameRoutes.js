import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
    getCurrentRound,
    placeBet,
} from "../controllers/gameController.js";

const router = express.Router();

router.get("/current", protect, getCurrentRound);

router.post("/bet", protect, placeBet);

export default router;