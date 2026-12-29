import { motion, useReducedMotion } from 'framer-motion'
import {
  Clock,
  HeartPulse,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { INSURANCE_PARTNERS } from '../../data/insurance'
import { SITE } from '../../data/site'
import { fadeUp, slideLeft, slideRight, VIEWPORT_CONFIG } from '../../lib/motion'
import { Button } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

/**
 * Find Us section with hospital contact cards, action buttons,
 * lazy-loaded Google Maps embed, and Cashless & Insurance Partners strip.
 */
export function FindUs() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="contact" className="bg-gradient-soft py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('findUs.eyebrow')}
          title={t('findUs.title')}
          subtitle={t('findUs.subtitle')}
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Contact details & action buttons */}
          <motion.div
            className="min-w-0 lg:col-span-5 space-y-4"
            variants={shouldReduceMotion ? undefined : slideRight}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? false : 'visible'}
            viewport={VIEWPORT_CONFIG}
          >
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange-dark">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-navy">
                    {t('findUs.addressLabel')}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {t('findUs.addressValue')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-dark">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-navy">
                    {t('findUs.phonesLabel')}
                  </h3>
                  <div className="mt-1 flex flex-col gap-1 text-sm">
                    <a
                      href={SITE.phones.landlineHref}
                      className="font-medium text-slate-700 hover:text-brand-blue"
                    >
                      {SITE.phones.landlineDisplay}
                    </a>
                    <a
                      href={SITE.phones.mobileHref}
                      className="font-semibold text-brand-blue hover:underline"
                    >
                      {SITE.phones.mobileFormatted}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-navy">
                    {t('findUs.emailLabel')}
                  </h3>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-1 block truncate text-sm font-medium text-slate-700 hover:text-brand-blue"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t('findUs.hoursLabel')}
                    </p>
                    <p className="text-sm font-bold text-brand-navy">
                      {t('common.open24x7')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                    <HeartPulse className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t('findUs.emergencyLabel')}
                    </p>
                    <a
                      href={SITE.phones.mobileHref}
                      className="text-sm font-bold text-brand-red hover:underline"
                    >
                      {SITE.phones.mobile}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                as="a"
                href={SITE.maps.queryUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                icon={Navigation}
                className="flex-1 sm:flex-none"
              >
                {t('findUs.getDirections')}
              </Button>
              <Button
                as="a"
                href={SITE.phones.mobileHref}
                variant="secondary"
                size="md"
                icon={Phone}
                className="flex-1 sm:flex-none"
              >
                {t('findUs.callNow')}
              </Button>
              <Button
                as="a"
                href={SITE.whatsapp.getUrl()}
                target="_blank"
                rel="noopener noreferrer"
                variant="green"
                size="md"
                icon={WhatsAppIcon}
                className="flex-1 sm:flex-none"
              >
                {t('findUs.whatsapp')}
              </Button>
            </div>
          </motion.div>

          {/* Right column: Google Maps iframe */}
          <motion.div
            className="min-w-0 lg:col-span-7"
            variants={shouldReduceMotion ? undefined : slideLeft}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? false : 'visible'}
            viewport={VIEWPORT_CONFIG}
          >
            <div className="h-[280px] sm:h-[380px] lg:h-full lg:min-h-[440px] w-full max-w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lg">
              <iframe
                src={SITE.maps.embedUrl}
                title={t('findUs.mapTitle')}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full w-full max-w-full border-0"
              />
            </div>
          </motion.div>
        </div>

        {/* Cashless & Insurance Partners */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? false : 'visible'}
          viewport={VIEWPORT_CONFIG}
          className="mt-14 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-green-dark">
              {t('findUs.empanelment')}
            </span>
            <h3 className="mt-1 font-heading text-xl font-bold text-brand-navy sm:text-2xl">
              {t('findUs.insuranceTitle')}
            </h3>
          </div>

          <div className="group/marquee relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex w-max gap-4 py-2 animate-marquee group-hover/marquee:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
              {[...INSURANCE_PARTNERS, ...INSURANCE_PARTNERS].map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  aria-hidden={idx >= INSURANCE_PARTNERS.length ? 'true' : undefined}
                  className={`flex h-32 w-56 sm:h-36 sm:w-64 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white p-4 sm:p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-md ${
                    idx >= INSURANCE_PARTNERS.length ? 'motion-reduce:hidden' : ''
                  }`}
                >
                  <img
                    src={partner.logo}
                    alt={idx >= INSURANCE_PARTNERS.length ? '' : partner.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-20 sm:max-h-24 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
