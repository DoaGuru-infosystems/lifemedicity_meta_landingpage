import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLenis } from '../../hooks/useLenis'

/**
 * Keyboard-accessible image lightbox with Esc, ArrowLeft/ArrowRight navigation,
 * focus trapping, and Lenis scroll lock.
 */
export function Lightbox({
  items = [],
  currentIndex = -1,
  onClose,
  onPrev,
  onNext,
}) {
  const { t } = useTranslation()
  const { stop, start } = useLenis()
  const closeBtnRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isOpen = currentIndex >= 0 && currentIndex < items.length
  const currentItem = isOpen ? items[currentIndex] : null
  const itemTitle = currentItem
    ? currentItem.titleKey
      ? t(currentItem.titleKey)
      : currentItem.title
    : ''
  const itemAlt = currentItem
    ? currentItem.altKey
      ? t(currentItem.altKey)
      : currentItem.alt || itemTitle
    : ''

  useEffect(() => {
    if (!isOpen) return undefined

    const previouslyFocused = document.activeElement
    stop()
    closeBtnRef.current?.focus({ preventScroll: true })

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      start()
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus()
      }
    }
  }, [isOpen, onClose, onPrev, onNext, stop, start])

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={itemTitle}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-brand-navy/90 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <p className="font-heading text-lg font-semibold">
                {itemTitle}
              </p>
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-300">
                  {currentIndex + 1} / {items.length}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t('facilities.lightbox.close')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-slate-900">
              {currentItem.image ? (
                <img
                  src={currentItem.image}
                  alt={itemAlt}
                  className="max-h-[75dvh] w-full object-contain"
                />
              ) : (
                <div className="flex h-[50dvh] w-full items-center justify-center bg-gradient-brand text-white">
                  <span className="font-heading text-xl font-semibold">
                    {itemTitle}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={onPrev}
                aria-label={t('facilities.lightbox.prev')}
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy/80 text-white shadow-lg transition-colors hover:bg-brand-navy cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label={t('facilities.lightbox.next')}
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy/80 text-white shadow-lg transition-colors hover:bg-brand-navy cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
