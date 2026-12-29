import { Loader2, Search, X } from 'lucide-react'
import { LEAD_STATUSES } from '../../../lib/leadUtils'

/**
 * Filter bar for admin leads: debounced search with clear button,
 * status, date range, and optional department filter.
 */
export function LeadFilters({
  search,
  onSearchChange,
  isSearching = false,
  status,
  onStatusChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  department,
  onDepartmentChange,
  departments = [],
  preferredDate,
  onPreferredDateChange,
  onReset,
}) {
  const hasFilters = Boolean(
    search || status || fromDate || toDate || department || preferredDate
  )

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 items-end">
        {/* Search */}
        <div className="lg:col-span-4">
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Search
          </span>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Name, phone, email (min 2 chars)..."
              aria-label="Search leads"
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white pl-9 pr-14 py-2 text-sm text-ink placeholder:text-slate-400 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            <div className="absolute right-2 top-1.5 flex items-center gap-1">
              {isSearching && (
                <Loader2
                  className="h-4 w-4 animate-spin text-brand-blue"
                  aria-label="Searching"
                />
              )}
              {search && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-brand-navy cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="lg:col-span-2">
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Status
          </span>
          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
            className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
          >
            <option value="">All Statuses</option>
            {LEAD_STATUSES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* Optional Department filter */}
        {departments.length > 0 && (
          <div className="lg:col-span-2">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Department
            </span>
            <select
              value={department}
              onChange={(e) => onDepartmentChange?.(e.target.value)}
              aria-label="Filter by department"
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Date range */}
        <div className={departments.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Submitted From
          </span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => onFromDateChange(e.target.value)}
            aria-label="Submitted from date"
            className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        <div className={departments.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Submitted To
          </span>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
              aria-label="Submitted to date"
              className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            {hasFilters && !onPreferredDateChange && (
              <button
                type="button"
                onClick={onReset}
                aria-label="Clear all filters"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-navy cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {onPreferredDateChange && (
          <div className="lg:col-span-3">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Preferred Visit Date
            </span>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={preferredDate || ''}
                onChange={(e) => onPreferredDateChange(e.target.value)}
                aria-label="Filter by preferred appointment date"
                className="w-full min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
              {hasFilters && (
                <button
                  type="button"
                  onClick={onReset}
                  aria-label="Clear all filters"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-navy cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
