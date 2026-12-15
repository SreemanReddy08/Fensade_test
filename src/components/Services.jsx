/**
 * SERVICES: horizontal scroll on desktop, stacked cards on mobile.
 * Desktop: the section pins and the track translates on X as you scroll
 * (GSAP ScrollTrigger + matchMedia). Data: src/data/services.js
 */
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { services } from '../data/services'
import SectionHeading from './ui/SectionHeading'
import ServiceIcon from './ui/ServiceIcon'

export default function Services() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth + 80)
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current.querySelector('[data-pin]'),
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })
      })
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-service]', root.current).forEach((card) => {
          gsap.from(card, { y: 50, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="services" ref={root} className="relative z-10 overflow-hidden bg-ivory" aria-labelledby="services-title">
      <div data-pin className="flex flex-col justify-center py-28 lg:min-h-screen lg:py-16">
        <div className="container-x mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="services-title" index="03" eyebrow="What we do" title="Services" />
          <p className="max-w-sm text-warm">
            From the first site visit to the last light fitting, one studio across architecture, interiors and landscape.
          </p>
        </div>
        <ul ref={track} className="container-x grid gap-5 sm:grid-cols-2 lg:mx-0 lg:flex lg:w-max lg:max-w-none lg:gap-6 lg:pr-[10vw] lg:pl-[max(3.5rem,calc((100vw-90rem)/2+3.5rem))]">
          {services.map((s, i) => (
            <li key={s.id} data-service className="lg:w-[min(26vw,380px)]">
              <article tabIndex={0} className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden border border-charcoal/10 bg-bone p-8 transition-colors duration-700 hover:bg-charcoal hover:text-ivory focus-visible:bg-charcoal focus-visible:text-ivory lg:min-h-[46vh]">
                <div className="flex items-start justify-between">
                  <ServiceIcon name={s.icon} className="h-10 w-10 text-gold transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[-6deg]" />
                  <span className="text-xs tracking-widest text-stone">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <h3 className="font-serif text-[2rem] leading-tight">{s.title}</h3>
                  <span className="my-5 block h-px w-10 bg-gold transition-all duration-700 group-hover:w-full" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-warm transition-colors duration-700 group-hover:text-sand">{s.body}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
