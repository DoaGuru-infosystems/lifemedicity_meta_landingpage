import db from "../config/db.js";

/**
 * Get aggregated dashboard summary counts for popup leads and appointment leads.
 */
export const getDashboardStats = async (req, res) => {
  try {
    const [[[popupRow]], [[appointmentRow]]] = await Promise.all([
      db.execute(
        `SELECT
          COUNT(*) AS total,
          COALESCE(SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END), 0) AS newCount,
          COALESCE(SUM(CASE WHEN DATE(created_at) = CURDATE() THEN 1 ELSE 0 END), 0) AS todayCount
         FROM popup_leads`
      ),
      db.execute(
        `SELECT
          COUNT(*) AS total,
          COALESCE(SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END), 0) AS newCount,
          COALESCE(SUM(CASE WHEN DATE(created_at) = CURDATE() THEN 1 ELSE 0 END), 0) AS todayCount
         FROM appointment_leads`
      ),
    ]);

    const popupLeads = {
      total: Number(popupRow?.total || 0),
      newCount: Number(popupRow?.newCount || 0),
      todayCount: Number(popupRow?.todayCount || 0),
    };

    const appointmentLeads = {
      total: Number(appointmentRow?.total || 0),
      newCount: Number(appointmentRow?.newCount || 0),
      todayCount: Number(appointmentRow?.todayCount || 0),
    };

    return res.status(200).json({
      success: true,
      stats: {
        popupLeads,
        appointmentLeads,
        todayTotal: popupLeads.todayCount + appointmentLeads.todayCount,
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
};
