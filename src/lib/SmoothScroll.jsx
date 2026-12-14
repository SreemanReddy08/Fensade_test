/**
 * Lenis smooth scrolling, synchronised with GSAP ScrollTrigger.
 * - Disabled automatically when the user prefers reduced motion.
 * - Exposes `scrollTo` through context so nav links/CTAs can use it.
 */
import { createContext, useContext, useEffect, useMemo, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

const ScrollContext = createContext({ lenis: null, scrollTo: () => {} })

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const lenis = new Lenis({
      duration: 1.65,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Touch devices keep native momentum scrolling (feels better, cheaper)
      syncTouch: false,
    })
    lenisRef.current = lenis
    window.__lenis = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
      window.__lenis = undefined
    }
  }, [])

  const value = useMemo(
    () => ({
      get lenis() {
        return lenisRef.current
      },
      /** Scroll to a selector/element/number. `immediate` jumps without animation. */
      scrollTo: (target, opts = {}) => {
        const el = typeof target === 'string' ? document.querySelector(target) : target
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el ?? target, { offset: 0, duration: 1.6, ...opts })
        } else if (el?.scrollIntoView) {
          el.scrollIntoView({ behavior: opts.immediate ? 'auto' : 'smooth' })
        } else if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: opts.immediate ? 'auto' : 'smooth' })
        }
      },
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    [],
  )

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
}

export const useSmoothScroll = () => useContext(ScrollContext)
