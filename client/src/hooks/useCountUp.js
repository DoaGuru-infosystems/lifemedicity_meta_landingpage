import { useEffect, useRef, useState } from 'react'

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Counts up from 0 to target once when the referenced element enters the viewport.
 */
export function useCountUp(target, duration = 1400) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? target : 0))
  const ref = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion()) {
      return undefined
    }

    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || hasAnimated.current) return
        hasAnimated.current = true
        observer.disconnect()

        const startTime = performance.now()
        function step(now) {
          const progress = Math.min((now - startTime) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(eased * target))
          if (progress < 1) {
            requestAnimationFrame(step)
          }
        }
        requestAnimationFrame(step)
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}
