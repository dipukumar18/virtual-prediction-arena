import express from "express";

import {
    getGameSettings,
    updateGameSettings,
    adminDashboard,
    declareManualResult,
    getPaymentRequests,
    updatePaymentRequest,
    getUsers,
    getUserDetails
} from "../controllers/adminController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Dashboard
router.get(
    "/dashboard",
    protect,
    adminOnly,
    adminDashboard
);

// Manual Result
router.post(
    "/manual-result",
    protect,
    adminOnly,
    declareManualResult
);

// Game Settings
router.get(
    "/settings",
    protect,
    adminOnly,
    getGameSettings
);

router.put(
    "/settings",
    protect,
    adminOnly,
    updateGameSettings
);

router.get("/payments", protect, adminOnly, getPaymentRequests);
router.patch("/payments/:transactionId", protect, adminOnly, updatePaymentRequest);
router.get("/users", protect, adminOnly, getUsers);
router.get("/users/:userId", protect, adminOnly, getUserDetails);

export default router;
