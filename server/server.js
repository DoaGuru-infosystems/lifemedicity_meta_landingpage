import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import db from "./config/db.js"


import authRoutes from "./routes/authRoutes.js";
import popupLeadRoutes from "./routes/popupLeadRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";


dotenv.config();

const app = express();

// Middleware
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

// Authentication Routes
app.use("/api/auth", authRoutes);

// Popup Lead Routes
app.use("/api/popup-leads", popupLeadRoutes);

// Appointment Routes
app.use("/api/appointments", appointmentRoutes);

// Dashboard Routes
app.use("/api/dashboard", dashboardRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Lifemedicity Backend Running");
});
// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});