import db from "../config/db.js";
import { buildLeadWhereClause, parseLeadListQuery } from "../utils/leadQueryHelpers.js";

// 1. Create Popup Lead (Public)
export const createPopupLead = async (req, res) => {
    try {
        const { fullName, email, phone } = req.body;

        if (!fullName?.trim() || !phone?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name and Phone are required."
            });
        }

        const name = fullName.trim();
        const normalizedEmail = email?.trim().toLowerCase() || null;
        const normalizedPhone = phone.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[6-9]\d{9}$/;

        if (name.length < 2 || name.length > 150) {
            return res.status(400).json({
                success: false,
                message: "Name must be between 2 and 150 characters."
            });
        }

        if (normalizedEmail && (!emailRegex.test(normalizedEmail) || normalizedEmail.length > 150)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address."
            });
        }

        if (!phoneRegex.test(normalizedPhone)) {
            return res.status(400).json({
                success: false,
                message: "Invalid mobile number."
            });
        }

        const [result] = await db.execute(
            `INSERT INTO popup_leads (full_name, email, phone)
             VALUES (?, ?, ?)`,
            [name, normalizedEmail, normalizedPhone]
        );

        return res.status(201).json({
            success: true,
            message: "Your enquiry has been submitted successfully.",
            leadId: result.insertId
        });

    } catch (error) {
        console.error("Create Popup Lead Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to submit your enquiry."
        });
    }
};


// 2. Get All Popup Leads (Admin) with pagination, search, status & date filters
export const getAllPopupLeads = async (req, res) => {
    try {
        const { page, limit, offset, search, status, from, to } = parseLeadListQuery(req.query);
        const { whereSql, params } = buildLeadWhereClause({
            search,
            status,
            from,
            to,
            searchColumns: ["full_name", "email", "phone"],
        });

        const [[countRow]] = await db.execute(
            `SELECT COUNT(*) AS total FROM popup_leads ${whereSql}`,
            params
        );

        const total = Number(countRow?.total || 0);
        const totalPages = Math.max(1, Math.ceil(total / limit));

        const [leads] = await db.execute(
            `SELECT id, full_name, email, phone, status, created_at, updated_at
             FROM popup_leads
             ${whereSql}
             ORDER BY created_at DESC
             LIMIT ${limit} OFFSET ${offset}`,
            params
        );

        return res.status(200).json({
            success: true,
            leads,
            pagination: {
                total,
                page,
                limit,
                totalPages,
            },
        });

    } catch (error) {
        console.error("Get Popup Leads Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch enquiries."
        });
    }
};


// 3. Get Single Popup Lead (Admin)
export const getPopupLeadById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID."
            });
        }

        const [leads] = await db.execute(
            `SELECT id, full_name, email, phone, status, created_at, updated_at
             FROM popup_leads
             WHERE id = ?
             LIMIT 1`,
            [id]
        );

        if (leads.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found."
            });
        }

        return res.status(200).json({
            success: true,
            lead: leads[0]
        });

    } catch (error) {
        console.error("Get Popup Lead Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch enquiry."
        });
    }
};


// 4. Update Popup Lead Status (Admin)
export const updatePopupLeadStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID."
            });
        }

        const allowedStatuses = ["new", "contacted", "closed"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead status."
            });
        }

        const [result] = await db.execute(
            `UPDATE popup_leads
             SET status = ?
             WHERE id = ?`,
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Enquiry status updated successfully."
        });

    } catch (error) {
        console.error("Update Popup Lead Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update enquiry."
        });
    }
};


// 5. Delete Popup Lead (Admin)
export const deletePopupLead = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid lead ID."
            });
        }

        const [result] = await db.execute(
            `DELETE FROM popup_leads WHERE id = ?`,
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Enquiry deleted successfully."
        });

    } catch (error) {
        console.error("Delete Popup Lead Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete enquiry."
        });
    }
};
