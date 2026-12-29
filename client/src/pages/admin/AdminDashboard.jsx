import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  Clock,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react'
import { StatCard } from '../../components/admin/StatCard'
import { Button } from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext'
import { useDashboardStats } from '../../hooks/useDashboardStats'

export default function AdminDashboard() {
  const { user } = useAuth()
  const { stats, isLoading, error, refetch } = useDashboardStats()

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Welcome card */}
      <section className="rounded-3xl bg-gradient-brand p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Authenticated Session
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl">
              Welcome back, {user?.name || 'Admin'}
            </h1>
            <p className="mt-1 text-sm text-slate-100">
              Signed in as {user?.email}
            </p>
          </div>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-red/30 bg-white px-5 py-4 text-sm text-brand-red shadow-xs"
        >
          <div className="flex items-center gap-2.5 font-medium">
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{error.message || 'Unable to load dashboard stats.'}</span>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      )}

      {/* Live StatCards from /api/dashboard */}
      <section
        aria-label="Overview statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <Link to="/admin/popup-leads" className="block transition-transform hover:-translate-y-0.5">
          <StatCard
            title="Total Popup Leads"
            value={isLoading || !stats ? '—' : stats.popupLeads.total}
            subtitle={
              isLoading || !stats
                ? 'Loading...'
                : `${stats.popupLeads.newCount} new enquiries`
            }
            icon={PhoneCall}
            accentClass="bg-brand-green/15 text-brand-green-dark"
          />
        </Link>

        <Link to="/admin/appointment-leads" className="block transition-transform hover:-translate-y-0.5">
          <StatCard
            title="Total Appointment Leads"
            value={isLoading || !stats ? '—' : stats.appointmentLeads.total}
            subtitle={
              isLoading || !stats
                ? 'Loading...'
                : `${stats.appointmentLeads.newCount} new requests`
            }
            icon={CalendarCheck}
            accentClass="bg-brand-blue/10 text-brand-blue"
          />
        </Link>

        <StatCard
          title="Today's Enquiries"
          value={isLoading || !stats ? '—' : stats.todayTotal}
          subtitle={
            isLoading || !stats
              ? 'Loading...'
              : `${stats.popupLeads.todayCount} popup · ${stats.appointmentLeads.todayCount} appointments`
          }
          icon={Clock}
          accentClass="bg-brand-orange/15 text-brand-orange-dark"
        />
      </section>

      {/* Quick navigation */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          to="/admin/popup-leads"
          className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-colors hover:border-brand-green/40"
        >
          <div>
            <h2 className="font-heading text-base font-bold text-brand-navy">
              Manage Popup Leads
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Review callback requests, update status, or remove entries.
            </p>
          </div>
          <ArrowRight
            className="h-5 w-5 text-brand-blue transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        <Link
          to="/admin/appointment-leads"
          className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-colors hover:border-brand-blue/40"
        >
          <div>
            <h2 className="font-heading text-base font-bold text-brand-navy">
              Manage Appointment Leads
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              View patient departments, preferred dates, and problem notes.
            </p>
          </div>
          <ArrowRight
            className="h-5 w-5 text-brand-blue transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </section>
    </div>
  )
}
