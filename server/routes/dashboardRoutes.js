import express from "express";
import { getDashboardStats } from "../controllers/dashboardController.js";
import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected dashboard stats endpoint
router.get("/", verifyAdmin, getDashboardStats);

export default router;
