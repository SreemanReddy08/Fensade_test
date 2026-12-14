/**
 * Subtle custom cursor for desktop (fine pointer) only.
 * - A small dot follows the pointer exactly; a ring follows with lag.
 * - Hovering links/buttons grows the ring; elements with data-cursor="View"
 *   show that label inside the ring.
 * - Also feeds the normalised pointer to the 3D camera parallax.
 * Disabled on touch devices and for prefers-reduced-motion.
 */
import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { pointer } from '../three/sceneState'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const onMoveParallax = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMoveParallax, { passive: true })
    if (!fine || prefersReducedMotion()) {
      return () => window.removeEventListener('pointermove', onMoveParallax)
    }

    document.documentElement.classList.add('has-custom-cursor')
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, autoAlpha: 0 })
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })

    const onMove = (e) => {
      gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3, overwrite: 'auto' })
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
    }
    const onOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor], input, textarea, select, label')
      const text = target?.getAttribute('data-cursor') || ''
      const isField = target?.matches('input, textarea, select')
      label.current.textContent = text
      gsap.to(ring.current, {
        scale: text ? 2.6 : target && !isField ? 1.7 : 1,
        backgroundColor: text ? 'rgba(28,27,25,0.9)' : 'rgba(0,0,0,0)',
        borderColor: text ? 'rgba(28,27,25,0)' : 'rgba(184,155,94,0.8)',
        duration: 0.35,
      })
      gsap.to(dot.current, { scale: target ? 0 : 1, duration: 0.25 })
    }
    const onLeave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 })

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMoveParallax)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={dot} className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-gold" />
      <div ref={ring} className="fixed top-0 left-0 flex h-9 w-9 items-center justify-center rounded-full border border-gold/80">
        <span ref={label} className="text-[0.32rem] font-semibold tracking-[0.2em] text-ivory uppercase" />
      </div>
    </div>
  )
}
