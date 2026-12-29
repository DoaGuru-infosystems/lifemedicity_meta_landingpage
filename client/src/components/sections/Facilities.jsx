import { useCallback, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FACILITIES } from '../../data/facilities'
import { fadeUp, VIEWPORT_CONFIG } from '../../lib/motion'
import { Lightbox } from '../ui/Lightbox'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Hospital facilities gallery with responsive grid and keyboard-accessible lightbox.
 */
export function Facilities() {
  const { t } = useTranslation()
  const [activeIndex, setActiveIndex] = useState(-1)
  const shouldReduceMotion = useReducedMotion()

  const handleClose = useCallback(() => setActiveIndex(-1), [])
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev <= 0 ? FACILITIES.length - 1 : prev - 1))
  }, [])
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev >= FACILITIES.length - 1 ? 0 : prev + 1))
  }, [])

  return (
    <section id="facilities" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('facilities.eyebrow')}
          title={t('facilities.title')}
          subtitle={t('facilities.subtitle')}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FACILITIES.map((facility, index) => {
            const title = t(facility.titleKey)
            const alt = t(facility.altKey)

            return (
              <motion.button
                key={facility.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                variants={shouldReduceMotion ? undefined : fadeUp}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView={shouldReduceMotion ? false : 'visible'}
                viewport={VIEWPORT_CONFIG}
                transition={{ delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.24) }}
                aria-label={t('facilities.viewLightbox', { title })}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={facility.image}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    width={340}
                    height={255}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-brand-navy/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-navy opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>

                <div className="px-4 py-3.5">
                  <h3 className="font-heading text-base font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
                    {title}
                  </h3>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      <Lightbox
        items={FACILITIES}
        currentIndex={activeIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  )
}
