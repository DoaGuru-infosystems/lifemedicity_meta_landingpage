/**
 * Reusable KPI/Stat card for the Admin Dashboard.
 */
export function StatCard({
  title,
  value = '—',
  subtitle,
  icon: Icon,
  accentClass = 'bg-brand-blue/10 text-brand-blue',
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="mt-2 font-heading text-3xl font-bold text-brand-navy">
            {value}
          </p>
        </div>
        {Icon && (
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accentClass}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
      {subtitle && (
        <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
      )}
    </div>
  )
}
