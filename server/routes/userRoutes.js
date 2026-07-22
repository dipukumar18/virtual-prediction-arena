import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
  getProfile,
  updateProfile,
  addBankDetails,
  getBankDetails,
} from "../controllers/userController.js";

const router = express.Router();

// Profile
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Bank
router.post("/bank", protect, addBankDetails);
router.get("/bank", protect, getBankDetails);

export default router;