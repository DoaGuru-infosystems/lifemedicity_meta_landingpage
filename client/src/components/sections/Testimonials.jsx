import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Star } from 'lucide-react'
import { Trans, useTranslation } from 'react-i18next'
import { SITE } from '../../data/site'
import { fadeUp, VIEWPORT_CONFIG } from '../../lib/motion'
import { SectionHeading } from '../ui/SectionHeading'

const SOCIABLEKIT_SCRIPT_SRC = 'https://widgets.sociablekit.com/google-reviews/widget.js'

/**
 * Google Reviews section powered by SociableKIT widget (embed ID 25736622)
 * with Life Medicity rating summary bar and section styling.
 */
export function Testimonials() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const existing = document.querySelector(`script[src="${SOCIABLEKIT_SCRIPT_SRC}"]`)
    if (existing) return undefined

    const script = document.createElement('script')
    script.src = SOCIABLEKIT_SCRIPT_SRC
    script.defer = true
    document.body.appendChild(script)

    return undefined
  }, [])

  return (
    <section id="reviews" className="bg-gradient-mint py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
        />

        {/* Google rating summary bar */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? false : 'visible'}
          viewport={VIEWPORT_CONFIG}
          className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white px-6 py-4 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-heading text-3xl font-bold text-brand-navy">
                {SITE.googleReviews.rating}
              </span>
              <span className="text-sm font-medium text-slate-500">/ 5</span>
            </div>

            <div>
              <div
                className="flex items-center gap-0.5 text-brand-orange"
                aria-label={t('testimonials.starsAria', { rating: SITE.googleReviews.rating })}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(SITE.googleReviews.rating)
                        ? 'fill-brand-orange text-brand-orange'
                        : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                <Trans
                  i18nKey="testimonials.basedOn"
                  values={{ count: SITE.googleReviews.count }}
                  components={{ strong: <strong className="text-brand-navy" /> }}
                />
              </p>
            </div>
          </div>

          <a
            href={SITE.googleReviews.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand-navy/5 px-4 py-2 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
          >
            <span>{t('testimonials.readAll')}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        {/* SociableKIT live Google Reviews embed */}
        <div className="mt-8 w-full min-w-0 overflow-hidden rounded-3xl border border-white/80 bg-white p-4 shadow-lg sm:p-6">
          <div className="sk-ww-google-reviews" data-embed-id="25736622" />
        </div>
      </div>
    </section>
  )
}
