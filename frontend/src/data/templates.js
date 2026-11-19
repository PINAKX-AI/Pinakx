/**
 * Template catalogue + colour palettes.
 * A palette only supplies the accent colours; light/dark "mode" supplies the
 * neutrals, so any template × palette × mode combination stays balanced.
 */
export const palettes = [
  { id: 'ocean', name: 'Ocean Blue', p: '#2563eb', p2: '#38bdf8', ink: '#ffffff', tl: '#1d4ed8', td: '#7db3ff' },
  { id: 'emerald', name: 'Emerald', p: '#059669', p2: '#34d399', ink: '#ffffff', tl: '#047857', td: '#4ade9f' },
  { id: 'violet', name: 'Royal Violet', p: '#7c3aed', p2: '#c084fc', ink: '#ffffff', tl: '#6d28d9', td: '#b794ff' },
  { id: 'gold', name: 'Midnight Gold', p: '#e8960f', p2: '#ffd98a', ink: '#1a1204', tl: '#a8680a', td: '#f6bd4b' },
  { id: 'crimson', name: 'Crimson', p: '#dc2626', p2: '#fb7185', ink: '#ffffff', tl: '#b91c1c', td: '#ff8a8a' },
  { id: 'sunset', name: 'Sunset', p: '#ea580c', p2: '#fbbf24', ink: '#ffffff', tl: '#c2410c', td: '#ffa05c' },
]

export const modes = {
  light: {
    '--t-bg': '#ffffff',
    '--t-surface': '#f5f6f9',
    '--t-surface-2': '#e9ecf2',
    '--t-text': '#0f1218',
    '--t-muted': '#5a6173',
    '--t-line': 'rgba(15, 18, 24, 0.1)',
    '--t-shadow': '0 18px 40px -22px rgba(15, 18, 24, 0.35)',
  },
  dark: {
    '--t-bg': '#0a0c11',
    '--t-surface': '#12151c',
    '--t-surface-2': '#1b1f2a',
    '--t-text': '#f2f3f6',
    '--t-muted': '#9aa1b0',
    '--t-line': 'rgba(255, 255, 255, 0.1)',
    '--t-shadow': '0 24px 50px -24px rgba(0, 0, 0, 0.8)',
  },
}

export function themeVars(paletteId, mode) {
  const p = palettes.find((x) => x.id === paletteId) || palettes[0]
  return {
    ...(modes[mode] || modes.light),
    '--t-p': p.p,
    '--t-p2': p.p2,
    '--t-ink': p.ink,
    '--t-a': mode === 'dark' ? p.td : p.tl,
  }
}

export const templateCategories = [
  'All',
  'E-commerce businesses',
  'Healthcare businesses',
  'Real estate companies',
  'Educational institutions',
  'Manufacturing and distribution businesses',
]

export const templates = [
  {
    id: 'ecommerce',
    name: 'NovaStore Commerce',
    category: 'E-commerce businesses',
    tagline: 'Modern retail & lifestyle online store',
    desc: 'High-conversion online storefront with interactive cart drawer, wishlist, dynamic categories, and promotional banners.',
    mode: 'light',
    palette: 'emerald',
    features: ['Working slide-out cart', 'Product filtering & search', 'Category tiles', 'Promotions & discount tags'],
    pages: ['Home', 'Shop', 'Categories', 'Cart'],
  },
  {
    id: 'healthcare',
    name: 'CarePulse Health',
    category: 'Healthcare businesses',
    tagline: 'Multi-specialty clinic & medical hospital',
    desc: 'Patient-centric medical portal with specialist directory, appointment booking, emergency support, and departmental services.',
    mode: 'light',
    palette: 'ocean',
    features: ['Doctor appointment booking', 'Department finder', 'Emergency 24×7 hotline', 'Specialist physician profiles'],
    pages: ['Home', 'Doctors', 'Departments', 'Appointment'],
  },
  {
    id: 'realestate',
    name: 'Skyline Estates',
    category: 'Real estate companies',
    tagline: 'Luxury residential & commercial developments',
    desc: 'Architectural showcase for property builders and real estate developers with floor plans, amenities, and VIP site-visit scheduler.',
    mode: 'dark',
    palette: 'gold',
    features: ['Interactive property filter', 'Site-visit scheduler', 'Amenity highlights', 'Inquiry & e-brochure download'],
    pages: ['Home', 'Properties', 'Developments', 'Contact'],
  },
  {
    id: 'education',
    name: 'EduSphere Academy',
    category: 'Educational institutions',
    tagline: 'Higher education, university & digital campus',
    desc: 'Comprehensive academic portal with program curricula, admissions prospectus flow, faculty highlights, and campus life.',
    mode: 'light',
    palette: 'violet',
    features: ['Online admissions inquiry', 'Program & course explorer', 'Faculty directory', 'Campus placement statistics'],
    pages: ['Home', 'Programs', 'Admissions', 'Campus'],
  },
  {
    id: 'manufacturing',
    name: 'IndusFlow Industrial',
    category: 'Manufacturing and distribution businesses',
    tagline: 'Industrial manufacturing & global B2B distribution',
    desc: 'Enterprise industrial website featuring facility capabilities, ISO standards, supply-chain logistics, and bulk quote requests.',
    mode: 'dark',
    palette: 'sunset',
    features: ['Instant RFQ / quote request', 'Facility capability showcase', 'Supply chain & logistics metrics', 'ISO & quality compliance'],
    pages: ['Home', 'Capabilities', 'Products', 'RFQ'],
  },
]

export const getTemplate = (id) => {
  const aliases = {
    bazaar: 'ecommerce',
    apex: 'manufacturing',
    foundry: 'realestate',
    nimbus: 'education',
    saffron: 'healthcare',
    studio: 'ecommerce',
  }
  const realId = aliases[id] || id
  return templates.find((t) => t.id === realId) || templates[0]
}
export const getPalette = (id) => palettes.find((p) => p.id === id) || palettes[0]
