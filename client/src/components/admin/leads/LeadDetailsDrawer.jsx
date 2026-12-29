import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Mail, Phone, Trash2, X } from 'lucide-react'
import {
  LEAD_STATUSES,
  STATUS_BADGE_CLASSES,
  formatIndiaDateTime,
} from '../../../lib/leadUtils'

/**
 * Slide-over details drawer showing full lead info, status control, and delete trigger.
 */
export function LeadDetailsDrawer({
  lead,
  title = 'Lead Details',
  extraFields = [],
  onClose,
  onStatusChange,
  onDelete,
  isUpdating = false,
  isDeleting = false,
}) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!lead) return undefined
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [lead, onClose])

  return (
    <AnimatePresence>
      {lead && (
        <div
          className="fixed inset-0 z-40 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{
              type: 'spring',
              damping: 28,
              stiffness: 300,
              duration: shouldReduceMotion ? 0.05 : undefined,
            }}
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-white shadow-2xl overflow-y-auto"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-green-dark">
                    {title}
                  </p>
                  <h2 className="mt-0.5 font-heading text-lg font-bold text-brand-navy">
                    {lead.full_name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close details drawer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-brand-navy cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Body */}
              <div className="space-y-5 p-6">
                {/* Quick contact */}
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`tel:+91${lead.phone}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-brand-navy/5 px-3.5 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-navy/10"
                  >
                    <Phone className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                    <span>{lead.phone}</span>
                  </a>
                  <a
                    href={`mailto:${lead.email}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-brand-blue/10 px-3.5 py-2 text-sm font-medium text-brand-blue hover:bg-brand-blue/15"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span className="break-all">{lead.email}</span>
                  </a>
                </div>

                {/* Status control */}
                <div>
                  <label
                    htmlFor="drawer-lead-status"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Lead Status
                  </label>
                  <select
                    id="drawer-lead-status"
                    value={lead.status || 'new'}
                    disabled={isUpdating || isDeleting}
                    onChange={(e) => onStatusChange?.(lead.id, e.target.value)}
                    className={`mt-2 w-full min-h-[44px] rounded-xl border px-3.5 py-2 text-sm font-semibold capitalize focus:outline-none focus:ring-2 focus:ring-brand-blue/20 cursor-pointer ${
                      STATUS_BADGE_CLASSES[lead.status] || STATUS_BADGE_CLASSES.new
                    }`}
                  >
                    {LEAD_STATUSES.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Metadata & extra fields */}
                <dl className="space-y-3 rounded-2xl border border-slate-100 bg-surface p-4 text-sm">
                  {extraFields.map(({ label, render }) => (
                    <div key={label}>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {label}
                      </dt>
                      <dd className="mt-1 whitespace-pre-wrap text-slate-700">
                        {render(lead)}
                      </dd>
                    </div>
                  ))}
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Submitted At (IST)
                    </dt>
                    <dd className="mt-1 text-slate-700">
                      {formatIndiaDateTime(lead.created_at)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Footer delete trigger (opens shared ConfirmDialog) */}
            <div className="border-t border-slate-100 p-6">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => onDelete?.(lead)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-brand-red/30 px-4 py-2 text-sm font-semibold text-brand-red transition-colors hover:bg-brand-red/10 disabled:opacity-50 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Delete Lead</span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
