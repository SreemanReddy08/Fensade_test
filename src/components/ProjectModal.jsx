/**
 * Full-screen project detail view (accessible dialog).
 * - Opens with a clip-path wipe, like a page transition.
 * - Esc / close button closes; focus is trapped inside while open.
 * - Page scrolling (Lenis) is paused; the panel scrolls on its own.
 */
import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { useSmoothScroll } from '../lib/SmoothScroll'
import { usePageTransition } from './PageTransition'

export default function ProjectModal({ project, onClose }) {
  const panel = useRef(null)
  const [shown, setShown] = useState(null)
  const { stop, start } = useSmoothScroll()
  const { go } = usePageTransition()

  // Mount → animate in; project cleared → animate out then unmount
  useEffect(() => {
    if (project) {
      setShown(project)
      return
    }
    if (!shown) return
    const done = () => {
      setShown(null)
      start()
      document.body.style.overflow = ''
    }
    if (prefersReducedMotion()) return done()
    gsap.to(panel.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut', onComplete: done })
  }, [project]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!shown || !project) return
    stop()
    document.body.style.overflow = 'hidden'
    const el = panel.current
    if (!prefersReducedMotion()) {
      gsap
        .timeline()
        .fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' })
        .from(el.querySelectorAll('[data-m-item]'), { y: 40, autoAlpha: 0, stagger: 0.07, duration: 0.9, ease: 'power3.out' }, '-=0.3')
        .fromTo(el.querySelector('[data-m-hero] img'), { scale: 1.2 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.3)
    }
    el.querySelector('[data-close]')?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const f = el.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus())
        else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shown, project, stop, onClose])

  if (!shown) return null
  const p = shown

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-lenis-prevent
      className="fixed inset-0 z-[88] overflow-y-auto bg-ivory"
      style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
    >
      <div className="container-x flex items-center justify-between py-6">
        <p className="eyebrow text-gold">{p.category}</p>
        <button data-close type="button" onClick={onClose} className="btn-ghost !px-5 !py-3" aria-label="Close project">
          Close ✕
        </button>
      </div>

      <div className="container-x grid gap-12 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div data-m-hero className="relative aspect-[4/5] overflow-hidden bg-sand md:aspect-[4/3]">
            <img src={p.cover} alt={`${p.title}: placeholder image`} width="1600" height="2000" className="h-full w-full object-cover" />
            {p.placeholder && <span className="placeholder-badge absolute top-4 left-4">Sample project · placeholder</span>}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-6">
            {p.gallery.slice(1).map((src) => (
              <img key={src} data-m-item src={src} alt="" width="1600" height="2000" loading="lazy" className="aspect-[4/5] w-full bg-sand object-cover" />
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-10 lg:col-span-5 lg:self-start">
          <h2 id="project-modal-title" data-m-item className="display text-[clamp(2.6rem,5vw,4.6rem)]">
            {p.title}
          </h2>
          <dl data-m-item className="mt-10 grid grid-cols-2 gap-y-6 border-y border-charcoal/10 py-8 text-sm">
            {[
              ['Location', p.location],
              ['Year', p.year],
              ['Category', p.category],
              ['Area', p.area],
              ['Status', p.status],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow text-stone">{k}</dt>
                <dd className="mt-2 text-charcoal">{v}</dd>
              </div>
            ))}
          </dl>
          <p data-m-item className="mt-8 text-lg leading-relaxed text-warm">
            {p.summary}
          </p>
          <ul data-m-item className="mt-8 space-y-3">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm">
                <span className="mt-2 h-px w-5 shrink-0 bg-gold" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          {p.placeholder && (
            <p data-m-item className="mt-8 rounded-sm border border-gold/40 bg-bone p-4 text-xs leading-relaxed text-warm">
              This is a sample placeholder, not a completed Fensade Design Studio project. Edit it in <code>src/data/projects.js</code>.
            </p>
          )}
          <button
            data-m-item
            type="button"
            className="btn-solid mt-10"
            onClick={() => {
              onClose()
              setTimeout(() => go('#contact', 'Contact'), 700)
            }}
          >
            Discuss a similar project
          </button>
        </div>
      </div>
    </div>
  )
}
