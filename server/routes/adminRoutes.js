import express from "express";

import {
    getGameSettings,
    updateGameSettings,
    adminDashboard,
    declareManualResult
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

export default router;