import { motion, useReducedMotion } from 'framer-motion'
import {
  CalendarCheck,
  Clock,
  Phone,
  ShieldCheck,
  Smile,
  Stethoscope,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import heroImg from '../../assets/hero.webp'
import { SITE } from '../../data/site'
import { useLenis } from '../../hooks/useLenis'
import { fadeUp, scaleIn, stagger } from '../../lib/motion'
import { Button } from '../ui/Button'
import {
  AyushmanLotusIcon,
  CashlessCardIcon,
  CghsShieldIcon,
  EmergencyAmbulanceIcon,
} from '../ui/TrustBarIcons'

const TRUST_CHIPS = [
  { icon: Clock, labelKey: 'hero.trustChips.emergency' },
  { icon: ShieldCheck, labelKey: 'hero.trustChips.insurance' },
  { icon: Stethoscope, labelKey: 'hero.trustChips.specialities' },
]

const EMPANELMENT_HIGHLIGHTS = [
  {
    icon: CghsShieldIcon,
    titleKey: 'hero.empanelment.cghsTitle',
    subtitleKey: 'hero.empanelment.cghsSubtitle',
  },
  {
    icon: AyushmanLotusIcon,
    titleKey: 'hero.empanelment.ayushmanTitle',
    subtitleKey: 'hero.empanelment.ayushmanSubtitle',
  },
  {
    icon: CashlessCardIcon,
    titleKey: 'hero.empanelment.cashlessTitle',
    subtitleKey: 'hero.empanelment.cashlessSubtitle',
  },
  {
    icon: EmergencyAmbulanceIcon,
    titleKey: 'hero.empanelment.emergencyTitle',
    subtitleKey: 'hero.empanelment.emergencySubtitle',
    phone: SITE.phones.mobileFormatted,
    href: SITE.phones.mobileHref,
  },
]

/* const QUICK_ACTIONS = [
  {
    icon: CalendarCheck,
    titleKey: 'hero.quickActions.appointments',
    subtitle: SITE.phones.mobileFormatted,
    href: SITE.phones.mobileHref,
    accent: 'bg-brand-green/10 text-brand-green-dark',
  },
  {
    icon: Ambulance,
    titleKey: 'hero.quickActions.ambulance',
    subtitle: SITE.phones.mobileFormatted,
    href: SITE.phones.mobileHref,
    accent: 'bg-brand-blue/10 text-brand-blue',
  },
  {
    icon: HeartPulse,
    titleKey: 'hero.quickActions.emergencyCase',
    subtitle: SITE.phones.mobileFormatted,
    href: SITE.phones.mobileHref,
    accent: 'bg-brand-red/10 text-brand-red',
  },
] */

/**
 * Hero section with H1, CTAs, trust chips, visual card,
 * empanelment bar, and quick-action contact cards.
 */
export function Hero() {
  const { t } = useTranslation()
  const { scrollTo } = useLenis()
  const shouldReduceMotion = useReducedMotion()

  function handleBookClick(e) {
    e.preventDefault()
    scrollTo('#appointment', { offset: -76 })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-soft pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-blue/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand-green/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Copy & CTAs */}
          <motion.div
            className="lg:col-span-7"
            variants={shouldReduceMotion ? undefined : stagger}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate={shouldReduceMotion ? false : 'visible'}
          >
            <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-green/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-dark">
                <span className="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
                {t('hero.eyebrow')}
              </span>
            </motion.div>

            <motion.h1
              variants={shouldReduceMotion ? undefined : fadeUp}
              className="mt-4 text-fluid-h1 font-bold tracking-tight text-brand-navy"
            >
              {t('hero.titleStart')}
              <span className="text-brand-green">{t('hero.titleHighlight')}</span>
            </motion.h1>

            <motion.p
              variants={shouldReduceMotion ? undefined : fadeUp}
              className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.p
              variants={shouldReduceMotion ? undefined : fadeUp}
              className="mt-2.5 text-sm font-medium text-brand-blue"
            >
              {t('hero.secondOpinion')}
            </motion.p>

            <motion.div
              variants={shouldReduceMotion ? undefined : fadeUp}
              className="mt-7 flex flex-nowrap items-center gap-2 sm:flex-wrap sm:gap-3.5"
            >
              <Button
                as="a"
                href="#appointment"
                onClick={handleBookClick}
                variant="primary"
                size="lg"
                icon={CalendarCheck}
                className="min-w-0 max-sm:flex-auto max-sm:min-h-[44px] max-sm:px-2.5 max-sm:py-2.5 max-sm:text-[13px] max-sm:gap-1.5"
              >
                {t('hero.bookAppointment')}
              </Button>
              <Button
                as="a"
                href={SITE.phones.mobileHref}
                variant="outline"
                size="lg"
                icon={Phone}
                className="min-w-0 max-sm:flex-auto max-sm:min-h-[44px] max-sm:px-2.5 max-sm:py-2.5 max-sm:text-[13px] max-sm:gap-1.5"
              >
                {t('hero.callNow')}
              </Button>
            </motion.div>

            {/* 3 compact trust chips */}
            <motion.ul
              variants={shouldReduceMotion ? undefined : fadeUp}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              {TRUST_CHIPS.map(({ icon: Icon, labelKey }) => (
                <li
                  key={labelKey}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-navy shadow-xs sm:text-sm"
                >
                  <Icon className="h-4 w-4 text-brand-green" aria-hidden="true" />
                  <span>{t(labelKey)}</span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right column: Hero image frame */}
          <motion.div
            className="lg:col-span-5"
            variants={shouldReduceMotion ? undefined : scaleIn}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate={shouldReduceMotion ? false : 'visible'}
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-brand opacity-15 blur-lg"
              />
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-white/80 bg-slate-100 shadow-xl">
                <img
                  src={heroImg}
                  alt={t('hero.imageAlt')}
                  fetchPriority="high"
                  width={1200}
                  height={1200}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Floating info card */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-lg sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-dark">
                  <Smile className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-brand-navy">
                    {t('hero.happyPatients')}
                  </p>
                  <p className="text-xs text-slate-600">
                    {t('hero.googleReviewsSummary', {
                      rating: SITE.googleReviews.rating,
                      count: SITE.googleReviews.count,
                    })}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Empanelment & Emergency Trust Bar */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? false : 'visible'}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 overflow-hidden rounded-2xl border border-brand-green/35 bg-white shadow-md sm:mt-14"
        >
          <div className="grid grid-cols-1 gap-px bg-slate-200/70 sm:grid-cols-2 lg:grid-cols-4">
            {EMPANELMENT_HIGHLIGHTS.map(({ icon: Icon, titleKey, subtitleKey, phone, href }) => (
              <div
                key={titleKey}
                className="flex items-center gap-3.5 bg-white px-5 py-4"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/10">
                  <Icon className="h-9 w-9" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-[18px] font-bold leading-snug text-brand-navy">
                    {t(titleKey)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {t(subtitleKey)}
                  </p>
                  {phone && href && (
                    <a
                      href={href}
                      className="mt-1 inline-block text-sm font-bold text-brand-red hover:underline"
                    >
                      {phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick-action cards row */}
        {/* <motion.div
          variants={shouldReduceMotion ? undefined : stagger}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView={shouldReduceMotion ? false : 'visible'}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {QUICK_ACTIONS.map(({ icon: Icon, titleKey, subtitle, href, accent }) => (
            <motion.a
              key={titleKey}
              variants={shouldReduceMotion ? undefined : fadeUp}
              href={href}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-md"
            >
              <div
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${accent}`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold text-brand-navy">
                  {t(titleKey)}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-brand-blue group-hover:underline">
                  {subtitle}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div> */}
      </div>
    </section>
  )
}
