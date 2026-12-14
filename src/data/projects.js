/**
 * ============================================================================
 *  PROJECTS DATA
 * ============================================================================
 *  ⚠️  ALL PROJECTS BELOW ARE SAMPLE PLACEHOLDERS. They are NOT real,
 *  completed works of Fensade Design Studio. Replace each entry with a real
 *  project (or delete it) before publishing. The UI shows a "Sample" badge
 *  on any project where `placeholder: true`.
 *
 *  Images: drop renders/photos into /public/images/projects/ and point
 *  `cover` and `gallery` at them, e.g. '/images/projects/my-villa-01.webp'.
 *  Recommended: WebP/AVIF, 1600px wide for covers, 2400px for gallery,
 *  4:5 or 3:2 ratio. Always keep width/height so the layout never shifts.
 * ============================================================================
 */

export const categories = ['All', 'Residential', 'Villas', 'Interiors', 'Commercial', 'Conceptual']

export const projects = [
  {
    id: 'courtyard-house',
    placeholder: true,
    title: 'Courtyard House (Sample)',
    category: 'Residential',
    location: 'Hyderabad',
    year: '20XX',
    status: 'Sample concept',
    area: 'XXXX sq ft',
    cover: '/images/projects/courtyard-house.svg',
    gallery: ['/images/projects/courtyard-house.svg', '/images/projects/stone-villa.svg'],
    summary:
      'Placeholder description. A family home organised around a shaded central courtyard that brings light, air and greenery into every room.',
    highlights: ['Central courtyard for cross-ventilation', 'Exposed concrete and teak', 'Deep overhangs for the Telangana sun'],
  },
  {
    id: 'stone-villa',
    placeholder: true,
    title: 'Stone Ledge Villa (Sample)',
    category: 'Villas',
    location: 'Hyderabad outskirts',
    year: '20XX',
    status: 'Sample concept',
    area: 'XXXX sq ft',
    cover: '/images/projects/stone-villa.svg',
    gallery: ['/images/projects/stone-villa.svg', '/images/projects/pavilion.svg'],
    summary:
      'Placeholder description. A weekend villa of layered stone walls and cantilevered slabs that frame long views across the landscape.',
    highlights: ['Cantilevered upper volume', 'Local granite cladding', 'Infinity-edge pool'],
  },
  {
    id: 'teak-apartment',
    placeholder: true,
    title: 'Teak & Lime Apartment (Sample)',
    category: 'Interiors',
    location: 'Hyderabad',
    year: '20XX',
    status: 'Sample concept',
    area: 'XXXX sq ft',
    cover: '/images/projects/teak-apartment.svg',
    gallery: ['/images/projects/teak-apartment.svg', '/images/projects/courtyard-house.svg'],
    summary:
      'Placeholder description. A calm apartment interior with lime-plaster walls, warm teak joinery and carefully placed lighting.',
    highlights: ['Custom teak joinery', 'Lime-plaster finishes', 'Layered warm lighting'],
  },
  {
    id: 'brick-studio',
    placeholder: true,
    title: 'Brick Workspace (Sample)',
    category: 'Commercial',
    location: 'Warangal',
    year: '20XX',
    status: 'Sample concept',
    area: 'XXXX sq ft',
    cover: '/images/projects/brick-studio.svg',
    gallery: ['/images/projects/brick-studio.svg', '/images/projects/riverside-retail.svg'],
    summary:
      'Placeholder description. A compact office with a perforated brick screen that filters daylight and keeps the interiors cool.',
    highlights: ['Perforated brick jaali', 'Naturally lit workspaces', 'Low-maintenance materials'],
  },
  {
    id: 'garden-residence',
    placeholder: true,
    title: 'Garden Residence (Sample)',
    category: 'Residential',
    location: 'Karimnagar',
    year: '20XX',
    status: 'Sample concept',
    area: 'XXXX sq ft',
    cover: '/images/projects/garden-residence.svg',
    gallery: ['/images/projects/garden-residence.svg', '/images/projects/courtyard-house.svg'],
    summary:
      'Placeholder description. A two-storey home that steps down into its garden, with verandahs as shaded outdoor rooms.',
    highlights: ['Garden-facing verandahs', 'Clay tile roof', 'Rainwater harvesting'],
  },
  {
    id: 'pavilion',
    placeholder: true,
    title: 'Light Pavilion (Concept)',
    category: 'Conceptual',
    location: 'Telangana',
    year: '20XX',
    status: 'Speculative concept',
    area: 'n/a',
    cover: '/images/projects/pavilion.svg',
    gallery: ['/images/projects/pavilion.svg', '/images/projects/stone-villa.svg'],
    summary:
      'Placeholder description. A speculative pavilion studying how a single folded roof can shape light, shade and gathering.',
    highlights: ['Folded roof study', 'Light and shadow exploration', 'Modular timber structure'],
  },
  {
    id: 'riverside-retail',
    placeholder: true,
    title: 'Gallery Showroom (Sample)',
    category: 'Commercial',
    location: 'Karimnagar',
    year: '20XX',
    status: 'Sample concept',
    area: 'XXXX sq ft',
    cover: '/images/projects/riverside-retail.svg',
    gallery: ['/images/projects/riverside-retail.svg', '/images/projects/brick-studio.svg'],
    summary:
      'Placeholder description. A double-height showroom with a gallery-like sequence of display spaces and a glazed street front.',
    highlights: ['Double-height display hall', 'Glazed street frontage', 'Flexible display system'],
  },
  {
    id: 'hillside-villa',
    placeholder: true,
    title: 'Hillside Villa (Sample)',
    category: 'Villas',
    location: 'Warangal',
    year: '20XX',
    status: 'Sample concept',
    area: 'XXXX sq ft',
    cover: '/images/projects/hillside-villa.svg',
    gallery: ['/images/projects/hillside-villa.svg', '/images/projects/garden-residence.svg'],
    summary:
      'Placeholder description. A villa terraced into a gentle slope, with each level opening onto its own landscaped terrace.',
    highlights: ['Terraced section', 'Green roofs', 'Framed lake views'],
  },
]

/**
 * Featured project used by the walkthrough section.
 * PLACEHOLDER: swap the copy and drawings for a real project.
 */
export const featuredProject = {
  placeholder: true,
  title: 'The Linear Villa',
  subtitle: 'Featured sample concept',
  location: 'Hyderabad (placeholder)',
  year: '20XX',
  area: 'XXXX sq ft (placeholder)',
  panels: [
    {
      kicker: '01 · Plan',
      title: 'A plan organised by light',
      body: 'Placeholder text. Living spaces line the south edge behind deep overhangs, while service rooms form a thick wall to the west.',
    },
    {
      kicker: '02 · Elevation',
      title: 'Floating horizontal planes',
      body: 'Placeholder text. Two long slabs, one in board-formed concrete and one in timber, hover over a recessed glass base.',
    },
    {
      kicker: '03 · Materials',
      title: 'A restrained palette',
      body: 'Placeholder text. Concrete, local granite, teak and bronze-toned metal age gracefully and stay comfortable in heat.',
    },
    {
      kicker: '04 · Interior detail',
      title: 'Crafted at hand scale',
      body: 'Placeholder text. Joinery, handrails and light fittings are detailed so every surface you touch feels considered.',
    },
  ],
}
