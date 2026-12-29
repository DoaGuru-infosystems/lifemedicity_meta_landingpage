import { memo } from 'react'
import { Trash2 } from 'lucide-react'
import { LEAD_STATUSES, STATUS_BADGE_CLASSES } from '../../../lib/leadUtils'

/**
 * Memoized mobile card representation of a single lead row.
 */
export const LeadCard = memo(function LeadCard({
  row,
  fields = [],
  onClick,
  onStatusChange,
  onDelete,
  updatingId,
  deletingId,
}) {
  const badgeClass = STATUS_BADGE_CLASSES[row.status] || STATUS_BADGE_CLASSES.new
  const isBusy = updatingId === row.id || deletingId === row.id

  return (
    <article
      onClick={() => onClick?.(row)}
      className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-colors hover:border-brand-blue/30 cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-heading text-base font-bold text-brand-navy">
            {row.full_name}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-brand-blue">{row.phone}</p>
        </div>

        <div
          className="flex items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <select
            value={row.status || 'new'}
            disabled={isBusy}
            aria-label={`Change status for ${row.full_name}`}
            onChange={(e) => onStatusChange?.(row.id, e.target.value)}
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold capitalize cursor-pointer disabled:opacity-50 ${badgeClass}`}
          >
            {LEAD_STATUSES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={isBusy}
            onClick={() => onDelete?.(row)}
            aria-label={`Delete ${row.full_name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-brand-red/10 hover:text-brand-red disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dl className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
        {fields.map(({ label, render }) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-slate-500 shrink-0">{label}</dt>
            <dd className="truncate text-right font-medium text-slate-700">
              {render(row)}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
})
