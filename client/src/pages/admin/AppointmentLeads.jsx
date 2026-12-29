import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CalendarCheck, RefreshCw } from 'lucide-react'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { LeadCard } from '../../components/admin/leads/LeadCard'
import { LeadFilters } from '../../components/admin/leads/LeadFilters'
import { LeadsTable } from '../../components/admin/leads/LeadsTable'
import { Pagination } from '../../components/admin/leads/Pagination'
import { Button } from '../../components/ui/Button'
import { DEPARTMENTS } from '../../data/departments'
import i18n from '../../i18n'
import { useAppointmentLeads } from '../../hooks/useAppointmentLeads'
import { useDebounce } from '../../hooks/useDebounce'
import { formatDateOnly, formatIndiaDateTime } from '../../lib/leadUtils'

const LeadDetailsDrawer = lazy(() =>
  import('../../components/admin/leads/LeadDetailsDrawer').then((m) => ({
    default: m.LeadDetailsDrawer,
  }))
)

const PAGE_SIZE = 10
const VALID_STATUSES = ['new', 'contacted', 'closed']
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/

const TABLE_COLUMNS = [
  {
    key: 'full_name',
    label: 'Patient',
    render: (row) => (
      <div className="min-w-0">
        <p className="font-semibold text-brand-navy truncate max-w-[160px]" title={row.full_name}>
          {row.full_name}
        </p>
        <p className="mt-0.5 text-xs font-medium text-brand-blue whitespace-nowrap">
          {row.phone}
        </p>
      </div>
    ),
  },
  {
    key: 'email',
    label: 'Email',
    render: (row) => (
      <span
        title={row.email}
        className="block max-w-[200px] truncate text-slate-700"
      >
        {row.email}
      </span>
    ),
  },
  {
    key: 'department',
    label: 'Department & Problem',
    render: (row) => (
      <div className="min-w-0 max-w-[190px]">
        <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 truncate max-w-full">
          {row.department || 'General Enquiry'}
        </span>
        {row.message && (
          <p
            title={row.message}
            className="mt-1 truncate text-xs text-slate-500"
          >
            {row.message}
          </p>
        )}
      </div>
    ),
  },
  {
    key: 'preferred_date',
    label: 'Visit & Submitted',
    render: (row) => (
      <div className="whitespace-nowrap">
        <p className="text-xs font-semibold text-brand-navy">
          Visit: {formatDateOnly(row.preferred_date)}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">
          {formatIndiaDateTime(row.created_at)}
        </p>
      </div>
    ),
  },
]

const MOBILE_FIELDS = [
  { label: 'Email', render: (row) => row.email },
  { label: 'Department', render: (row) => row.department || 'General Enquiry' },
  { label: 'Preferred Date', render: (row) => formatDateOnly(row.preferred_date) },
  { label: 'Problem', render: (row) => row.message || '—' },
  { label: 'Submitted', render: (row) => formatIndiaDateTime(row.created_at) },
]

const DRAWER_EXTRA_FIELDS = [
  {
    label: 'Department',
    render: (row) => row.department || 'General Enquiry',
  },
  {
    label: 'Preferred Date',
    render: (row) => formatDateOnly(row.preferred_date),
  },
  {
    label: 'Problem / Symptoms',
    render: (row) => row.message || 'No details provided',
  },
]

function LoadingSkeleton() {
  return (
    <div className="space-y-3" aria-label="Loading appointment leads">
      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="h-16 w-full animate-pulse rounded-2xl border border-slate-200/70 bg-white"
        />
      ))}
    </div>
  )
}

export default function AppointmentLeads() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawPage = Number.parseInt(searchParams.get('page') || '1', 10)
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1

  const rawStatus = searchParams.get('status') || ''
  const status = VALID_STATUSES.includes(rawStatus) ? rawStatus : ''

  const department = searchParams.get('department') || ''

  const rawFrom = searchParams.get('from') || ''
  const from = DATE_REGEX.test(rawFrom) ? rawFrom : ''

  const rawTo = searchParams.get('to') || ''
  const to = DATE_REGEX.test(rawTo) ? rawTo : ''

  const rawPreferredDate = searchParams.get('preferredDate') || ''
  const preferredDate = DATE_REGEX.test(rawPreferredDate) ? rawPreferredDate : ''

  const urlSearch = searchParams.get('search') || ''

  const [searchInput, setSearchInput] = useState(urlSearch)
  const debouncedRaw = useDebounce(searchInput.trim(), 400)
  const debouncedSearch = debouncedRaw.length >= 2 ? debouncedRaw : ''

  const [selectedId, setSelectedId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteError, setDeleteError] = useState('')

  useEffect(() => {
    if (debouncedSearch === urlSearch) return
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (debouncedSearch) next.set('search', debouncedSearch)
        else next.delete('search')
        next.set('page', '1')
        return next
      },
      { replace: true }
    )
  }, [debouncedSearch, urlSearch, setSearchParams])

  const queryParams = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      search: urlSearch,
      status,
      department,
      from,
      to,
      preferredDate,
    }),
    [page, urlSearch, status, department, from, to, preferredDate]
  )

  const {
    leads,
    pagination,
    isPending,
    isFetching,
    error,
    refetch,
    updateStatus,
    updatingId,
    deleteLead,
    isDeleting,
    deletingId,
  } = useAppointmentLeads(queryParams)

  const departmentOptions = useMemo(() => {
    const names = new Set([
      'General Enquiry',
      ...DEPARTMENTS.map((d) => i18n.t(d.nameKey, { lng: 'en' })),
    ])
    leads.forEach((lead) => {
      if (lead.department) names.add(lead.department)
    })
    return Array.from(names)
  }, [leads])

  const selectedLead = useMemo(
    () => leads.find((item) => item.id === selectedId) || null,
    [leads, selectedId]
  )

  function updateParam(key, value) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set(key, String(value))
      else next.delete(key)
      if (key !== 'page') next.set('page', '1')
      return next
    })
  }

  function resetFilters() {
    setSearchInput('')
    setSearchParams({})
  }

  function requestDelete(row) {
    setDeleteError('')
    setDeleteTarget(row)
  }

  async function confirmDelete() {
    if (!deleteTarget || isDeleting) return
    setDeleteError('')

    try {
      await deleteLead(deleteTarget.id)
      const deletedId = deleteTarget.id
      setDeleteTarget(null)
      if (selectedId === deletedId) setSelectedId(null)
      if (leads.length === 1 && page > 1) {
        updateParam('page', page - 1)
      }
    } catch (err) {
      setDeleteError(err?.message || 'Failed to delete lead. Please try again.')
    }
  }

  const hasFilters = Boolean(
    urlSearch || status || department || from || to || preferredDate
  )
  const showRefetchBar = isFetching && !isPending && leads.length > 0

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-brand-navy">
            Appointment Leads
          </h1>
          <p className="mt-0.5 text-sm text-slate-600">
            Patient consultation requests submitted from the Book Appointment form.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          icon={RefreshCw}
          isLoading={isFetching && !isPending}
          onClick={() => refetch()}
        >
          Refresh
        </Button>
      </div>

      <LeadFilters
        search={searchInput}
        onSearchChange={setSearchInput}
        isSearching={isFetching && Boolean(searchInput.trim())}
        status={status}
        onStatusChange={(val) => updateParam('status', val)}
        department={department}
        onDepartmentChange={(val) => updateParam('department', val)}
        departments={departmentOptions}
        fromDate={from}
        onFromDateChange={(val) => updateParam('from', val)}
        toDate={to}
        onToDateChange={(val) => updateParam('to', val)}
        preferredDate={preferredDate}
        onPreferredDateChange={(val) => updateParam('preferredDate', val)}
        onReset={resetFilters}
      />

      {showRefetchBar && (
        <div className="h-1 w-full overflow-hidden rounded-full bg-brand-blue/15" aria-hidden="true">
          <div className="h-full w-1/3 animate-pulse rounded-full bg-brand-blue" />
        </div>
      )}

      {error && leads.length > 0 && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-red/30 bg-white px-4 py-3 text-sm text-brand-red shadow-xs"
        >
          <div className="flex items-center gap-2 font-medium">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error.message || 'Unable to refresh appointment leads.'}</span>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      )}

      {isPending ? (
        <LoadingSkeleton />
      ) : error && leads.length === 0 ? (
        <div
          role="alert"
          className="rounded-3xl border border-brand-red/30 bg-white p-8 text-center shadow-xs"
        >
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-navy">
            Unable to load appointment leads
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {error.message || 'Something went wrong while fetching appointments.'}
          </p>
          <div className="mt-5">
            <Button type="button" variant="primary" size="md" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        </div>
      ) : leads.length === 0 ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
            <CalendarCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-navy">
            {hasFilters ? 'No results for your search' : 'No appointment requests yet'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {hasFilters
              ? 'Try adjusting your search query or clearing your filters.'
              : 'New appointment requests will appear here once visitors submit the booking form.'}
          </p>
          {hasFilters && (
            <div className="mt-5">
              <Button type="button" variant="outline" size="sm" onClick={resetFilters}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      ) : (
        <>
          <LeadsTable
            columns={TABLE_COLUMNS}
            rows={leads}
            startIndex={(pagination.page - 1) * pagination.limit}
            onRowClick={(row) => setSelectedId(row.id)}
            onStatusChange={(id, nextStatus) => updateStatus({ id, status: nextStatus })}
            onDelete={requestDelete}
            updatingId={updatingId}
            deletingId={deletingId}
            isDimmed={showRefetchBar}
          />

          <div
            className={`grid grid-cols-1 gap-3 md:grid-cols-2 lg:hidden transition-opacity duration-200 ${
              showRefetchBar ? 'opacity-65' : 'opacity-100'
            }`}
          >
            {leads.map((row) => (
              <LeadCard
                key={row.id}
                row={row}
                fields={MOBILE_FIELDS}
                onClick={(item) => setSelectedId(item.id)}
                onStatusChange={(id, nextStatus) => updateStatus({ id, status: nextStatus })}
                onDelete={requestDelete}
                updatingId={updatingId}
                deletingId={deletingId}
              />
            ))}
          </div>

          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            totalItems={pagination.total}
            pageSize={pagination.limit}
            onPageChange={(nextPage) => updateParam('page', nextPage)}
          />
        </>
      )}

      {selectedLead && (
        <Suspense fallback={null}>
          <LeadDetailsDrawer
            lead={selectedLead}
            title="Appointment Request"
            extraFields={DRAWER_EXTRA_FIELDS}
            onClose={() => setSelectedId(null)}
            onStatusChange={(id, nextStatus) => updateStatus({ id, status: nextStatus })}
            onDelete={requestDelete}
            isUpdating={Boolean(selectedLead && updatingId === selectedLead.id)}
            isDeleting={Boolean(selectedLead && deletingId === selectedLead.id)}
          />
        </Suspense>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Appointment Lead"
        message={
          deleteTarget
            ? `Delete ${deleteTarget.full_name} (${deleteTarget.phone})? Are you sure you want to delete this lead? This action cannot be undone.`
            : ''
        }
        confirmText="Yes, Delete"
        cancelText="Cancel"
        isLoading={isDeleting}
        error={deleteError}
        onConfirm={confirmDelete}
        onCancel={() => {
          if (!isDeleting) {
            setDeleteTarget(null)
            setDeleteError('')
          }
        }}
      />
    </div>
  )
}
