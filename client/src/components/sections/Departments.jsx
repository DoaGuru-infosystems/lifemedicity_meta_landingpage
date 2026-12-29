import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Bone,
  Droplets,
  Ear,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Pill,
  Ribbon,
  Scan,
  Shield,
  Smile,
  Sparkles,
  Stethoscope,
  Wind,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { DEPARTMENT_CATEGORIES, DEPARTMENTS } from '../../data/departments'
import { useLenis } from '../../hooks/useLenis'
import { fadeUp, VIEWPORT_CONFIG } from '../../lib/motion'
import { SectionHeading } from '../ui/SectionHeading'

const ICON_MAP = {
  Activity,
  Bone,
  Droplets,
  Ear,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Pill,
  Ribbon,
  Scan,
  Shield,
  Smile,
  Sparkles,
  Stethoscope,
  Wind,
}

/**
 * Departments & Services section with category filter chips,
 * animated grid, and direct appointment pre-selection (using English value).
 */
export function Departments({ onSelectDepartment }) {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('All')
  const { scrollTo } = useLenis()
  const shouldReduceMotion = useReducedMotion()

  const filteredDepartments = useMemo(() => {
    if (activeCategory === 'All') return DEPARTMENTS
    return DEPARTMENTS.filter((dept) => dept.category === activeCategory)
  }, [activeCategory])

  function handleBookConsultation(deptNameKey) {
    onSelectDepartment?.(t(deptNameKey, { lng: 'en' }))
    scrollTo('#appointment', { offset: -76 })
  }

  return (
    <section id="departments" className="bg-gradient-soft py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('departments.eyebrow')}
          title={t('departments.title')}
          subtitle={t('departments.subtitle')}
        />

        {/* Category filter chips */}
        <div
          role="tablist"
          aria-label={t('departments.filterAria')}
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {DEPARTMENT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.key
            return (
              <button
                key={category.key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.key)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-blue/40 hover:text-brand-navy'
                }`}
              >
                {t(category.labelKey)}
              </button>
            )
          })}
        </div>

        {/* Departments grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredDepartments.map((dept, index) => {
            const Icon = ICON_MAP[dept.icon] || Stethoscope
            return (
              <motion.article
                key={dept.id}
                layout={!shouldReduceMotion}
                variants={shouldReduceMotion ? undefined : fadeUp}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView={shouldReduceMotion ? false : 'visible'}
                viewport={VIEWPORT_CONFIG}
                transition={{ delay: shouldReduceMotion ? 0 : Math.min(index * 0.03, 0.24) }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-brand-green/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-mint text-brand-navy transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-6 w-6 text-brand-green-dark" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {t(dept.categoryKey)}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy">
                    {t(dept.nameKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(dept.descriptionKey)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookConsultation(dept.nameKey)}
                  className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy cursor-pointer"
                >
                  <span>{t('departments.bookConsultation')}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
