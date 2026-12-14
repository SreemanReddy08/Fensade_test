/**
 * Procedural material textures drawn with SVG filters (no image downloads).
 * Replace with real material photography when available:
 *   <img src="/images/materials/concrete.webp" ... />
 */
import { useId } from 'react'

const presets = {
  concrete: { base: '#cfc9be', freq: '0.9', oct: 4, type: 'fractalNoise', alpha: 0.35, extra: null },
  stone: { base: '#9b8f7e', freq: '0.035 0.06', oct: 5, type: 'fractalNoise', alpha: 0.55, extra: 'veins' },
  wood: { base: '#8f6a45', freq: '0.008 0.22', oct: 3, type: 'fractalNoise', alpha: 0.5, extra: null },
  glass: { base: '#a9b9bb', freq: '0.004 0.01', oct: 2, type: 'fractalNoise', alpha: 0.35, extra: 'glass' },
  metal: { base: '#9a8458', freq: '0.002 0.9', oct: 2, type: 'fractalNoise', alpha: 0.45, extra: 'metal' },
  natural: { base: '#c7a98a', freq: '0.05', oct: 4, type: 'turbulence', alpha: 0.35, extra: null },
}

export default function MaterialTexture({ type = 'concrete', className = '' }) {
  const id = useId().replace(/:/g, '')
  const p = presets[type] ?? presets.concrete
  return (
    <svg className={className} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id={`f-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type={p.type} baseFrequency={p.freq} numOctaves={p.oct} seed={type.length * 7} result="n" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope={p.alpha} />
          </feComponentTransfer>
          <feBlend in2="SourceGraphic" mode="multiply" />
        </filter>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={p.extra === 'glass' ? 0.55 : p.extra === 'metal' ? 0.35 : 0.12} />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={p.base} filter={`url(#f-${id})`} />
      {p.extra === 'veins' && (
        <g stroke="#e9e2d6" strokeOpacity="0.45" fill="none">
          <path d="M-20 120 C 80 160, 160 60, 260 140 S 380 220, 440 180" strokeWidth="2" />
          <path d="M-20 330 C 90 300, 200 380, 300 320 S 400 300, 440 360" strokeWidth="1.2" />
        </g>
      )}
      {p.extra === 'glass' && (
        <g fill="#fff" fillOpacity="0.25">
          <polygon points="60,0 140,0 20,500 -60,500" />
          <polygon points="200,0 230,0 110,500 80,500" />
        </g>
      )}
      <rect width="400" height="500" fill={`url(#g-${id})`} />
    </svg>
  )
}
