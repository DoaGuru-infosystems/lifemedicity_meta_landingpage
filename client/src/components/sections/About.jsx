import { motion, useReducedMotion } from 'framer-motion'
import {
  BedDouble,
  Smile,
  Stethoscope,
  Users,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import aboutCampusImg from '../../assets/about-campus.webp'
import { slideLeft, slideRight, VIEWPORT_CONFIG } from '../../lib/motion'
import { SectionHeading } from '../ui/SectionHeading'
import { StatCounter } from '../ui/StatCounter'

// TODO: client to confirm bed count (old site mentions "200 bedded facility" in About copy vs "100+ Beds" in stats counter)

const STATS = [
  { value: 100, suffix: '+', labelKey: 'about.stats.beds', icon: BedDouble },
  { value: 400, suffix: '+', labelKey: 'about.stats.staff', icon: Users },
  { value: 10, suffix: '+', labelKey: 'about.stats.doctors', icon: Stethoscope },
  { value: 1400, suffix: '+', labelKey: 'about.stats.patients', icon: Smile },
]

/**
 * About Us section with campus overview and animated stats counter band.
 */
export function About() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="about" className="overflow-x-clip bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Campus visual card */}
          <motion.div
            className="lg:col-span-5"
            variants={shouldReduceMotion ? undefined : slideRight}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? false : 'visible'}
            viewport={VIEWPORT_CONFIG}
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-brand opacity-15 blur-lg"
              />
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl">
                <img
                  src={aboutCampusImg}
                  alt={t('about.campusImageAlt')}
                  loading="lazy"
                  decoding="async"
                  width={1536}
                  height={1024}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right column: Copy */}
          <motion.div
            className="lg:col-span-7"
            variants={shouldReduceMotion ? undefined : slideLeft}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? false : 'visible'}
            viewport={VIEWPORT_CONFIG}
          >
            <SectionHeading
              align="left"
              eyebrow={t('about.eyebrow')}
              title={t('about.title')}
              subtitle={t('about.subtitle')}
            />

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {t('about.paragraph1')}
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t('about.paragraph2')}
            </p>
          </motion.div>
        </div>

        {/* Stats counter band */}
        <div className="mt-14 rounded-3xl bg-gradient-brand p-6 shadow-xl sm:p-8 lg:mt-16">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {STATS.map((stat) => (
              <StatCounter
                key={stat.labelKey}
                value={stat.value}
                suffix={stat.suffix}
                label={t(stat.labelKey)}
                icon={stat.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
