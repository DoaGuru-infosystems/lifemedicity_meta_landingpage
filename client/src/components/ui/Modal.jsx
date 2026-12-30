import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLenis } from '../../hooks/useLenis'

/**
 * Accessible modal dialog with focus trap, Esc/backdrop close,
 * Lenis scroll lock, and bottom-sheet behavior on small screens.
 */
export function Modal({
  isOpen,
  onClose,
  titleId,
  children,
  maxWidthClass = 'max-w-2xl',
  closeLabel = 'Close dialog',
}) {
  const { stop, start } = useLenis()
  const dialogRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return undefined

    const previouslyFocused = document.activeElement
    const prevBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    stop()

    const container = dialogRef.current
    if (container) {
      const focusable = container.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (focusable.length > 0) {
        focusable[0].focus({ preventScroll: true })
      } else {
        container.focus({ preventScroll: true })
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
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
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus()
      }
    }
  }, [isOpen, onClose, stop, start])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-brand-navy/65 backdrop-blur-sm touch-none"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="flex min-h-full w-full items-center justify-center p-3 sm:p-4">
            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{
                type: 'spring',
                damping: 26,
                stiffness: 320,
                duration: shouldReduceMotion ? 0.05 : undefined,
              }}
              className={`relative z-10 w-full min-w-0 ${maxWidthClass} max-h-[calc(100dvh-1.5rem)] sm:max-h-[88dvh] overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y rounded-2xl bg-white shadow-2xl [-webkit-overflow-scrolling:touch]`}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-600 shadow-sm ring-1 ring-slate-200/80 transition-colors hover:bg-slate-100 hover:text-brand-navy cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              {children}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
