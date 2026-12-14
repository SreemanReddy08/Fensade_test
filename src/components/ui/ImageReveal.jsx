/**
 * Clip-path image reveal + parallax.
 * The frame "opens" (clip-path inset) when scrolled into view, and the image
 * inside drifts slightly slower than the page (parallax). Always pass width
 * and height so the browser reserves space (no layout shift).
 */
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'

export default function ImageReveal({ src, alt, width = 1600, height = 2000, className = '', imgClassName = '', direction = 'up', parallax = 12, priority = false }) {
  const ref = useRef(null)
  const from = { up: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }[direction]

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const img = ref.current.querySelector('img')
      gsap.fromTo(
        ref.current,
        { clipPath: from },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } },
      )
      gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
      if (parallax) {
        gsap.fromTo(
          img,
          { yPercent: -parallax / 2 },
          { yPercent: parallax / 2, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      }
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`relative overflow-hidden bg-sand ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`absolute inset-[-8%] h-[116%] w-[116%] max-w-none object-cover ${imgClassName}`}
      />
    </div>
  )
}
