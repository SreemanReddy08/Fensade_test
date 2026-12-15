/**
 * ============================================================================
 *  PROJECTS DATA
 * ============================================================================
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
    title: 'Courtyard House',
    category: 'Residential',
    location: 'Hyderabad',
    status: 'Design Concept',
    cover: '/images/projects/courtyard-house.svg',
    gallery: ['/images/projects/courtyard-house.svg', '/images/projects/stone-villa.svg'],
    summary:
      'A family home organised around a shaded central courtyard that brings light, air and greenery into every room.',
    highlights: ['Central courtyard for cross-ventilation', 'Exposed concrete and teak', 'Deep overhangs for the Telangana sun'],
  },
  {
    id: 'stone-villa',
    title: 'Stone Ledge Villa',
    category: 'Villas',
    location: 'Hyderabad outskirts',
    status: 'Design Concept',
    cover: '/images/projects/stone-villa.svg',
    gallery: ['/images/projects/stone-villa.svg', '/images/projects/pavilion.svg'],
    summary:
      'A weekend villa of layered stone walls and cantilevered slabs that frame long views across the landscape.',
    highlights: ['Cantilevered upper volume', 'Local granite cladding', 'Infinity-edge pool'],
  },
  {
    id: 'teak-apartment',
    title: 'Teak & Lime Apartment',
    category: 'Interiors',
    location: 'Hyderabad',
    status: 'Design Concept',
    cover: '/images/projects/teak-apartment.svg',
    gallery: ['/images/projects/teak-apartment.svg', '/images/projects/courtyard-house.svg'],
    summary:
      'A calm apartment interior with lime-plaster walls, warm teak joinery and carefully placed lighting.',
    highlights: ['Custom teak joinery', 'Lime-plaster finishes', 'Layered warm lighting'],
  },
  {
    id: 'brick-studio',
    title: 'Brick Workspace',
    category: 'Commercial',
    location: 'Warangal',
    status: 'Design Concept',
    cover: '/images/projects/brick-studio.svg',
    gallery: ['/images/projects/brick-studio.svg', '/images/projects/riverside-retail.svg'],
    summary:
      'A compact office with a perforated brick screen that filters daylight and keeps the interiors cool.',
    highlights: ['Perforated brick jaali', 'Naturally lit workspaces', 'Low-maintenance materials'],
  },
  {
    id: 'garden-residence',
    title: 'Garden Residence',
    category: 'Residential',
    location: 'Karimnagar',
    status: 'Design Concept',
    cover: '/images/projects/garden-residence.svg',
    gallery: ['/images/projects/garden-residence.svg', '/images/projects/courtyard-house.svg'],
    summary:
      'A two-storey home that steps down into its garden, with verandahs as shaded outdoor rooms.',
    highlights: ['Garden-facing verandahs', 'Clay tile roof', 'Rainwater harvesting'],
  },
  {
    id: 'pavilion',
    title: 'Light Pavilion',
    category: 'Conceptual',
    location: 'Telangana',
    status: 'Speculative Concept',
    cover: '/images/projects/pavilion.svg',
    gallery: ['/images/projects/pavilion.svg', '/images/projects/stone-villa.svg'],
    summary:
      'A speculative pavilion studying how a single folded roof can shape light, shade and gathering.',
    highlights: ['Folded roof study', 'Light and shadow exploration', 'Modular timber structure'],
  },
  {
    id: 'riverside-retail',
    title: 'Gallery Showroom',
    category: 'Commercial',
    location: 'Karimnagar',
    status: 'Design Concept',
    cover: '/images/projects/riverside-retail.svg',
    gallery: ['/images/projects/riverside-retail.svg', '/images/projects/brick-studio.svg'],
    summary:
      'A double-height showroom with a gallery-like sequence of display spaces and a glazed street front.',
    highlights: ['Double-height display hall', 'Glazed street frontage', 'Flexible display system'],
  },
  {
    id: 'hillside-villa',
    title: 'Hillside Villa',
    category: 'Villas',
    location: 'Warangal',
    status: 'Design Concept',
    cover: '/images/projects/hillside-villa.svg',
    gallery: ['/images/projects/hillside-villa.svg', '/images/projects/garden-residence.svg'],
    summary:
      'A villa terraced into a gentle slope, with each level opening onto its own landscaped terrace.',
    highlights: ['Terraced section', 'Green roofs', 'Framed lake views'],
  },
]

/**
 * Featured project used by the walkthrough section.
 */
export const featuredProject = {
  title: 'The Linear Villa',
  subtitle: 'Featured Concept',
  location: 'Hyderabad',
  status: 'Design Concept',
  panels: [
    {
      kicker: '01 · Plan',
      title: 'A plan organised by light',
      body: 'Living spaces line the south edge behind deep overhangs, while service rooms form a thick wall to the west.',
    },
    {
      kicker: '02 · Elevation',
      title: 'Floating horizontal planes',
      body: 'Two long slabs, one in board-formed concrete and one in timber, hover over a recessed glass base.',
    },
    {
      kicker: '03 · Materials',
      title: 'A restrained palette',
      body: 'Concrete, local granite, teak and bronze-toned metal age gracefully and stay comfortable in heat.',
    },
    {
      kicker: '04 · Interior detail',
      title: 'Crafted at hand scale',
      body: 'Joinery, handrails and light fittings are detailed so every surface you touch feels considered.',
    },
  ],
}
