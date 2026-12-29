import { useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  CalendarCheck,
  LayoutDashboard,
  PhoneCall,
  X,
} from 'lucide-react'
import logo from '../../assets/logo.png'

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/popup-leads', label: 'Popup Leads', icon: PhoneCall, end: false },
  { to: '/admin/appointment-leads', label: 'Appointment Leads', icon: CalendarCheck, end: false },
]

function SidebarContent({ onNavigate, onClose, showClose = false }) {
  return (
    <div className="flex h-full flex-col justify-between bg-brand-navy text-white">
      <div>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Link
            to="/admin"
            onClick={onNavigate}
            className="inline-flex rounded-xl bg-white px-3 py-1.5 shadow-xs"
          >
            <img
              src={logo}
              alt="Life Medicity Hospital"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {showClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <nav aria-label="Admin navigation" className="mt-5 space-y-1.5 px-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-orange text-brand-navy font-semibold shadow-sm'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/10 p-4">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex min-h-[42px] items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Website</span>
        </Link>
      </div>
    </div>
  )
}

/**
 * Responsive admin sidebar: fixed column on desktop (lg+), slide-in drawer on mobile.
 */
export function AdminSidebar({ isOpen, onClose }) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return undefined
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation drawer">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm"
              onClick={onClose}
              aria-hidden="true"
            />
            <motion.aside
              initial={shouldReduceMotion ? { opacity: 0 } : { x: '-100%' }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '-100%' }}
              transition={{
                type: 'spring',
                damping: 28,
                stiffness: 300,
                duration: shouldReduceMotion ? 0.05 : undefined,
              }}
              className="fixed inset-y-0 left-0 z-10 w-64 shadow-2xl"
            >
              <SidebarContent onNavigate={onClose} onClose={onClose} showClose />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
