/**
 * Generates lightweight SVG placeholder "renders" for the sample projects.
 * They are deliberately abstract and labelled PLACEHOLDER so nobody mistakes
 * them for real work. Replace them with real renders/photos (see docs/IMAGES.md).
 *
 * Run: npm run placeholders
 */
import { writeFileSync, mkdirSync } from 'node:fs'

const W = 1600
const H = 2000
const pal = {
  sky: [['#e9e4da', '#d8d0c2'], ['#efe9df', '#cfc6b6'], ['#e4ddd0', '#b9ad99'], ['#2a2826', '#4a4540'], ['#ece6dc', '#d9cbb0']],
  concrete: '#d9d4cb',
  concreteDark: '#a9a397',
  charcoal: '#1c1b19',
  wood: '#8a6844',
  gold: '#b89b5e',
  glass: '#3b4246',
  green: '#6f7660',
}

function rng(seed) {
  let s = 0
  for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}

const label = (t) => `
  <g font-family="Helvetica, Arial, sans-serif" fill="#1c1b19" opacity="0.55">
    <rect x="60" y="${H - 120}" width="560" height="56" fill="#f4f1ea" opacity="0.85"/>
    <text x="84" y="${H - 83}" font-size="26" letter-spacing="4">PLACEHOLDER · ${t.toUpperCase()}</text>
  </g>`

function building(r, variant) {
  const g = []
  const ground = H * 0.72
  const x0 = 180 + r() * 120
  const w = 1000 + r() * 160
  // ground
  g.push(`<rect x="0" y="${ground}" width="${W}" height="${H - ground}" fill="#cfc7b8"/>`)
  g.push(`<rect x="0" y="${ground}" width="${W}" height="10" fill="#b8ae9c"/>`)
  if (variant === 'pool') g.push(`<rect x="${x0 - 60}" y="${ground + 40}" width="${w * 0.8}" height="90" fill="#7c8a8c" opacity="0.8"/><rect x="${x0 - 60}" y="${ground + 40}" width="${w * 0.8}" height="8" fill="#f4f1ea" opacity="0.6"/>`)
  // lower glass volume
  const lh = 300 + r() * 80
  g.push(`<rect x="${x0 + 80}" y="${ground - lh}" width="${w - 200}" height="${lh}" fill="${pal.glass}"/>`)
  for (let i = 0; i < 7; i++) g.push(`<rect x="${x0 + 80 + i * ((w - 200) / 7)}" y="${ground - lh}" width="6" height="${lh}" fill="#1c1b19" opacity="0.7"/>`)
  g.push(`<rect x="${x0 + 120}" y="${ground - lh * 0.55}" width="${(w - 260) * 0.4}" height="${lh * 0.55}" fill="${pal.gold}" opacity="0.35"/>`)
  // slab
  g.push(`<rect x="${x0}" y="${ground - lh - 34}" width="${w}" height="34" fill="${pal.concrete}"/>`)
  // upper volume (cantilever)
  const uh = 280 + r() * 90
  const ux = x0 + (r() > 0.5 ? 220 : -40)
  const uw = w * (0.62 + r() * 0.15)
  const upperFill = variant === 'wood' ? pal.wood : variant === 'dark' ? pal.charcoal : pal.concrete
  g.push(`<rect x="${ux}" y="${ground - lh - 34 - uh}" width="${uw}" height="${uh}" fill="${upperFill}"/>`)
  g.push(`<rect x="${ux + uw * 0.12}" y="${ground - lh - 34 - uh * 0.72}" width="${uw * 0.5}" height="${uh * 0.5}" fill="${pal.glass}"/>`)
  // fins
  for (let i = 0; i < 9; i++) g.push(`<rect x="${ux + uw * 0.12 + i * (uw * 0.5 / 9)}" y="${ground - lh - 34 - uh * 0.72}" width="8" height="${uh * 0.5}" fill="${variant === 'wood' ? '#6d5236' : pal.wood}"/>`)
  // roof
  g.push(`<rect x="${ux - 40}" y="${ground - lh - 34 - uh - 26}" width="${uw + 80}" height="26" fill="${variant === 'dark' ? pal.gold : pal.charcoal}"/>`)
  // shadow under slab
  g.push(`<rect x="${x0 + 80}" y="${ground - lh}" width="${w - 200}" height="40" fill="#000" opacity="0.18"/>`)
  // trees
  for (let i = 0; i < 3; i++) {
    const tx = 80 + r() * (W - 160)
    const tr = 70 + r() * 80
    g.push(`<rect x="${tx - 5}" y="${ground - tr * 1.6}" width="10" height="${tr * 1.6}" fill="#4a453d"/>`)
    g.push(`<circle cx="${tx}" cy="${ground - tr * 1.8}" r="${tr}" fill="${pal.green}" opacity="0.85"/>`)
  }
  return g.join('')
}

function interior(r) {
  const g = []
  g.push(`<rect width="${W}" height="${H}" fill="#e7e1d6"/>`)
  g.push(`<rect x="0" y="${H * 0.7}" width="${W}" height="${H * 0.3}" fill="#b89d78"/>`)
  for (let i = 0; i < 20; i++) g.push(`<rect x="${i * 80}" y="${H * 0.7}" width="2" height="${H * 0.3}" fill="#8a6844" opacity="0.35"/>`)
  // window wall
  g.push(`<rect x="${W * 0.55}" y="${H * 0.12}" width="${W * 0.4}" height="${H * 0.58}" fill="#cfd4cf"/>`)
  g.push(`<rect x="${W * 0.75}" y="${H * 0.12}" width="8" height="${H * 0.58}" fill="#1c1b19"/>`)
  // light beam
  g.push(`<polygon points="${W * 0.55},${H * 0.7} ${W * 0.95},${H * 0.7} ${W * 0.6},${H * 0.95} ${W * 0.1},${H * 0.95}" fill="#fff6e0" opacity="0.35"/>`)
  // sofa
  g.push(`<rect x="${W * 0.1}" y="${H * 0.6}" width="${W * 0.42}" height="${H * 0.08}" fill="#d9d2c3"/>`)
  g.push(`<rect x="${W * 0.1}" y="${H * 0.54}" width="${W * 0.42}" height="${H * 0.07}" fill="#cbc3b2"/>`)
  // pendant
  g.push(`<rect x="${W * 0.3 - 1}" y="0" width="2" height="${H * 0.3}" fill="#1c1b19"/><circle cx="${W * 0.3}" cy="${H * 0.32}" r="44" fill="${pal.gold}"/>`)
  // wall slats
  for (let i = 0; i < 14; i++) g.push(`<rect x="${40 + i * 30}" y="${H * 0.12}" width="16" height="${H * 0.38}" fill="${pal.wood}" opacity="${0.7 + r() * 0.3}"/>`)
  return g.join('')
}

function pavilion(r) {
  const g = []
  const ground = H * 0.72
  g.push(`<rect x="0" y="${ground}" width="${W}" height="${H - ground}" fill="#cfc7b8"/>`)
  g.push(`<polygon points="200,${ground - 520} 800,${ground - 380} 1400,${ground - 560} 1400,${ground - 520} 800,${ground - 340} 200,${ground - 480}" fill="${pal.charcoal}"/>`)
  for (let i = 0; i < 6; i++) g.push(`<rect x="${260 + i * 220}" y="${ground - 460 + (i % 2) * 20}" width="12" height="${460 - (i % 2) * 20}" fill="${pal.wood}"/>`)
  g.push(`<polygon points="200,${ground} 1400,${ground} 1250,${ground + 160} 50,${ground + 160}" fill="#000" opacity="0.12"/>`)
  return g.join('')
}

const items = [
  ['courtyard-house', 'building', 0, 'Sample render'],
  ['stone-villa', 'pool', 1, 'Sample render'],
  ['teak-apartment', 'interior', 2, 'Sample interior'],
  ['brick-studio', 'dark', 3, 'Sample render'],
  ['garden-residence', 'wood', 4, 'Sample render'],
  ['pavilion', 'pavilion', 0, 'Concept sketch'],
  ['riverside-retail', 'dark', 2, 'Sample render'],
  ['hillside-villa', 'pool', 4, 'Sample render'],
]

mkdirSync('public/images/projects', { recursive: true })
for (const [id, variant, skyIdx, lbl] of items) {
  const r = rng(id)
  const [s1, s2] = pal.sky[skyIdx]
  const sunX = 300 + r() * 1000
  const body = variant === 'interior' ? interior(r) : variant === 'pavilion' ? pavilion(r) : building(r, variant)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  <circle cx="${sunX}" cy="${380 + r() * 200}" r="${110 + r() * 60}" fill="${pal.gold}" opacity="0.35"/>
  ${body}
  ${label(lbl)}
</svg>`
  writeFileSync(`public/images/projects/${id}.svg`, svg)
}

// About section placeholder (studio/founder image slot)
mkdirSync('public/images/about', { recursive: true })
{
  const r = rng('about')
  writeFileSync(
    'public/images/about/studio-placeholder.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${interior(r)}${label('Studio / portrait photo')}</svg>`,
  )
}
console.log('Placeholder images written to public/images/')
