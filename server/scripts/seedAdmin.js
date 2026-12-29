import "dotenv/config";
import db from "../config/db.js";
import bcrypt from "bcrypt";

const seedAdmin = async () => {
    try {
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        // Validate environment variables
        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin environment variables are missing.");
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error("Admin password must be at least 12 characters.");
        }

        const email = ADMIN_EMAIL.trim().toLowerCase();

        // Check whether admin already exists
        const [existingAdmin] = await db.execute(
            "SELECT id FROM admins WHERE email = ? LIMIT 1",
            [email]
        );

        if (existingAdmin.length > 0) {
            console.log("Admin account already exists.");
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

        // Create admin
        const [result] = await db.execute(
            `INSERT INTO admins (name, email, password, role, is_active)
             VALUES (?, ?, ?, ?, ?)`,
            [
                ADMIN_NAME.trim(),
                email,
                hashedPassword,
                "admin",
                1
            ]
        );

        console.log("Admin account created successfully.");
        console.log("Admin ID:", result.insertId);
        console.log("Admin Email:", email);

    } catch (error) {
        console.error("Admin seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        await db.end();
    }
};

seedAdmin();
