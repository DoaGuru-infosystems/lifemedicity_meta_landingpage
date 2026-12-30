import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CalendarCheck, Mail, Menu, Phone, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import logo from '../../assets/logo.png'
import { SITE } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useLenis } from '../../hooks/useLenis'
import { Button } from '../ui/Button'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * Sticky main navigation bar with glass blur on scroll,
 * IntersectionObserver active section highlight, and accessible mobile drawer.
 */
export function Navbar() {
  const { t } = useTranslation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { scrollTo, stop, start } = useLenis()
  const shouldReduceMotion = useReducedMotion()

  const drawerRef = useRef(null)
  const menuButtonRef = useRef(null)

  const sectionIds = useMemo(
    () => SITE.navLinks.map((item) => item.href.replace('#', '')),
    []
  )
  const activeSection = useActiveSection(sectionIds, 'home')

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 16)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeDrawer = useCallback(() => {
    setIsMobileOpen(false)
  }, [])

  // Lock Lenis scroll and trap focus while mobile drawer is open
  useEffect(() => {
    if (!isMobileOpen) return undefined

    const prevBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    stop()
    const container = drawerRef.current
    if (container) {
      const focusable = container.querySelectorAll('a, button')
      if (focusable.length > 0) {
        focusable[0].focus({ preventScroll: true })
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        closeDrawer()
        menuButtonRef.current?.focus()
        return
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll('a[href], button:not([disabled])')
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevBodyOverflow
      start()
    }
  }, [isMobileOpen, closeDrawer, stop, start])

  function handleNavClick(e, href) {
    e.preventDefault()
    closeDrawer()
    start()
    requestAnimationFrame(() => {
      scrollTo(href, { offset: -76 })
    })
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-slate-200/70'
          : 'bg-white border-b border-slate-100'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:ring-2"
          aria-label={t('nav.logoAria')}
        >
          <img
            src={logo}
            alt={SITE.name}
            width={180}
            height={42}
            className="h-10 w-auto sm:h-11 object-contain"
          />
        </a>

        {/* Desktop navigation */}
        <nav aria-label={t('nav.primaryNavAria')} className="hidden lg:flex items-center gap-1">
          {SITE.navLinks.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = activeSection === id
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${isActive
                    ? 'bg-brand-green/10 text-brand-green-dark font-semibold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-brand-navy'
                  }`}
              >
                {t(item.labelKey)}
              </a>
            )
          })}
        </nav>

        {/* Desktop CTA + Mobile menu button */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <Button
              as="a"
              href="#appointment"
              onClick={(e) => handleNavClick(e, '#appointment')}
              variant="primary"
              size="sm"
              icon={CalendarCheck}
              className="shrink-0"
            >
              {t('nav.bookAppointment')}
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-navy transition-colors hover:bg-slate-50 cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer (portaled to body so header backdrop-blur never clips fixed positioning) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isMobileOpen && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                  className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm touch-none"
                  onClick={closeDrawer}
                  aria-hidden="true"
                />

                <motion.div
                  id="mobile-nav-drawer"
                  ref={drawerRef}
                  data-lenis-prevent
                  role="dialog"
                  aria-modal="true"
                  aria-label={t('nav.mobileNavAria')}
                  initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
                  transition={{
                    type: 'spring',
                    damping: 28,
                    stiffness: 300,
                    duration: shouldReduceMotion ? 0.05 : undefined,
                  }}
                  className="fixed right-0 top-0 z-10 flex h-dvh max-h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl [-webkit-overflow-scrolling:touch]"
                >
                  <div className="shrink-0">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <img
                        src={logo}
                        alt={SITE.name}
                        className="h-9 w-auto object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          closeDrawer()
                          menuButtonRef.current?.focus({ preventScroll: true })
                        }}
                        aria-label={t('nav.closeMenu')}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-brand-navy cursor-pointer"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-surface px-3.5 py-2.5">
                      <span className="text-xs font-semibold text-brand-navy">
                        {t('nav.language')}
                      </span>
                      <LanguageSwitcher variant="light" />
                    </div>

                    <nav aria-label={t('nav.mobileNavLinksAria')} className="mt-3 flex flex-col gap-1">
                      {SITE.navLinks.map((item) => {
                        const id = item.href.replace('#', '')
                        const isActive = activeSection === id
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${isActive
                                ? 'bg-brand-green/10 text-brand-green-dark font-semibold'
                                : 'text-slate-700 hover:bg-slate-100 hover:text-brand-navy'
                              }`}
                          >
                            {t(item.labelKey)}
                          </a>
                        )
                      })}
                    </nav>

                    <div className="mt-5">
                      <Button
                        as="a"
                        href="#appointment"
                        onClick={(e) => handleNavClick(e, '#appointment')}
                        variant="primary"
                        size="md"
                        icon={CalendarCheck}
                        className="w-full"
                      >
                        {t('nav.bookAppointment')}
                      </Button>
                    </div>
                  </div>

                  {/* Quick Contact Actions */}
                  <div className="mt-6 shrink-0 space-y-2 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t('nav.quickContact')}
                    </p>
                    <a
                      href={SITE.phones.mobileHref}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-brand-navy/5 px-3.5 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-navy/10"
                    >
                      <Phone className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                      <span>{SITE.phones.mobileFormatted}</span>
                    </a>
                    <a
                      href={SITE.whatsapp.getUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-brand-green/10 px-3.5 py-2 text-sm font-semibold text-brand-green-dark hover:bg-brand-green/15"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>{t('nav.whatsappUs')}</span>
                    </a>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm text-slate-600 hover:bg-slate-100"
                    >
                      <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                      <span className="truncate">{SITE.email}</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  )
}
