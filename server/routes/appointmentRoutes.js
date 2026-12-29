import express from "express";

import {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment
} from "../controllers/appointmentController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.post("/", createAppointment);

// Protected admin routes
router.get("/", verifyAdmin, getAllAppointments);
router.get("/:id", verifyAdmin, getAppointmentById);
router.put("/:id", verifyAdmin, updateAppointment);
router.patch("/:id/status", verifyAdmin, updateAppointmentStatus);
router.delete("/:id", verifyAdmin, deleteAppointment);

export default router;
