import { createContext, createElement, useContext, useEffect } from 'react'
import Lenis from 'lenis'

let activeLenis = null

function scrollTo(target, options = {}) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { offset: -80, ...options })
    return
  }

  if (typeof target === 'string') {
    const el = document.querySelector(target)
    if (el) {
      el.scrollIntoView({ behavior: 'auto' })
    }
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'auto' })
  }
}

function stop() {
  activeLenis?.stop()
}

function start() {
  activeLenis?.start()
}

const LENIS_API = { scrollTo, stop, start }
const LenisContext = createContext(LENIS_API)

/**
 * Provides a single Lenis smooth-scroll instance across the app
 * while respecting prefers-reduced-motion.
 */
export function LenisProvider({ children }) {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    activeLenis = lenis

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      if (activeLenis === lenis) {
        activeLenis = null
      }
    }
  }, [])

  return createElement(LenisContext.Provider, { value: LENIS_API }, children)
}

export function useLenis() {
  return useContext(LenisContext)
}
