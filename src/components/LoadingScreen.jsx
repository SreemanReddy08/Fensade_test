/**
 * Loading screen.
 * Progress = max(time-based progress, real asset progress from the 3D scene).
 * It waits until the 3D scene has rendered its first frame (or the static
 * fallback is in place) before revealing the site, with a curtain transition.
 */
import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { appStore, useStore } from '../lib/store'
import { site } from '../config/site'

const MIN_DURATION = 1.8 // seconds; keeps the intro from flashing on fast connections
const MAX_WAIT = 12 // seconds; never trap visitors if WebGL hangs

export default function LoadingScreen({ onDone }) {
  const root = useRef(null)
  const bar = useRef(null)
  const [pct, setPct] = useState(0)
  const [hidden, setHidden] = useState(false)
  const sceneReady = useStore((s) => s.sceneReady)
  const loadProgress = useStore((s) => s.loadProgress)
  const state = useRef({ timeP: 0, started: performance.now() })

  // Time-based progress up to 90%, then waits for the scene
  useEffect(() => {
    let raf
    const tick = () => {
      const t = (performance.now() - state.current.started) / 1000
      state.current.timeP = Math.min(90, (t / MIN_DURATION) * 90)
      const ready = appStore.get().sceneReady || t > MAX_WAIT
      const target = ready && t >= MIN_DURATION ? 100 : Math.max(state.current.timeP, Math.min(90, appStore.get().loadProgress * 0.9))
      setPct((p) => (target > p ? p + Math.max(0.6, (target - p) * 0.12) : p))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Exit animation
  useEffect(() => {
    if (pct < 100 || hidden) return
    const finish = () => {
      setHidden(true)
      appStore.set({ introDone: true })
      onDone?.()
    }
    if (prefersReducedMotion()) {
      gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: finish })
      return
    }
    gsap
      .timeline({ onComplete: finish })
      .to(root.current.querySelectorAll('[data-fade]'), { y: -24, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: 'power3.in' })
      .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, '-=0.15')
  }, [pct, hidden, onDone])

  useEffect(() => {
    if (bar.current) bar.current.style.transform = `scaleX(${Math.min(pct, 100) / 100})`
  }, [pct])

  if (hidden) return null

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${site.name}`}
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-ivory text-charcoal"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div data-fade className="flex flex-col items-center text-center">
        <span className="font-serif text-[clamp(3rem,9vw,6.5rem)] leading-none font-light tracking-[-0.01em]">Fensade</span>
        <span className="eyebrow mt-4 text-warm">Design Studio</span>
      </div>
      <div data-fade className="mt-14 w-[min(320px,70vw)]">
        <div className="h-px w-full bg-charcoal/15">
          <div ref={bar} className="h-px w-full origin-left bg-gold" style={{ transform: 'scaleX(0)' }} />
        </div>
        <div className="mt-4 flex justify-between text-[0.68rem] tracking-[0.25em] text-warm uppercase">
          <span>{sceneReady || loadProgress >= 100 ? 'Preparing spaces' : 'Loading'}</span>
          <span className="tabular-nums">{String(Math.floor(Math.min(pct, 100))).padStart(3, '0')}</span>
        </div>
      </div>
      <p data-fade className="absolute bottom-8 eyebrow text-stone">
        {site.locations.join(' · ')}
      </p>
    </div>
  )
}
