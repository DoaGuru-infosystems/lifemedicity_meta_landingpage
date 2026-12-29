import express from "express";

import {
    createPopupLead,
    getAllPopupLeads,
    getPopupLeadById,
    updatePopupLeadStatus,
    deletePopupLead
} from "../controllers/popupLeadController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public endpoint
router.post("/", createPopupLead);

// Protected admin endpoints
router.get("/", verifyAdmin, getAllPopupLeads);
router.get("/:id", verifyAdmin, getPopupLeadById);
router.patch("/:id/status", verifyAdmin, updatePopupLeadStatus);
router.delete("/:id", verifyAdmin, deletePopupLead);

export default router;
