import { memo } from 'react'
import { Trash2 } from 'lucide-react'
import { LEAD_STATUSES, STATUS_BADGE_CLASSES } from '../../../lib/leadUtils'

const LeadTableRow = memo(function LeadTableRow({
  row,
  rowNumber,
  columns,
  onRowClick,
  onStatusChange,
  onDelete,
  isBusy,
}) {
  const badgeClass = STATUS_BADGE_CLASSES[row.status] || STATUS_BADGE_CLASSES.new

  return (
    <tr
      onClick={() => onRowClick?.(row)}
      className="transition-colors hover:bg-surface/80 cursor-pointer"
    >
      <td className="px-3 py-3 align-middle font-semibold text-slate-400 whitespace-nowrap">
        {rowNumber}
      </td>
      {columns.map((col) => (
        <td key={col.key} className="px-3 py-3 align-middle text-slate-700">
          {col.render ? col.render(row) : row[col.key] || '—'}
        </td>
      ))}

      <td className="px-3 py-3 align-middle" onClick={(e) => e.stopPropagation()}>
        <select
          value={row.status || 'new'}
          disabled={isBusy}
          aria-label={`Change status for ${row.full_name}`}
          onChange={(e) => onStatusChange?.(row.id, e.target.value)}
          className={`rounded-full border px-2.5 py-1 text-xs font-semibold capitalize focus:outline-none focus:ring-2 focus:ring-brand-blue/30 cursor-pointer disabled:opacity-50 ${badgeClass}`}
        >
          {LEAD_STATUSES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </td>

      <td className="px-3 py-3 text-right align-middle" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          disabled={isBusy}
          onClick={() => onDelete?.(row)}
          aria-label={`Delete ${row.full_name}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-brand-red/10 hover:text-brand-red disabled:opacity-40 cursor-pointer"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </td>
    </tr>
  )
})

/**
 * Desktop table for leads with memoized rows, row-click details,
 * inline status update, and delete trigger.
 */
export function LeadsTable({
  columns = [],
  rows = [],
  startIndex = 0,
  onRowClick,
  onStatusChange,
  onDelete,
  updatingId,
  deletingId,
  isDimmed = false,
}) {
  return (
    <div
      className={`hidden lg:block overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-opacity duration-200 ${
        isDimmed ? 'opacity-65' : 'opacity-100'
      }`}
    >
      <table className="w-full table-auto border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <th className="w-12 px-3 py-3 whitespace-nowrap">#</th>
            {columns.map((col) => (
              <th key={col.key} className="px-3 py-3 whitespace-nowrap">
                {col.label}
              </th>
            ))}
            <th className="px-3 py-3 whitespace-nowrap">Status</th>
            <th className="px-3 py-3 text-right whitespace-nowrap">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {rows.map((row, index) => (
            <LeadTableRow
              key={row.id}
              row={row}
              rowNumber={startIndex + index + 1}
              columns={columns}
              onRowClick={onRowClick}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
              isBusy={updatingId === row.id || deletingId === row.id}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
