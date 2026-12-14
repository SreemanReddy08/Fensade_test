/**
 * PROJECTS: filterable grid + detail view.
 * Data: src/data/projects.js (all entries are SAMPLE placeholders).
 * - Category filter re-animates the grid.
 * - Cards: clip-path reveal on scroll, image zoom + caption slide on hover.
 * - Click (or Enter/Space) opens a full-screen project view (ProjectModal).
 */
import { useMemo, useRef, useState } from 'react'
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { categories, projects } from '../data/projects'
import SectionHeading from './ui/SectionHeading'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const root = useRef(null)
  const grid = useRef(null)
  const [filter, setFilter] = useState('All')
  const [openId, setOpenId] = useState(null)
  const lastTrigger = useRef(null)

  const visible = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])

  // Card entrance (re-runs when the filter changes)
  useGSAP(
    () => {
      const cards = gsap.utils.toArray('[data-card]', grid.current)
      if (prefersReducedMotion()) return
      gsap.fromTo(
        cards,
        { clipPath: 'inset(100% 0% 0% 0%)', y: 40 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: grid.current, start: 'top 85%', once: true },
        },
      )
      ScrollTrigger.refresh()
    },
    { scope: root, dependencies: [filter], revertOnUpdate: true },
  )

  const open = (id, el) => {
    lastTrigger.current = el
    setOpenId(id)
  }
  const close = () => {
    setOpenId(null)
    setTimeout(() => lastTrigger.current?.focus(), 50)
  }

  const current = projects.find((p) => p.id === openId)

  return (
    <section id="projects" ref={root} className="relative z-10 bg-bone py-28 md:py-40" aria-labelledby="projects-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects-title"
            index="02"
            eyebrow="Selected work"
            title="Projects"
            intro="Sample placeholder projects showing how the portfolio will look. Replace them with Fensade Design Studio's real work in src/data/projects.js."
          />
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 text-[0.7rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${
                  filter === c ? 'border-charcoal bg-charcoal text-ivory' : 'border-charcoal/20 text-charcoal hover:border-charcoal'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
          {filter !== 'All' ? ` in ${filter}` : ''}
        </p>

        <ul ref={grid} className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <li key={p.id} data-card className={i % 3 === 1 ? 'lg:mt-16' : ''}>
              <ProjectCard project={p} onOpen={open} />
            </li>
          ))}
        </ul>
        {visible.length === 0 && <p className="mt-16 text-warm">No projects in this category yet.</p>}
      </div>

      <ProjectModal project={current} onClose={close} />
    </section>
  )
}

function ProjectCard({ project: p, onOpen }) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(p.id, e.currentTarget)}
      data-cursor="View"
      className="group block w-full text-left"
      aria-label={`Open project: ${p.title}, ${p.category}, ${p.location}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <img
          src={p.cover}
          alt=""
          width="1600"
          height="2000"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-arch)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-700 group-hover:bg-charcoal/25" />
        {p.placeholder && <span className="placeholder-badge absolute top-4 left-4">Sample</span>}
        <span className="absolute right-4 bottom-4 flex h-12 w-12 translate-y-4 items-center justify-center rounded-full bg-ivory text-charcoal opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          ↗
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl leading-tight transition-colors group-hover:text-gold">{p.title}</h3>
          <p className="mt-1 text-sm text-warm">{p.location}</p>
        </div>
        <div className="text-right text-[0.68rem] tracking-[0.18em] text-stone uppercase">
          <p>{p.category}</p>
          <p className="mt-1">{p.year}</p>
        </div>
      </div>
    </button>
  )
}
