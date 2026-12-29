import { motion, useReducedMotion } from 'framer-motion'
import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'en', label: 'EN', ariaLabel: 'Switch to English' },
  { code: 'hi', label: 'हिं', ariaLabel: 'हिंदी में बदलें' },
]

/**
 * Accessible EN | हिं language toggle with instant switching.
 */
export function LanguageSwitcher({ variant = 'dark', className = '' }) {
  const { i18n } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').startsWith('hi')
    ? 'hi'
    : 'en'

  const isDark = variant === 'dark'

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center gap-1 rounded-full p-0.5 ${
        isDark
          ? 'bg-white/10 text-white ring-1 ring-white/15'
          : 'bg-slate-100 text-brand-navy ring-1 ring-slate-200'
      } ${className}`}
    >
      <Languages
        className={`ml-1.5 h-3.5 w-3.5 shrink-0 ${
          isDark ? 'text-brand-orange' : 'text-brand-blue'
        }`}
        aria-hidden="true"
      />
      {LANGUAGES.map(({ code, label, ariaLabel }) => {
        const isActive = currentLang === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => {
              if (!isActive) i18n.changeLanguage(code)
            }}
            aria-label={ariaLabel}
            aria-pressed={isActive}
            className={`relative rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              isActive
                ? isDark
                  ? 'bg-brand-orange text-brand-navy'
                  : 'bg-brand-navy text-white'
                : isDark
                  ? 'text-slate-200 hover:text-white'
                  : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            <motion.span
              key={`${code}-${currentLang}`}
              initial={shouldReduceMotion ? false : { opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
            >
              {label}
            </motion.span>
          </button>
        )
      })}
    </div>
  )
}
