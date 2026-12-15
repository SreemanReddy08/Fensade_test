/**
 * Page transition curtain.
 * `go('#projects')` wipes a charcoal curtain up, jumps to the section while
 * covered, then wipes it away. Used by the navbar, hero CTAs and the
 * project detail view, so moving around feels like changing pages.
 * Reduced motion: jumps instantly without the curtain.
 */
import { createContext, useCallback, useContext, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { useSmoothScroll } from '../lib/SmoothScroll'
import Wordmark from './ui/Wordmark'

const TransitionContext = createContext({ go: () => {}, cover: async (fn) => fn?.() })

export function PageTransitionProvider({ children }) {
  const curtain = useRef(null)
  const busy = useRef(false)
  const { scrollTo } = useSmoothScroll()

  /** Run `fn` while the screen is covered. */
  const cover = useCallback(async (fn, label) => {
    if (prefersReducedMotion() || busy.current) {
      fn?.()
      return
    }
    busy.current = true
    const el = curtain.current
    el.querySelector('[data-label]').textContent = label ?? ''
    await gsap
      .timeline()
      .set(el, { display: 'flex', clipPath: 'inset(100% 0% 0% 0%)' })
      .to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.inOut' })
      .fromTo(el.querySelector('[data-mark]'), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 }, '-=0.25')
    fn?.()
    await new Promise((r) => setTimeout(r, 160))
    await gsap
      .timeline()
      .to(el.querySelector('[data-mark]'), { y: -30, autoAlpha: 0, duration: 0.3 })
      .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut' }, '-=0.1')
      .set(el, { display: 'none' })
    busy.current = false
  }, [])

  const go = useCallback(
    (selector, label) => {
      cover(() => scrollTo(selector, { immediate: true, force: true }), label)
    },
    [cover, scrollTo],
  )

  return (
    <TransitionContext.Provider value={{ go, cover }}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="fixed inset-0 z-[89] hidden flex-col items-center justify-center bg-charcoal text-ivory"
        style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      >
        <div data-mark className="flex flex-col items-center gap-4">
          <Wordmark className="text-2xl" />
          <span data-label className="eyebrow text-gold-soft" />
        </div>
      </div>
    </TransitionContext.Provider>
  )
}

export const usePageTransition = () => useContext(TransitionContext)
