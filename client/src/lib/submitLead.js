import { leadService } from '../services/leadService'

/**
 * Submits landing page popup and appointment forms to the live backend API.
 *
 * @param {object} payload
 * @param {'popup' | 'appointment'} source
 */
export async function submitLead(payload, source) {
  // Honeypot spam guard: bots filling the hidden field receive a silent no-op
  if (payload.honeypot) {
    return { ok: true }
  }

  if (source === 'popup') {
    return leadService.createPopupLead({
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
    })
  }

  if (source === 'appointment') {
    return leadService.createAppointment({
      fullName: payload.fullName,
      phone: payload.phone,
      email: payload.email,
      department:
        payload.department && payload.department !== 'General Enquiry'
          ? payload.department
          : null,
      preferredDate: payload.preferredDate,
      message: payload.message || null,
    })
  }

  throw new Error(`Unsupported lead source: ${source}`)
}
