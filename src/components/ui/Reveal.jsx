/**
 * Fade/slide-up reveal for any block. Children with [data-reveal-item]
 * are staggered; otherwise the wrapper itself animates.
 */
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'

export default function Reveal({ as: Tag = 'div', children, className = '', y = 40, stagger = 0.08, delay = 0, start = 'top 85%', ...rest }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const items = ref.current.querySelectorAll('[data-reveal-item]')
      const targets = items.length ? items : ref.current
      gsap.from(targets, {
        y,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger,
        delay,
        scrollTrigger: { trigger: ref.current, start, once: true },
      })
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
