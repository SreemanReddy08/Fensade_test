/**
 * FEATURED PROJECT WALKTHROUGH (pinned, scroll-scrubbed)
 * ----------------------------------------------------------------------------
 * Desktop/tablet (≥768px): the section pins while a GSAP timeline plays:
 *   1. floor plan draws itself as the section scrolls in (SVG stroke animation)
 *   2. elevation draws in
 *   3. material swatches slide in
 *   4. interior detail render is revealed with a clip-path
 *   Information panels on the right appear one after another.
 * Mobile: no pinning, each stage simply reveals as it scrolls into view.
 * All drawings and copy are placeholders (see featuredProject in data/projects.js).
 */
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { featuredProject as fp } from '../data/projects'
import MaterialTexture from './ui/MaterialTexture'
import SectionHeading from './ui/SectionHeading'

export default function FeaturedProject() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(root)

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const stages = q('[data-stage]')
        const panels = q('[data-panel]')
        gsap.set(stages.slice(1), { autoAlpha: 0 })
        gsap.set(panels, { autoAlpha: 0, y: 40 })
        gsap.set(q('[data-draw]'), { strokeDashoffset: 1 })

        // Pre-pin: the plan draws itself while the section scrolls into view
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top top', scrub: 1 } })
          .to(panels[0], { autoAlpha: 1, y: 0, duration: 0.4 }, 0.3)
          .to(q('[data-stage="plan"] [data-draw]'), { strokeDashoffset: 0, duration: 1, stagger: 0.02 }, 0)
          .from(q('[data-stage="plan"] [data-label]'), { autoAlpha: 0, duration: 0.3, stagger: 0.03 }, 0.7)

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: { trigger: q('[data-pin]')[0], start: 'top top', end: '+=300%', pin: true, scrub: 1, anticipatePin: 1 },
        })

        // 1 · PLAN is already drawn; hold briefly, then
        // 2 · ELEVATION
        tl.to(panels[0], { autoAlpha: 0.3, duration: 0.3 }, 1.8)
          .to(panels[1], { autoAlpha: 1, y: 0, duration: 0.4 }, 1.8)
          .to(stages[0], { autoAlpha: 0, scale: 0.94, duration: 0.5 }, 1.8)
          .to(stages[1], { autoAlpha: 1, duration: 0.3 }, 1.9)
          .to(q('[data-stage="elevation"] [data-draw]'), { strokeDashoffset: 0, duration: 1.1, stagger: 0.04 }, 2.0)
          .from(q('[data-stage="elevation"] [data-fill]'), { autoAlpha: 0, duration: 0.5, stagger: 0.1 }, 2.7)
        // 3 · MATERIALS
          .to(panels[1], { autoAlpha: 0.3, duration: 0.3 }, 3.6)
          .to(panels[2], { autoAlpha: 1, y: 0, duration: 0.4 }, 3.6)
          .to(stages[1], { autoAlpha: 0, y: -40, duration: 0.5 }, 3.6)
          .to(stages[2], { autoAlpha: 1, duration: 0.2 }, 3.7)
          .from(q('[data-swatch]'), { yPercent: 60, autoAlpha: 0, rotate: 3, duration: 0.7, stagger: 0.12 }, 3.7)
        // 4 · INTERIOR DETAIL
          .to(panels[2], { autoAlpha: 0.3, duration: 0.3 }, 5.0)
          .to(panels[3], { autoAlpha: 1, y: 0, duration: 0.4 }, 5.0)
          .to(stages[3], { autoAlpha: 1, duration: 0.01 }, 5.0)
          .fromTo(q('[data-stage="detail"] [data-clip]'), { clipPath: 'inset(50% 50% 50% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' }, 5.0)
          .fromTo(q('[data-stage="detail"] img'), { scale: 1.3 }, { scale: 1, duration: 1.2 }, 5.0)
          .to(q('[data-progress]'), { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
          .to({}, { duration: 0.6 })
      })

      mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)', () => {
        gsap.set(q('[data-draw]'), { strokeDashoffset: 0 })
      })
    },
    { scope: root },
  )

  return (
    <section id="featured" ref={root} className="relative z-10 bg-charcoal text-ivory" aria-labelledby="featured-title">
      <div data-pin className="md:flex md:h-screen md:flex-col">
        <div className="container-x pt-28 md:pt-20">
          <SectionHeading id="featured-title" index="03" eyebrow={fp.subtitle} title={fp.title} light />
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs tracking-[0.2em] text-stone uppercase">
            <span>{fp.location}</span>
            <span>{fp.year}</span>
            <span>{fp.area}</span>
            {fp.placeholder && <span className="text-gold">Placeholder content</span>}
          </p>
        </div>
        <div className="container-x grid gap-10 py-16 md:min-h-0 md:flex-1 md:grid-cols-12 md:items-center md:py-6">
          {/* Drawing stage */}
          <div className="relative md:col-span-7 md:h-[50vh]">
            <div className="flex flex-col gap-10 md:block md:h-full">
              <Stage name="plan">
                <FloorPlan />
              </Stage>
              <Stage name="elevation">
                <Elevation />
              </Stage>
              <Stage name="materials">
                <div className="grid h-full grid-cols-2 gap-4 md:grid-cols-4 md:items-center">
                  {['concrete', 'stone', 'wood', 'metal'].map((m) => (
                    <figure key={m} data-swatch className="relative aspect-[3/4] overflow-hidden rounded-sm md:aspect-[3/5]">
                      <MaterialTexture type={m} className="absolute inset-0 h-full w-full" />
                      <figcaption className="absolute bottom-3 left-3 text-[0.65rem] tracking-[0.25em] text-ivory uppercase mix-blend-difference">{m}</figcaption>
                    </figure>
                  ))}
                </div>
              </Stage>
              <Stage name="detail">
                <div data-clip className="relative h-full min-h-[50vh] overflow-hidden rounded-sm md:min-h-0">
                  <img src="/images/projects/teak-apartment.svg" alt="Placeholder interior detail render" width="1600" height="2000" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <span className="placeholder-badge absolute top-4 left-4">Placeholder render</span>
                </div>
              </Stage>
            </div>
          </div>

          {/* Information panels */}
          <div className="flex flex-col gap-8 md:col-span-5 md:pl-6">
            {fp.panels.map((p) => (
              <article key={p.kicker} data-panel className="border-l border-gold/40 pl-6">
                <p className="eyebrow text-gold-soft">{p.kicker}</p>
                <h3 className="mt-3 font-serif text-3xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sand">{p.body}</p>
              </article>
            ))}
            <div className="hidden h-px w-full bg-ivory/15 md:block" aria-hidden="true">
              <div data-progress className="h-px w-full origin-left scale-x-0 bg-gold" />
            </div>
          </div>
        </div>
      </div>
      <div className="h-20 md:h-28" />
    </section>
  )
}

function Stage({ name, children }) {
  return (
    <div data-stage={name} className="relative h-[52vh] md:absolute md:inset-0 md:h-auto">
      {children}
    </div>
  )
}

const draw = { 'data-draw': true, pathLength: 1, strokeDasharray: 1, fill: 'none', vectorEffect: 'non-scaling-stroke' }

/** Simplified placeholder floor plan, drawn with SVG strokes. */
function FloorPlan() {
  return (
    <svg viewBox="0 0 800 560" className="h-full w-full" role="img" aria-label="Placeholder floor plan drawing">
      <g stroke="#f4f1ea" strokeWidth="2.5">
        <rect x="60" y="60" width="560" height="300" {...draw} />
        <path d="M300 60 V200 M300 250 V360" {...draw} />
        <path d="M60 220 H200 M240 220 H300" {...draw} />
        <path d="M460 60 V160 M460 210 V360" {...draw} />
        <path d="M620 140 H720 V360 H620" {...draw} />
      </g>
      <g stroke="#b89b5e" strokeWidth="1.5">
        <path d="M200 220 A40 40 0 0 1 240 180" {...draw} />
        <path d="M300 200 A50 50 0 0 0 350 250" {...draw} />
        <rect x="330" y="400" width="360" height="110" {...draw} />
        <rect x="90" y="90" width="150" height="90" {...draw} />
        <rect x="340" y="250" width="90" height="70" {...draw} />
        <circle cx="530" cy="270" r="40" {...draw} />
        <path d="M100 400 H260 M100 430 H260 M100 460 H260" {...draw} />
      </g>
      <g stroke="#a39b8d" strokeWidth="1">
        <path d="M60 30 H620 M60 22 V38 M620 22 V38" {...draw} />
        <path d="M740 60 l0 -40 l-10 18 m10 -18 l10 18" {...draw} />
      </g>
      <g fill="#d9d1c3" fontFamily="Manrope, sans-serif" fontSize="12" letterSpacing="3">
        <text data-label x="110" y="145">LIVING</text>
        <text data-label x="350" y="120">DINING</text>
        <text data-label x="500" y="120">KITCHEN</text>
        <text data-label x="100" y="300">BEDROOM</text>
        <text data-label x="640" y="260">STUDY</text>
        <text data-label x="480" y="462">POOL</text>
        <text data-label x="110" y="390">GARDEN</text>
        <text data-label x="300" y="20" fill="#a39b8d">PLACEHOLDER PLAN · NOT TO SCALE</text>
        <text data-label x="733" y="14">N</text>
      </g>
    </svg>
  )
}

/** Simplified placeholder elevation. */
function Elevation() {
  return (
    <svg viewBox="0 0 800 560" className="h-full w-full" role="img" aria-label="Placeholder elevation drawing">
      <g data-fill>
        <rect x="140" y="300" width="420" height="140" fill="#3b4246" opacity="0.6" />
        <rect x="260" y="170" width="460" height="110" fill="#8f6a45" opacity="0.55" />
      </g>
      <g stroke="#f4f1ea" strokeWidth="2.5">
        <path d="M20 440 H780" {...draw} />
        <rect x="140" y="300" width="420" height="140" {...draw} />
        <rect x="100" y="280" width="520" height="20" {...draw} />
        <rect x="260" y="170" width="460" height="110" {...draw} />
        <rect x="240" y="158" width="500" height="12" {...draw} />
      </g>
      <g stroke="#b89b5e" strokeWidth="1.2">
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${300 + i * 12} 185 V265`} {...draw} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`m${i}`} d={`M${140 + i * 70} 300 V440`} {...draw} />
        ))}
      </g>
      <g stroke="#a39b8d" strokeWidth="1">
        <path d="M770 158 V440 M762 158 H778 M762 440 H778" {...draw} />
        <path d="M60 440 v-34 m0 0 a6 6 0 1 0 0.1 0" {...draw} />
      </g>
      <g fill="#d9d1c3" fontFamily="Manrope, sans-serif" fontSize="12" letterSpacing="3">
        <text data-fill x="300" y="500">SOUTH ELEVATION · PLACEHOLDER</text>
      </g>
    </svg>
  )
}
