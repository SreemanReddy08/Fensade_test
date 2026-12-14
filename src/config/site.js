/**
 * ============================================================================
 *  SITE CONFIG: the single place for studio details.
 * ============================================================================
 *  Everything marked PLACEHOLDER must be replaced with real information
 *  before the site goes live. Nothing here is a real phone number, email,
 *  address or social account. Empty strings hide the related UI gracefully.
 * ============================================================================
 */

export const site = {
  name: 'Fensade Design Studio',
  shortName: 'Fensade',
  founder: 'Anuroop Reddy',
  founderTitle: 'Founder & Architect',
  tagline: 'Spaces That Shape the Way You Live',
  intro: 'Architecture, interiors, and spaces designed with purpose.',

  locations: ['Hyderabad', 'Warangal', 'Karimnagar'],
  region: 'Telangana, India',

  contact: {
    // PLACEHOLDER: replace with the studio's real email, e.g. 'studio@yourdomain.com'
    email: '',
    emailDisplay: 'studio@your-domain.com (placeholder)',

    // PLACEHOLDER: digits only with country code, e.g. '91XXXXXXXXXX'.
    // Leave empty until you have a real WhatsApp business number.
    whatsapp: '',
    phoneDisplay: '+91 XXXXX XXXXX (placeholder)',

    // PLACEHOLDER: studio address lines
    address: ['Studio address (placeholder)', 'Hyderabad, Telangana'],
    hours: 'Mon to Sat, 10:00 to 18:30 (placeholder)',
  },

  // PLACEHOLDER: add real profile URLs. Empty url = shown as "coming soon".
  socials: [
    { label: 'Instagram', url: '' },
    { label: 'LinkedIn', url: '' },
    { label: 'Behance', url: '' },
    { label: 'Pinterest', url: '' },
  ],

  // Optional form endpoint (see .env.example). Empty = demo mode.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]
