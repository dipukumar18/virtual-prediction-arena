import express from "express";
import { protect } from "../middleware/authMiddleware.js";

import {
  getCurrentRound,
  placeBet,
  getResultHistory,
  getMyBets,
} from "../controllers/gameController.js";

const router = express.Router();

/*
==========================================
           PUBLIC ROUTES
==========================================
*/

// Current Running Round
router.get("/current-round", getCurrentRound);

// Result History
router.get("/result-history", getResultHistory);


/*
==========================================
         PROTECTED ROUTES
==========================================
*/

// Place Bet
router.post("/bet", protect, placeBet);

// Logged In User Bet History
router.get("/my-bets", protect, getMyBets);

export default router;