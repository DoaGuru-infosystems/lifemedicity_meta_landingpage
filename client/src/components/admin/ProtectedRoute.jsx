import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

/**
 * Guards protected admin routes; shows spinner while checking session
 * and redirects unauthenticated users to /admin/login with original location saved.
 */
export function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-screen flex-col items-center justify-center bg-surface text-brand-navy"
      >
        <Loader2 className="h-9 w-9 animate-spin text-brand-blue" aria-hidden="true" />
        <p className="mt-3 text-sm font-medium text-slate-600">Verifying session...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  return children ?? <Outlet />
}
