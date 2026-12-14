/**
 * MATERIALS & DETAILS: scroll-triggered horizontal gallery.
 * Desktop: the row drifts sideways as the page scrolls (scrubbed parallax).
 * Mobile/touch: native horizontal swipe with scroll-snap.
 * Textures are procedural placeholders (ui/MaterialTexture.jsx).
 */
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { materials } from '../data/services'
import SectionHeading from './ui/SectionHeading'
import MaterialTexture from './ui/MaterialTexture'

export default function Materials() {
  const root = useRef(null)
  const row = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          row.current,
          { x: '6vw' },
          { x: () => -(row.current.scrollWidth - window.innerWidth) - 40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 20%', scrub: 1, invalidateOnRefresh: true } },
        )
        gsap.utils.toArray('[data-mat-tex]', root.current).forEach((el, i) => {
          gsap.fromTo(el, { yPercent: -6 - i }, { yPercent: 6 + i, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="materials" ref={root} className="relative z-10 overflow-hidden bg-charcoal py-28 text-ivory md:py-40" aria-labelledby="materials-title">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-end">
        <SectionHeading id="materials-title" index="06" eyebrow="Materials & details" title="Honest materials, careful details" light />
        <p className="max-w-md text-sand lg:justify-self-end">
          Interior detailing and material selection are at the heart of how the studio designs. We choose materials for their texture, durability and the way
          they feel in our climate, then detail every junction where they meet.
        </p>
      </div>

      <ul
        ref={row}
        className="mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-0"
        aria-label="Material gallery"
      >
        {materials.map((m, i) => (
          <li key={m.id} className="w-[78vw] shrink-0 snap-center sm:w-[46vw] lg:w-[min(24vw,360px)]">
            <figure tabIndex={0} className="group relative aspect-[3/4] overflow-hidden rounded-sm outline-offset-4">
              <div data-mat-tex className="absolute inset-[-10%] transition-transform duration-[1.2s] ease-[var(--ease-arch)] group-hover:scale-110 group-focus-visible:scale-110">
                <MaterialTexture type={m.texture} className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <span className="text-xs tracking-widest text-gold-soft">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-1 font-serif text-3xl">{m.name}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-sand opacity-0 transition-all duration-700 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:max-h-24 group-focus-visible:opacity-100">
                  {m.note}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="container-x mt-4 text-xs text-stone">Textures shown are generated placeholders. Replace them with photographs of real material samples.</p>
    </section>
  )
}
