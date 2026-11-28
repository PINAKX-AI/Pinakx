/**
 * Template catalogue + colour palettes for India's top 10 trending startup categories.
 * Palettes supply accent + glow tokens; light/dark mode supplies neutral & glass surfaces.
 */
export const palettes = [
  { id: 'ocean', name: 'Ocean Cyan', p: '#2563eb', p2: '#06b6d4', ink: '#ffffff', tl: '#1d4ed8', td: '#67e8f9' },
  { id: 'emerald', name: 'Mint Emerald', p: '#059669', p2: '#34d399', ink: '#ffffff', tl: '#047857', td: '#4ade9f' },
  { id: 'violet', name: 'Electric Violet', p: '#7c3aed', p2: '#ec4899', ink: '#ffffff', tl: '#6d28d9', td: '#f472b6' },
  { id: 'gold', name: 'Royal Gold', p: '#d97706', p2: '#fcd34d', ink: '#1a1204', tl: '#a8680a', td: '#f6bd4b' },
  { id: 'crimson', name: 'Pulse Crimson', p: '#e11d48', p2: '#fb7185', ink: '#ffffff', tl: '#be123c', td: '#fda4af' },
  { id: 'sunset', name: 'Saffron Sunset', p: '#ea580c', p2: '#fbbf24', ink: '#ffffff', tl: '#c2410c', td: '#fdba74' },
  { id: 'cyber', name: 'Cyber Indigo', p: '#4f46e5', p2: '#2dd4bf', ink: '#ffffff', tl: '#4338ca', td: '#5eead4' },
  { id: 'teal', name: 'Aqua Teal', p: '#0d9488', p2: '#38bdf8', ink: '#ffffff', tl: '#0f766e', td: '#5eead4' },
]

export const modes = {
  light: {
    '--t-bg': '#ffffff',
    '--t-surface': '#f4f6fa',
    '--t-surface-2': '#e8ecf4',
    '--t-text': '#0d111a',
    '--t-muted': '#555d70',
    '--t-line': 'rgba(13, 17, 26, 0.11)',
    '--t-glass': 'rgba(255, 255, 255, 0.78)',
    '--t-glass-border': 'rgba(13, 17, 26, 0.1)',
    '--t-shadow': '0 22px 48px -22px rgba(13, 17, 26, 0.28)',
  },
  dark: {
    '--t-bg': '#07090f',
    '--t-surface': '#10141f',
    '--t-surface-2': '#171d2c',
    '--t-text': '#f4f6fb',
    '--t-muted': '#9ca5b8',
    '--t-line': 'rgba(255, 255, 255, 0.11)',
    '--t-glass': 'rgba(16, 20, 31, 0.72)',
    '--t-glass-border': 'rgba(255, 255, 255, 0.16)',
    '--t-shadow': '0 28px 60px -24px rgba(0, 0, 0, 0.85)',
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
    '--t-glow': `${p.p}55`,
  }
}

export const templateCategories = [
  'All',
  'Food',
  'Education',
  'Social Media',
  'E-Commerce',
  'FinTech',
  'Healthcare',
  'Real Estate',
  'Fitness',
  'Travel',
  'Manufacturing',
]

export const templates = [
  {
    id: 'food',
    name: 'Food & Cloud Kitchen',
    category: 'Food',
    tagline: 'SpiceRoute Kitchen · Delivery, QSR & regional menu',
    desc: 'Appetite-first cloud kitchen and restaurant storefront with chef photography hero, veg/non-veg filters, interactive dish tray, and 28-min express order.',
    mode: 'dark',
    palette: 'sunset',
    features: [
      'Interactive dish tray & ₹ order builder',
      'Veg / Non-Veg & regional cuisine tabs',
      'Cloud kitchen city hub selector',
      'FSSAI Grade-A hygiene & chef highlights',
    ],
    pages: ['Home', 'Menu', 'Kitchens', 'Order'],
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    category: 'Education',
    tagline: 'EduSphere Academy · Coaching, courses & campus',
    desc: 'Modern EdTech and university portal featuring sunlit smart-campus photography, stream filter tabs, placement metrics, and instant admissions application.',
    mode: 'light',
    palette: 'violet',
    features: [
      'Online admissions & prospectus flow',
      'Degree & bootcamp stream explorer',
      'Campus placement & recruiter stats',
      'Smart AI labs & incubation showcase',
    ],
    pages: ['Home', 'Programs', 'Admissions', 'Campus'],
  },
  {
    id: 'social',
    name: 'Social Media & Creators',
    category: 'Social Media',
    tagline: 'VibePulse Social · Reels, creator hub & brand growth',
    desc: 'High-voltage social media and creator marketing template with neon studio backdrop, live analytics bento widget, viral campaign filter, and project brief.',
    mode: 'dark',
    palette: 'cyber',
    features: [
      'Live social reach & ROAS HUD dashboard',
      'Reels, influencer & paid social filter',
      'Creator campaign showcase cards',
      'Interactive campaign brief & audit modal',
    ],
    pages: ['Home', 'Campaigns', 'Creators', 'Brief'],
  },
  {
    id: 'ecommerce',
    name: 'D2C & E-Commerce',
    category: 'E-Commerce',
    tagline: 'NovaStore D2C · Quick commerce, wishlist & cart',
    desc: 'High-converting Indian D2C retail storefront with studio product photography, live search & category filtering, wishlist toggle, and slide-out ₹ cart drawer.',
    mode: 'dark',
    palette: 'emerald',
    features: [
      'Working slide-out shopping cart in ₹',
      'Live search & category product filters',
      'Wishlist toggle & rating tags',
      'Express shipping & promo discount bar',
    ],
    pages: ['Home', 'Shop', 'Categories', 'Cart'],
  },
  {
    id: 'fintech',
    name: 'FinTech & Payments',
    category: 'FinTech',
    tagline: 'PayNova FinTech · UPI, credit lines & wealth tech',
    desc: 'Sleek RBI-ready FinTech & UPI payments template featuring frosted 3D glass card visuals, live EMI/credit estimator, product tabs, and e-KYC modal.',
    mode: 'dark',
    palette: 'ocean',
    features: [
      'Interactive holographic RuPay card UI',
      'UPI, MSME loan & wealth product tabs',
      '4-step instant e-KYC onboarding flow',
      'RBI & NPCI security compliance badges',
    ],
    pages: ['Home', 'Products', 'Security', 'Onboard'],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinics',
    category: 'Healthcare',
    tagline: 'CarePulse Health · Doctors, labs & tele-care',
    desc: 'Warm, trustworthy multi-specialty clinic and HealthTech portal with serene architectural backdrop, instant specialist slot booking, and 24×7 hotline.',
    mode: 'light',
    palette: 'teal',
    features: [
      'Instant doctor slot booking form',
      'Centres of excellence directory',
      'Specialist physician ratings & slots',
      '24×7 emergency & NABH accreditation bar',
    ],
    pages: ['Home', 'Doctors', 'Departments', 'Book'],
  },
  {
    id: 'realestate',
    name: 'Real Estate & PropTech',
    category: 'Real Estate',
    tagline: 'Skyline Estates · Luxury homes, villas & visits',
    desc: 'Architectural twilight showcase for Indian builders, luxury towers, and co-living spaces with RERA badges, budget filter, and VIP site-visit scheduler.',
    mode: 'dark',
    palette: 'gold',
    features: [
      'Residential, commercial & villa filters',
      'Multi-city location & budget search bar',
      '100% RERA & IGBC green trust pillars',
      'VIP chauffeur site-visit & e-brochure',
    ],
    pages: ['Home', 'Properties', 'Amenities', 'Visit'],
  },
  {
    id: 'fitness',
    name: 'Fitness & Wellness',
    category: 'Fitness',
    tagline: 'VitalForce Club · Gym, yoga & coaching studio',
    desc: 'High-energy athletic fitness & yoga club site with moody studio backdrop, Monthly/Annual billing toggle, class schedule filter, and 7-day trial pass.',
    mode: 'dark',
    palette: 'crimson',
    features: [
      'Strength, Yoga & CrossFit class tabs',
      'Monthly / Annual billing switch',
      'Certified Indian coaches directory',
      'Interactive 7-day free trial pass modal',
    ],
    pages: ['Home', 'Programs', 'Plans', 'Trainers'],
  },
  {
    id: 'travel',
    name: 'Travel & Tourism',
    category: 'Travel',
    tagline: 'WanderIndia Trips · Holidays, treks & stays',
    desc: 'Editorial Indian travel & experiential tourism portal with alpine photography hero, trip finder bar, regional circuit tabs, and custom itinerary planner.',
    mode: 'light',
    palette: 'ocean',
    features: [
      'Destination, month & traveler search bar',
      'Hill stations, beaches & heritage tabs',
      'Curated Indian holiday packages in ₹',
      'Custom itinerary & quote inquiry modal',
    ],
    pages: ['Home', 'Destinations', 'Packages', 'Plan Trip'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & EV',
    category: 'Manufacturing',
    tagline: 'IndusFlow Industrial · Precision CNC, EV & B2B RFQ',
    desc: 'Enterprise Make-in-India industrial & EV manufacturing site with glowing precision sparks backdrop, instant batch RFQ bar, ISO metrics, and engineering desk.',
    mode: 'dark',
    palette: 'sunset',
    features: [
      'Instant process & batch RFQ estimator',
      '5-axis CNC, molding & EV capability specs',
      'ISO 9001 & IATF 16949 quality metrics',
      'Engineering desk RFQ submission modal',
    ],
    pages: ['Home', 'Capabilities', 'Sectors', 'RFQ'],
  },
]

const legacyAliases = {
  agency: 'social',
  bazaar: 'ecommerce',
  apex: 'manufacturing',
  foundry: 'realestate',
  nimbus: 'education',
  saffron: 'food',
  studio: 'social',
}

export const getTemplate = (id) => {
  if (!id) return undefined
  const realId = legacyAliases[id] || id
  return templates.find((t) => t.id === realId)
}

export const getPalette = (id) => palettes.find((p) => p.id === id) || palettes[0]
