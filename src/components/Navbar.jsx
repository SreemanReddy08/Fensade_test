/**
 * Navigation bar
 * - Transparent over the hero, turns into a frosted bar after scrolling.
 * - Hides when scrolling down, reappears when scrolling up.
 * - Highlights the section currently in view.
 * - Mobile: full-screen menu with staggered links, Esc to close, focus handling.
 */
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { navLinks, site } from '../config/site'
import { usePageTransition } from './PageTransition'
import { useSmoothScroll } from '../lib/SmoothScroll'
import { useStore } from '../lib/store'
import Wordmark from './ui/Wordmark'

export default function Navbar() {
  const bar = useRef(null)
  const menu = useRef(null)
  const toggleBtn = useRef(null)
  const wasOpen = useRef(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const introDone = useStore((s) => s.introDone)
  const { go } = usePageTransition()
  const { stop, start } = useSmoothScroll()

  // Scrolled state + hide on scroll down / show on scroll up
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        setScrolled(y > 60)
        if (open) return
        const hide = self.direction === 1 && y > 600
        gsap.to(bar.current, { yPercent: hide ? -110 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
      },
    })
    return () => st.kill()
  }, [open])

  // Entrance after the loading screen
  useGSAP(() => {
    if (!introDone || prefersReducedMotion()) return
    gsap.from(bar.current.querySelectorAll('[data-nav-item]'), { y: -20, autoAlpha: 0, stagger: 0.06, duration: 0.9, delay: 0.5 })
  }, [introDone])

  // Active section tracking
  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Mobile menu open/close animation + scroll lock + Esc
  useEffect(() => {
    const el = menu.current
    if (open) {
      wasOpen.current = true
      stop()
      gsap.to(bar.current, { yPercent: 0, duration: 0.3, overwrite: 'auto' })
      gsap.set(el, { display: 'flex' })
      gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' })
      gsap.fromTo(el.querySelectorAll('[data-menu-item]'), { yPercent: 120 }, { yPercent: 0, stagger: 0.06, duration: 0.8, delay: 0.35, ease: 'power4.out' })
      setTimeout(() => el.querySelector('a')?.focus(), 400)
      const onKey = (e) => e.key === 'Escape' && setOpen(false)
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
    if (!wasOpen.current) return undefined
    wasOpen.current = false
    start()
    if (el.style.display === 'flex') {
      gsap.to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.inOut', onComplete: () => gsap.set(el, { display: 'none' }) })
      toggleBtn.current?.focus()
    }
    return undefined
  }, [open, stop, start])

  const onNav = (e, id, label) => {
    e.preventDefault()
    setOpen(false)
    go(`#${id}`, label)
  }

  const dark = open
  return (
    <>
      <a href="#main" className="sr-only z-[110] rounded bg-charcoal px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-[85] transition-[background-color,padding,border-color,backdrop-filter] duration-500 ${
          scrolled && !open ? 'border-b border-charcoal/10 bg-ivory/80 py-3 backdrop-blur-md' : 'border-b border-transparent py-6'
        }`}
      >
        <nav className="container-x flex items-center justify-between" aria-label="Main">
          <a
            href="#home"
            data-nav-item
            onClick={(e) => onNav(e, 'home', 'Home')}
            className={`relative z-[2] text-sm transition-colors ${dark ? 'text-ivory' : 'text-charcoal'}`}
            aria-label={`${site.name}, back to top`}
          >
            <Wordmark />
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id} data-nav-item>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => onNav(e, l.id, l.label)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className="group relative py-2 text-[0.72rem] font-medium tracking-[0.22em] uppercase"
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-[var(--ease-arch)] ${
                      active === l.id ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" data-nav-item onClick={(e) => onNav(e, 'contact', 'Contact')} className="btn-solid hidden !px-5 !py-3 lg:inline-flex">
            Enquire
          </a>

          <button
            ref={toggleBtn}
            type="button"
            data-nav-item
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`relative z-[2] flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden ${dark ? 'text-ivory' : 'text-charcoal'}`}
          >
            <span className={`h-px w-7 bg-current transition-transform duration-500 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
            <span className={`h-px w-7 bg-current transition-transform duration-500 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
          </button>
        </nav>

      </header>

      <div
        id="mobile-menu"
        ref={menu}
        className="fixed inset-0 z-[84] hidden flex-col justify-between bg-charcoal px-6 pt-28 pb-10 text-ivory lg:hidden"
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <a
                data-menu-item
                href={`#${l.id}`}
                tabIndex={open ? 0 : -1}
                onClick={(e) => onNav(e, l.id, l.label)}
                className="flex items-baseline gap-4 font-serif text-[clamp(2.6rem,11vw,4rem)] leading-[1.1] font-light"
              >
                <span className="font-sans text-xs tracking-widest text-gold">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="text-sm text-sand">
          <p className="eyebrow mb-2 text-gold-soft">Studios</p>
          <p>{site.locations.join(' · ')}</p>
          <p>{site.region}</p>
        </div>
      </div>
    </>
  )
}
