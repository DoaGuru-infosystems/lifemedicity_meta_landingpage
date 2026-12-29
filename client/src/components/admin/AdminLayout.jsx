import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Menu, UserCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../ui/Button'
import { AdminSidebar } from './AdminSidebar'

/**
 * Protected admin shell with responsive sidebar, top bar (admin name, role, Logout),
 * and nested route Outlet.
 */
export default function AdminLayout() {
  const { user, logout, isLoggingOut } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="flex min-h-screen bg-surface text-ink">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-navy hover:bg-slate-50 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <p className="font-heading text-sm font-bold text-brand-navy sm:text-base">
                Life Medicity Admin
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2.5 text-right">
              <div>
                <p className="text-sm font-semibold text-brand-navy leading-tight">
                  {user?.name || 'Admin'}
                </p>
                <p className="text-xs text-slate-500">
                  {user?.role || 'Administrator'}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy">
                <UserCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              icon={LogOut}
              isLoading={isLoggingOut}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
