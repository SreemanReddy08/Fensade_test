/**
 * Masked word-by-word text reveal. Each word slides up from behind a mask
 * when the element scrolls into view (or immediately with `play` control).
 *
 *   <RevealText as="h2" className="display text-6xl">Your heading here</RevealText>
 *   <RevealText manual ref={...}/>  → parent controls the animation via `.reveal-mask > span`
 */
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/gsap'

export default function RevealText({ as: Tag = 'p', children, className = '', delay = 0, stagger = 0.06, manual = false, start = 'top 85%', ...rest }) {
  const ref = useRef(null)
  const text = typeof children === 'string' ? children : ''

  useGSAP(
    () => {
      if (manual) return
      const words = ref.current.querySelectorAll('.reveal-mask > span')
      if (prefersReducedMotion()) {
        gsap.set(words, { yPercent: 0 })
        return
      }
      gsap.fromTo(
        words,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger, delay, scrollTrigger: { trigger: ref.current, start, once: true } },
      )
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className} {...rest}>
      {/* Screen readers read the full string once; the split words are hidden from them */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((w, i) => (
          <span className="reveal-mask" key={i}>
            <span>{w}&nbsp;</span>
          </span>
        ))}
      </span>
    </Tag>
  )
}
