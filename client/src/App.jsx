import { Suspense, lazy, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ProtectedRoute } from './components/admin/ProtectedRoute'
import LandingPage from './pages/LandingPage'
import NotFound from './pages/NotFound'

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const PopupLeads = lazy(() => import('./pages/admin/PopupLeads'))
const AppointmentLeads = lazy(() => import('./pages/admin/AppointmentLeads'))

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center bg-surface"
    >
      <Loader2 className="h-8 w-8 animate-spin text-brand-blue" aria-hidden="true" />
    </div>
  )
}

function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  useEffect(() => {
    const existing = document.querySelector('meta[name="robots"]')
    if (isAdminRoute) {
      if (existing) {
        existing.setAttribute('content', 'noindex, nofollow')
      } else {
        const meta = document.createElement('meta')
        meta.name = 'robots'
        meta.content = 'noindex, nofollow'
        document.head.appendChild(meta)
      }
    } else if (existing) {
      existing.remove()
    }
  }, [isAdminRoute])

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="popup-leads" element={<PopupLeads />} />
              <Route path="appointment-leads" element={<AppointmentLeads />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}

export default App
