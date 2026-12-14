/**
 * DESIGN PROCESS: vertical timeline.
 * A gold line fills as you scroll (scrub) and each stage lights up and slides
 * in when it reaches the middle of the viewport. Data: processSteps in data/services.js
 */
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { processSteps } from '../data/services'
import SectionHeading from './ui/SectionHeading'

export default function Process() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-line-fill]',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 60%', end: 'bottom 60%', scrub: true } },
        )
        gsap.utils.toArray('[data-step]').forEach((step) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 62%', toggleActions: 'play none none reverse' } })
          tl.to(step.querySelector('[data-dot]'), { backgroundColor: '#b89b5e', borderColor: '#b89b5e', scale: 1.3, duration: 0.4 })
            .fromTo(step.querySelector('[data-num]'), { color: '#a39b8d' }, { color: '#b89b5e', duration: 0.4 }, 0)
            .fromTo(step.querySelector('[data-body]'), { autoAlpha: 0.25, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'power3.out' }, 0)
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="process" ref={root} className="relative z-10 bg-bone py-28 md:py-40" aria-labelledby="process-title">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            id="process-title"
            index="05"
            eyebrow="How we work"
            title="A clear, collaborative process"
            intro="Seven stages that take a project from first conversation to finished space, with you involved at every step."
          />
        </div>

        <ol data-timeline className="relative lg:col-span-6 lg:col-start-7">
          <span className="absolute top-2 bottom-2 left-[11px] w-px bg-charcoal/15" aria-hidden="true" />
          <span data-line-fill className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-gold" aria-hidden="true" />
          {processSteps.map((s, i) => (
            <li key={s.id} data-step className="relative grid grid-cols-[2.5rem_1fr] gap-6 pb-16 last:pb-0">
              <span data-dot className="relative z-[1] mt-2 h-[23px] w-[23px] rounded-full border border-charcoal/30 bg-bone" aria-hidden="true" />
              <div data-body>
                <p data-num className="eyebrow text-stone">Stage {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-warm">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
