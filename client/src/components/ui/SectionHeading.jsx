import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, VIEWPORT_CONFIG } from '../../lib/motion'

/**
 * Consistent section header with eyebrow label, H2, and supporting sentence.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()
  const alignClasses = align === 'left' ? 'text-left' : 'text-center mx-auto'

  const Wrapper = shouldReduceMotion ? 'div' : motion.div
  const motionProps = shouldReduceMotion
    ? {}
    : {
        variants: fadeUp,
        initial: 'hidden',
        whileInView: 'visible',
        viewport: VIEWPORT_CONFIG,
      }

  return (
    <Wrapper className={`max-w-2xl ${alignClasses} ${className}`} {...motionProps}>
      {eyebrow && (
        <span
          className={`inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            light
              ? 'bg-white/15 text-white'
              : 'bg-brand-green/10 text-brand-green-dark'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 text-fluid-h2 font-bold ${
          light ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            light ? 'text-slate-200' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Wrapper>
  )
}
