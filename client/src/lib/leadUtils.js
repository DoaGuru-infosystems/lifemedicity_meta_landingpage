/**
 * Shared formatting and status helpers for admin lead views.
 */
export const LEAD_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
]

export const STATUS_BADGE_CLASSES = {
  new: 'bg-brand-blue/10 text-brand-blue border-brand-blue/20',
  contacted: 'bg-brand-orange/15 text-brand-orange-dark border-brand-orange/30',
  closed: 'bg-brand-green/15 text-brand-green-dark border-brand-green/30',
}

/**
 * Formats an ISO/MySQL timestamp for India Standard Time (Asia/Kolkata).
 */
export function formatIndiaDateTime(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)

  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

/**
 * Formats a YYYY-MM-DD date string cleanly for display.
 */
export function formatDateOnly(value) {
  if (!value) return '—'
  const isoDate = String(value).slice(0, 10)
  const date = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return String(value)

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

/**
 * Returns YYYY-MM-DD in Asia/Kolkata for date-range comparison.
 */
export function toIndiaDateKey(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}
