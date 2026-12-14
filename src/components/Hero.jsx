/**
 * HERO: full-screen intro over the 3D model.
 * Entrance timeline runs once the loading screen has finished (introDone):
 *   eyebrow → headline words rise from masks → intro → CTAs → model rises in.
 * On scroll the hero copy drifts up and fades (parallax) as the camera
 * starts its journey.
 */
import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { useStore } from '../lib/store'
import { rig } from '../three/sceneState'
import { site } from '../config/site'
import { usePageTransition } from './PageTransition'

const HEADLINE = 'Spaces That Shape the Way You Live'

export default function Hero() {
  const root = useRef(null)
  const introDone = useStore((s) => s.introDone)
  const { go } = usePageTransition()

  // Hide headline words before first paint (useGSAP runs as a layout effect)
  useGSAP(
    () => {
      if (!prefersReducedMotion()) gsap.set(root.current.querySelectorAll('h1 .reveal-mask > span'), { yPercent: 115 })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!introDone) return
      const q = gsap.utils.selector(root)
      if (prefersReducedMotion()) {
        gsap.set(q('[data-hero-fade], .reveal-mask > span'), { autoAlpha: 1, y: 0, yPercent: 0 })
        rig.intro = 1
        return
      }
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to(rig, { intro: 1, duration: 2.6, ease: 'expo.out' }, 0)
        .fromTo(q('[data-hero-eyebrow]'), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.2)
        .to(q('h1 .reveal-mask > span'), { yPercent: 0, duration: 1.4, stagger: 0.07 }, 0.3)
        .fromTo(q('[data-hero-fade]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0.9)

      // Scroll-out parallax
      gsap.to(q('[data-hero-content]'), {
        yPercent: -25,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 30%', scrub: true },
      })
    },
    { scope: root, dependencies: [introDone] },
  )

  return (
    <section id="home" ref={root} className="relative flex h-[100svh] items-end pb-[12vh] md:items-center md:pb-0" aria-labelledby="hero-title">
      <div data-hero-content className="container-x">
        <p data-hero-eyebrow className="eyebrow mb-7 flex items-center gap-4 text-warm opacity-0">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {site.name}
        </p>
        <h1 id="hero-title" className="display max-w-[13ch] text-[clamp(3.1rem,8.4vw,8.2rem)] text-charcoal">
          <span className="sr-only">{HEADLINE}</span>
          <span aria-hidden="true">
            {HEADLINE.split(' ').map((w, i) => (
              <span className="reveal-mask" key={i}>
                <span className={w === 'Live' ? 'italic text-gold' : undefined}>
                  {w}&nbsp;
                </span>
              </span>
            ))}
          </span>
        </h1>
        <p data-hero-fade className="mt-7 max-w-md text-base leading-relaxed text-warm opacity-0 md:text-lg">
          {site.intro}
        </p>
        <div data-hero-fade className="mt-10 flex flex-wrap gap-3 opacity-0">
          <a href="#projects" className="btn-solid" onClick={(e) => (e.preventDefault(), go('#projects', 'Projects'))}>
            Explore Projects
            <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn-ghost bg-ivory/40 backdrop-blur" onClick={(e) => (e.preventDefault(), go('#contact', 'Contact'))}>
            Start a Conversation
          </a>
        </div>
      </div>

      <div data-hero-fade className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 opacity-0 md:flex" aria-hidden="true">
        <span className="eyebrow text-warm">Scroll to walk through</span>
        <span className="relative h-12 w-px overflow-hidden bg-charcoal/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-gold" />
        </span>
      </div>
    </section>
  )
}
