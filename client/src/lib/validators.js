const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/

/**
 * Strips spaces, dashes, and optional +91 / 91 / leading 0 prefix from an Indian phone input.
 */
export function normalizeIndianPhone(value = '') {
  let digits = String(value).replace(/[\s\-()]/g, '')
  if (digits.startsWith('+91')) {
    digits = digits.slice(3)
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2)
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1)
  }
  return digits
}

/**
 * Validates common lead fields (Full Name, Email, 10-digit Indian mobile number).
 * Returns translation keys so UI error messages update immediately on language switch.
 */
export function validateLeadFields({ fullName = '', email = '', phone = '' }) {
  const errors = {}

  if (fullName.trim().length < 2) {
    errors.fullName = 'errors.nameRequired'
  }

  if (email.trim() && !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'errors.emailInvalid'
  }

  const normalizedPhone = normalizeIndianPhone(phone)
  if (!INDIAN_MOBILE_REGEX.test(normalizedPhone)) {
    errors.phone = 'errors.phoneInvalid'
  }

  return errors
}

/**
 * Validates appointment form fields including preferred date and message length.
 */
export function validateAppointmentFields({
  fullName = '',
  email = '',
  phone = '',
  preferredDate = '',
  message = '',
  today = '',
}) {
  const errors = validateLeadFields({ fullName, email, phone })

  if (!preferredDate) {
    errors.preferredDate = 'errors.dateRequired'
  } else if (today && preferredDate < today) {
    errors.preferredDate = 'errors.datePast'
  }

  if (message.length > 500) {
    errors.message = 'errors.messageMaxLength'
  }

  return errors
}
