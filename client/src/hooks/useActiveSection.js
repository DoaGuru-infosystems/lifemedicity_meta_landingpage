import { useEffect, useState } from 'react'

/**
 * Tracks the currently active section ID based on scroll position
 * relative to the sticky navbar offset (works reliably for tall sections).
 */
export function useActiveSection(sectionIds = [], defaultId = 'home') {
  const [activeId, setActiveId] = useState(defaultId)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((item) => Boolean(item.el))

    if (elements.length === 0) return undefined

    let rafId = 0

    function updateActive() {
      rafId = 0
      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollBottom >= docHeight - 24) {
        setActiveId(elements[elements.length - 1].id)
        return
      }

      const offset = 140
      let current = elements[0].id

      for (const { id, el } of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = id
        }
      }

      setActiveId(current)
    }

    function onScroll() {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionIds])

  return activeId
}
