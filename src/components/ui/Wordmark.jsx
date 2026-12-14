/** Text-based logo. Replace with an <img src="/logo.svg"> when a real logo exists. */
export default function Wordmark({ className = '', compact = false }) {
  return (
    <span className={`inline-flex items-baseline gap-2 whitespace-nowrap ${className}`}>
      <span className="font-serif text-[1.55em] leading-none font-normal tracking-[0.02em]">Fensade</span>
      {!compact && <span className="text-[0.62em] font-medium tracking-[0.34em] uppercase opacity-70">Design Studio</span>}
    </span>
  )
}
