import db from "../config/db.js";
import { buildLeadWhereClause, parseLeadListQuery } from "../utils/leadQueryHelpers.js";

// Allowed appointment statuses
const allowedStatuses = ["new", "contacted", "closed"];

// Validate appointment date (YYYY-MM-DD)
const isValidDate = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;

  const parsedDate = new Date(`${date}T00:00:00Z`);

  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date
  );
};

// 1. Create Appointment (Public)
export const createAppointment = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      email,
      department,
      preferredDate,
      message
    } = req.body;

    if (!fullName?.trim() || !phone?.trim() || !preferredDate) {
      return res.status(400).json({
        success: false,
        message: "Name, phone and preferred date are required."
      });
    }

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email?.trim().toLowerCase() || null;

    if (cleanName.length < 2 || cleanName.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 2 and 150 characters."
      });
    }

    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit Indian mobile number."
      });
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (!isValidDate(preferredDate)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid preferred date."
      });
    }

    const [result] = await db.execute(
      `INSERT INTO appointment_leads
      (full_name, phone, email, department, preferred_date, message)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        cleanName,
        cleanPhone,
        cleanEmail,
        department?.trim() || null,
        preferredDate,
        message?.trim() || null
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Appointment request submitted successfully.",
      appointmentId: result.insertId
    });

  } catch (error) {
    console.error("Create appointment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit appointment request."
    });
  }
};


// 2. Get All Appointments (Admin) with pagination, search, status, department & date filters
export const getAllAppointments = async (req, res) => {
  try {
    const { page, limit, offset, search, status, from, to } = parseLeadListQuery(req.query);
    const department = String(req.query.department ?? "").trim();
    const preferredDate = String(req.query.preferredDate ?? "").trim();

    const extraConditions = [];
    const extraParams = [];

    if (department) {
      if (department === "General Enquiry") {
        extraConditions.push("department IS NULL");
      } else {
        extraConditions.push("department = ?");
        extraParams.push(department);
      }
    }

    if (preferredDate && isValidDate(preferredDate)) {
      extraConditions.push("preferred_date = ?");
      extraParams.push(preferredDate);
    }

    const { whereSql, params } = buildLeadWhereClause({
      search,
      status,
      from,
      to,
      searchColumns: ["full_name", "phone", "email", "department", "message"],
      extraConditions,
      extraParams,
    });

    const [[countRow]] = await db.execute(
      `SELECT COUNT(*) AS total FROM appointment_leads ${whereSql}`,
      params
    );

    const total = Number(countRow?.total || 0);
    const totalPages = Math.max(1, Math.ceil(total / limit));

    const [appointments] = await db.execute(
      `SELECT * FROM appointment_leads
       ${whereSql}
       ORDER BY created_at DESC
       LIMIT ${limit} OFFSET ${offset}`,
      params
    );

    return res.status(200).json({
      success: true,
      appointments,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    });

  } catch (error) {
    console.error("Get appointments error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointments."
    });
  }
};


// 3. Get Single Appointment (Admin)
export const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id) || Number(id) < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID."
      });
    }

    const [appointments] = await db.execute(
      "SELECT * FROM appointment_leads WHERE id = ?",
      [id]
    );

    if (appointments.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found."
      });
    }

    return res.status(200).json({
      success: true,
      appointment: appointments[0]
    });

  } catch (error) {
    console.error("Get appointment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointment."
    });
  }
};


// 4. Update Appointment Details (Admin)
export const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      fullName,
      phone,
      email,
      department,
      preferredDate,
      message
    } = req.body;

    if (!/^\d+$/.test(id) || Number(id) < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID."
      });
    }

    if (!fullName?.trim() || !phone?.trim() || !email?.trim() || !preferredDate) {
      return res.status(400).json({
        success: false,
        message: "Name, phone, email and preferred date are required."
      });
    }

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (
      cleanName.length < 2 ||
      cleanName.length > 150 ||
      !/^[6-9]\d{9}$/.test(cleanPhone) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      !isValidDate(preferredDate)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid appointment details."
      });
    }

    const [result] = await db.execute(
      `UPDATE appointment_leads
       SET full_name = ?, phone = ?, email = ?,
           department = ?, preferred_date = ?, message = ?
       WHERE id = ?`,
      [
        cleanName,
        cleanPhone,
        cleanEmail,
        department?.trim() || null,
        preferredDate,
        message?.trim() || null,
        id
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment updated successfully."
    });

  } catch (error) {
    console.error("Update appointment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update appointment."
    });
  }
};


// 5. Update Appointment Status (Admin)
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!/^\d+$/.test(id) || Number(id) < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID."
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Use new, contacted or closed."
      });
    }

    const [result] = await db.execute(
      "UPDATE appointment_leads SET status = ? WHERE id = ?",
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment status updated successfully."
    });

  } catch (error) {
    console.error("Update appointment status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update appointment status."
    });
  }
};


// 6. Delete Appointment (Admin)
export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id) || Number(id) < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID."
      });
    }

    const [result] = await db.execute(
      "DELETE FROM appointment_leads WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment deleted successfully."
    });

  } catch (error) {
    console.error("Delete appointment error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete appointment."
    });
  }
};
