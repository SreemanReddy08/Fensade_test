/**
 * ABOUT: split layout: image with clip reveal + parallax on one side,
 * studio philosophy and principles on the other.
 * All copy is editable placeholder text. Replace the image at
 * /public/images/about/ with a studio or portrait photo.
 */
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { site } from '../config/site'
import SectionHeading from './ui/SectionHeading'
import ImageReveal from './ui/ImageReveal'
import Reveal from './ui/Reveal'

const principles = [
  { title: 'Context-driven design', body: 'Every project starts with its site: climate, light, views, neighbours and culture.' },
  { title: 'Functional planning', body: 'Clear, efficient plans that support daily life and age gracefully with their users.' },
  { title: 'Material sensitivity', body: 'Honest, durable materials chosen for touch, climate and how they weather over time.' },
  { title: 'Modern architectural language', body: 'Calm, contemporary forms with strong proportions and nothing superfluous.' },
  { title: 'Attention to interior details', body: 'Joinery, lighting and finishes designed together with the architecture.' },
]

// PLACEHOLDER figures: replace with real numbers or delete the block.
const stats = [
  { value: '00', label: 'Projects (placeholder)' },
  { value: '00', label: 'Years of practice (placeholder)' },
  { value: '3', label: 'Cities served' },
]

export default function About() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      // Parallax: the gold frame moves slower than the image
      gsap.fromTo('[data-frame]', { y: 60 }, { y: -60, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('[data-principle-line]', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '[data-principles]', start: 'top 80%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section id="about" ref={root} className="relative z-10 bg-ivory py-28 md:py-40" aria-labelledby="about-title">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-5">
          <div data-frame className="absolute -top-6 -left-6 h-[70%] w-[70%] border border-gold/50" aria-hidden="true" />
          <ImageReveal src="/images/about/studio-placeholder.svg" alt="Placeholder for a photo of the studio or of Anuroop Reddy" width={1600} height={2000} />
          <p className="mt-4 text-xs tracking-wide text-stone">Placeholder image: replace with a studio or portrait photograph.</p>
        </div>

        <div className="lg:col-span-7 lg:pt-10">
          <SectionHeading id="about-title" index="01" eyebrow="About the studio" title="Architecture with purpose, detail and calm" />

          <Reveal className="mt-10 grid gap-6 text-lg leading-relaxed text-warm md:grid-cols-2">
            <p data-reveal-item>
              {site.name} is an architecture and interior design studio led by <strong className="font-medium text-charcoal">{site.founder}</strong>, working
              across Hyderabad, Warangal and Karimnagar in Telangana.
            </p>
            <p data-reveal-item>
              <em className="text-stone not-italic">[Editable placeholder]</em> We believe good spaces are quiet, generous and precise. They respond to their site and
              climate, and they are shaped around the people who live and work in them.
            </p>
          </Reveal>

          <ul data-principles className="mt-16 border-t border-charcoal/10">
            {principles.map((p, i) => (
              <li key={p.title} className="group relative grid grid-cols-[3rem_1fr] gap-4 py-6 md:grid-cols-[4rem_16rem_1fr] md:items-baseline">
                <span className="text-xs tracking-widest text-gold">0{i + 1}</span>
                <h3 className="font-serif text-2xl transition-transform duration-500 group-hover:translate-x-2">{p.title}</h3>
                <p className="col-start-2 text-sm leading-relaxed text-warm md:col-start-3">{p.body}</p>
                <span data-principle-line className="absolute inset-x-0 bottom-0 h-px bg-charcoal/10" aria-hidden="true" />
              </li>
            ))}
          </ul>

          <Reveal className="mt-14 grid grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} data-reveal-item>
                <p className="display text-5xl md:text-6xl">{s.value}</p>
                <p className="mt-2 text-[0.68rem] tracking-[0.18em] text-stone uppercase">{s.label}</p>
              </div>
            ))}
          </Reveal>

          <p className="mt-12 font-serif text-xl italic text-charcoal">
            {site.founder}
            <span className="ml-3 font-sans text-xs tracking-[0.25em] text-stone not-italic uppercase">{site.founderTitle}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
