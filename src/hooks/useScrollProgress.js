/**
 * useScrollProgress: 0..1 progress of the page, or of a given element
 * scrolling through the viewport, powered by ScrollTrigger (works with Lenis).
 *
 *   const progress = useScrollProgress()             // whole page, React state
 *   const ref = useRef(); useScrollProgress(ref, { onUpdate: (p) => ... })
 *
 * Pass `onUpdate` for per-frame work (no re-renders). Without it the hook
 * returns a throttled React state value suitable for UI indicators.
 */
import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from '../lib/gsap'

export function useScrollProgress(targetRef, { start = 'top top', end = 'bottom bottom', onUpdate } = {}) {
  const [progress, setProgress] = useState(0)
  const cb = useRef(onUpdate)
  cb.current = onUpdate

  useEffect(() => {
    const trigger = targetRef?.current ?? document.documentElement
    const st = ScrollTrigger.create({
      trigger,
      start: targetRef ? start : 0,
      end: targetRef ? end : 'max',
      onUpdate: (self) => {
        if (cb.current) cb.current(self.progress, self)
        else setProgress(Math.round(self.progress * 1000) / 1000)
      },
    })
    return () => st.kill()
  }, [targetRef, start, end])

  return progress
}
