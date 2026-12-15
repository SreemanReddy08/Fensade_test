/**
 * ============================================================================
 *  SITE CONFIG: the single place for studio details.
 * ============================================================================
 *  Empty strings hide the related UI gracefully.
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
    email: '',
    emailDisplay: '',

    // Digits only with country code for WhatsApp link
    whatsapp: '919866999002',
    phone: '+919866999002',
    phoneDisplay: '+91 98669 99002',

    address: ['Hyderabad, Telangana'],
    hours: 'Mon – Sat, 10:00 – 18:30',
  },

  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/fensade_designstudio?cnvx=MTFrczFpOHV5M2dvYw==' },
  ],

  // Optional form endpoint (see .env.example).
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
