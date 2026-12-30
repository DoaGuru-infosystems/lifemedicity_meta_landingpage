import { useCountUp } from '../../hooks/useCountUp'

/**
 * Animated statistic item with icon, count-up number, suffix, and label.
 */
export function StatCounter({ value, suffix = '+', label, icon: Icon }) {
  const { count, ref } = useCountUp(value)

  return (
    <div
      ref={ref}
      className="flex flex-col items-center rounded-2xl bg-white/10 px-4 py-6 text-center text-white backdrop-blur-sm"
    >
      {/* {Icon && (
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      )} */}
      <div className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        {count}
        {suffix}
      </div>
      <div className="mt-1 text-sm font-medium text-slate-100">{label}</div>
    </div>
  )
}
