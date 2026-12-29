import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { AlertCircle, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react'
import logo from '../../assets/logo.png'
import { LoginForm } from '../../components/admin/LoginForm'
import { useAuth } from '../../context/AuthContext'
import { scaleIn } from '../../lib/motion'

export default function AdminLogin() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()

  const isSessionExpired = new URLSearchParams(location.search).get('expired') === '1'
  const fromLocation = location.state?.from
  const redirectTo = fromLocation
    ? `${fromLocation.pathname}${fromLocation.search || ''}${fromLocation.hash || ''}`
    : '/admin'

  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-screen items-center justify-center bg-gradient-brand"
      >
        <Loader2 className="h-9 w-9 animate-spin text-white" aria-hidden="true" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-brand px-4 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-brand-green/20 blur-3xl"
      />

      <motion.div
        variants={shouldReduceMotion ? undefined : scaleIn}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate={shouldReduceMotion ? false : 'visible'}
        className="relative z-10 w-full max-w-md"
      >
        <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
          <div className="flex flex-col items-center text-center">
            <img
              src={logo}
              alt="Life Medicity Hospital"
              className="h-11 w-auto object-contain"
            />
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
              Admin Portal
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold text-brand-navy">
              Admin Sign In
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Sign in with your Life Medicity administrator credentials.
            </p>
          </div>

          <div className="mt-6">
            {isSessionExpired && (
              <div
                role="alert"
                className="mb-4 flex items-center gap-2 rounded-xl border border-brand-orange/40 bg-brand-orange/10 px-4 py-3 text-sm font-medium text-brand-orange-dark"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Session expired, please log in again.</span>
              </div>
            )}
            <LoginForm onSuccess={() => navigate(redirectTo, { replace: true })} />
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5 text-center">
            <Link
              to="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to website</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  )
}
