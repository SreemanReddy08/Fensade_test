/**
 * LOCATIONS: schematic map of the three studio cities in Telangana.
 * Marker positions come from APPROXIMATE public city-centre coordinates
 * projected onto a simple grid. It is a schematic, not a survey map, and
 * no state boundary is drawn. Swap in an embedded map (e.g. Google Maps / Mapbox
 * with VITE_MAPS_API_KEY) if you need precise studio addresses.
 */
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { site } from '../config/site'
import SectionHeading from './ui/SectionHeading'

// Approximate city-centre coordinates (lat, lon), for the schematic only.
const cities = [
  { name: 'Hyderabad', lat: 17.385, lon: 78.487, note: 'Studio address: placeholder', primary: true },
  { name: 'Warangal', lat: 17.969, lon: 79.594, note: 'Studio / service area: placeholder' },
  { name: 'Karimnagar', lat: 18.439, lon: 79.129, note: 'Studio / service area: placeholder' },
]
// Simple equirectangular projection into a 600 × 500 viewBox
const project = ({ lat, lon }) => ({ x: (lon - 77.8) * 250, y: (19.0 - lat) * 250 })

export default function Locations() {
  const root = useRef(null)
  const pts = cities.map((c) => ({ ...c, ...project(c) }))
  const [hyd, wgl, knr] = pts

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current.querySelector('svg'), start: 'top 75%', once: true } })
        tl.from('[data-grid]', { autoAlpha: 0, duration: 1, stagger: 0.02 })
          .from('[data-marker]', { scale: 0, transformOrigin: 'center', transformBox: 'fill-box', duration: 0.8, stagger: 0.2, ease: 'back.out(2)' }, 0.3)
          .fromTo('[data-route]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, stagger: 0.2, ease: 'power2.inOut' }, 0.8)
          .from('[data-city-label]', { autoAlpha: 0, x: -10, duration: 0.6, stagger: 0.15 }, 1)
          .from('[data-city-card]', { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.12 }, 0.6)
      })
    },
    { scope: root },
  )

  return (
    <section id="locations" ref={root} className="relative z-10 bg-ivory py-28 md:py-40" aria-labelledby="locations-title">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading id="locations-title" index="07" eyebrow="Where we work" title="Rooted in Telangana" />
          <ul className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {cities.map((c) => (
              <li key={c.name} data-city-card className="flex items-baseline justify-between gap-6 py-6">
                <div>
                  <h3 className="font-serif text-3xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-stone">{c.note}</p>
                </div>
                <span className="eyebrow text-gold">{c.primary ? 'Main studio (placeholder)' : 'Telangana'}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-warm">{site.region}</p>
        </div>

        <figure className="lg:col-span-7">
          <svg viewBox="0 0 600 500" className="h-auto w-full" role="img" aria-label="Schematic map showing Hyderabad, Warangal and Karimnagar in Telangana">
            <defs>
              <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#b89b5e" stopOpacity="0.25" />
                <stop offset="1" stopColor="#b89b5e" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="600" height="500" fill="#ebe6dc" />
            {/* graticule: 0.5° lines */}
            {Array.from({ length: 6 }, (_, i) => (
              <g key={i} data-grid>
                <line x1={i * 125} y1="0" x2={i * 125} y2="500" stroke="#1c1b19" strokeOpacity="0.07" />
                <line x1="0" y1={i * 125} x2="600" y2={i * 125} stroke="#1c1b19" strokeOpacity="0.07" />
              </g>
            ))}
            {[120, 190, 260].map((r) => (
              <circle key={r} data-grid cx={hyd.x + 120} cy={hyd.y - 140} r={r} fill="none" stroke="#a39b8d" strokeOpacity="0.25" strokeDasharray="2 6" />
            ))}
            {[
              [hyd, wgl],
              [hyd, knr],
              [knr, wgl],
            ].map(([a, b], i) => (
              <path key={i} data-route d={`M${a.x} ${a.y} Q ${(a.x + b.x) / 2 + 30} ${(a.y + b.y) / 2 - 40} ${b.x} ${b.y}`} fill="none" stroke="#b89b5e" strokeWidth="1.5" pathLength="1" strokeDasharray="1" />
            ))}
            {pts.map((p) => (
              <g key={p.name}>
                <circle cx={p.x} cy={p.y} r="60" fill="url(#glow)" />
                <circle className="marker-pulse" cx={p.x} cy={p.y} r="10" fill="none" stroke="#b89b5e" strokeWidth="1.5" />
                <g data-marker>
                  <circle cx={p.x} cy={p.y} r={p.primary ? 9 : 7} fill="#1c1b19" />
                  <circle cx={p.x} cy={p.y} r="3" fill="#b89b5e" />
                </g>
                <text data-city-label x={p.x + 18} y={p.y + 5} fontFamily="Cormorant Garamond, serif" fontSize="26" fill="#1c1b19">
                  {p.name}
                </text>
              </g>
            ))}
            <text x="20" y="480" fontFamily="Manrope, sans-serif" fontSize="10" letterSpacing="2" fill="#6f685e">
              SCHEMATIC · APPROXIMATE CITY POSITIONS · NOT TO SCALE
            </text>
            <g transform="translate(560 40)" stroke="#1c1b19" strokeOpacity="0.6" fill="none">
              <path d="M0 18 V-14 M-6 -4 L0 -14 L6 -4" />
            </g>
            <text x="556" y="72" fontFamily="Manrope, sans-serif" fontSize="11" fill="#1c1b19">N</text>
          </svg>
          <figcaption className="mt-3 text-xs text-stone">
            Telangana, India. Marker positions are approximate and for illustration only.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
