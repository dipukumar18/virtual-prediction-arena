import express from "express";

import {

  addBankDetails,
  getBankDetails,

} from "../controllers/bankController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/add",
  protect,
  addBankDetails
);

router.get(
  "/me",
  protect,
  getBankDetails
);

router.get("/accounts", protect, getBankDetails);

export default router;
