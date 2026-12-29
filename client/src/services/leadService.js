import { apiRequest } from './api'

function buildQueryString(params = {}) {
  const sp = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      sp.set(key, String(value))
    }
  })
  const qs = sp.toString()
  return qs ? `?${qs}` : ''
}

/**
 * Lead & Appointment API service matching server/routes/popupLeadRoutes.js,
 * server/routes/appointmentRoutes.js, and server/routes/dashboardRoutes.js.
 */
export const leadService = {
  async getDashboardStats(signal) {
    const data = await apiRequest('/api/dashboard', { method: 'GET', signal })
    return data?.stats ?? null
  },

  // Popup leads
  async createPopupLead(payload) {
    return apiRequest('/api/popup-leads', {
      method: 'POST',
      body: payload,
    })
  },

  async getPopupLeads(params = {}, signal) {
    const qs = buildQueryString(params)
    const data = await apiRequest(`/api/popup-leads${qs}`, {
      method: 'GET',
      signal,
    })
    return {
      leads: data?.leads ?? [],
      pagination: data?.pagination ?? {
        total: (data?.leads ?? []).length,
        page: params.page || 1,
        limit: params.limit || 10,
        totalPages: 1,
      },
    }
  },

  async getPopupLeadById(id, signal) {
    const data = await apiRequest(`/api/popup-leads/${id}`, {
      method: 'GET',
      signal,
    })
    return data?.lead ?? null
  },

  async updatePopupLeadStatus(id, status) {
    return apiRequest(`/api/popup-leads/${id}/status`, {
      method: 'PATCH',
      body: { status },
    })
  },

  async deletePopupLead(id) {
    return apiRequest(`/api/popup-leads/${id}`, {
      method: 'DELETE',
    })
  },

  // Appointment leads
  async createAppointment(payload) {
    return apiRequest('/api/appointments', {
      method: 'POST',
      body: payload,
    })
  },

  async getAppointmentLeads(params = {}, signal) {
    const qs = buildQueryString(params)
    const data = await apiRequest(`/api/appointments${qs}`, {
      method: 'GET',
      signal,
    })
    return {
      appointments: data?.appointments ?? [],
      pagination: data?.pagination ?? {
        total: (data?.appointments ?? []).length,
        page: params.page || 1,
        limit: params.limit || 10,
        totalPages: 1,
      },
    }
  },

  async getAppointmentById(id, signal) {
    const data = await apiRequest(`/api/appointments/${id}`, {
      method: 'GET',
      signal,
    })
    return data?.appointment ?? null
  },

  async updateAppointmentStatus(id, status) {
    return apiRequest(`/api/appointments/${id}/status`, {
      method: 'PATCH',
      body: { status },
    })
  },

  async deleteAppointment(id) {
    return apiRequest(`/api/appointments/${id}`, {
      method: 'DELETE',
    })
  },
}
