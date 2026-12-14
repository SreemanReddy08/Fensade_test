/** Footer: wordmark, locations, social placeholders, copyright. */
import { site, navLinks } from '../config/site'
import { usePageTransition } from './PageTransition'
import Wordmark from './ui/Wordmark'

export default function Footer() {
  const { go } = usePageTransition()
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 bg-ink pt-24 pb-10 text-ivory" aria-label="Footer">
      <div className="container-x">
        <p className="display max-w-4xl text-[clamp(2.6rem,7vw,6.5rem)]">
          Spaces that shape <span className="text-gold italic">the way you live.</span>
        </p>

        <div className="mt-20 grid gap-12 border-t border-ivory/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Wordmark className="text-lg" />
            <p className="mt-4 max-w-xs text-sm text-stone">{site.intro}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-4 text-gold-soft">Explore</p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => (e.preventDefault(), go(`#${l.id}`, l.label))} className="text-sand transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-4 text-gold-soft">Locations</p>
            <ul className="space-y-1 text-sm text-sand">
              {site.locations.map((c) => (
                <li key={c}>{c}</li>
              ))}
              <li className="text-stone">{site.region}</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4 text-gold-soft">Follow</p>
            <ul className="space-y-1 text-sm">
              {site.socials.map((s) => (
                <li key={s.label}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-sand hover:text-gold">
                      {s.label} ↗
                    </a>
                  ) : (
                    <span className="text-stone" title="Add the profile URL in src/config/site.js">
                      {s.label} <span className="text-xs">(placeholder)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-stone sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Founder & Architect: {site.founder}</p>
          <a href="#home" onClick={(e) => (e.preventDefault(), go('#home', 'Home'))} className="hover:text-gold">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
