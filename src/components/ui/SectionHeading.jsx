import RevealText from './RevealText'

/** Eyebrow + large serif heading + optional intro, used by every section. */
export default function SectionHeading({ index, eyebrow, title, intro, light = false, className = '', id }) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <p className={`eyebrow mb-6 flex items-center gap-4 ${light ? 'text-gold-soft' : 'text-gold'}`}>
        {index && <span>{index}</span>}
        <span className="h-px w-10 bg-current opacity-60" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <RevealText as="h2" id={id} className={`display text-[clamp(2.6rem,6vw,5.6rem)] ${light ? 'text-ivory' : 'text-charcoal'}`}>
        {title}
      </RevealText>
      {intro && <p className={`mt-8 max-w-xl text-base leading-relaxed ${light ? 'text-sand' : 'text-warm'}`}>{intro}</p>}
    </header>
  )
}
