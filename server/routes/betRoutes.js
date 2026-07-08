import express from "express";
import { placeBet } from "../controllers/betController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/place", protect, placeBet);

export default router;