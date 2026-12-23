export type PurchaseMethod =
  | 'buy'
  | 'buy-or-quote'
  | 'quote'
  | 'proposal'

export type Product = {
  id: string
  slug: string
  name: string
  category: string
  summary: string
  overview: string
  features: string[]
  specifications: { label: string; value: string }[]
  applications: string[]
  configurations: string[]
  price: number | null
  priceLabel: string
  purchaseMethod: PurchaseMethod
  featured?: boolean
  imageTone: string
  /** Optional catalogue / marketing card under public/images */
  image?: string
}

export const productCategories = [
  'Drone Soccer',
  'Arenas & Infrastructure',
  'FPV & Racing',
  'Accessories & Spares',
  'Industrial Platforms',
] as const

export const products: Product[] = [
  {
    id: 'soccer-ball',
    slug: 'drone-soccer-ball',
    name: 'Drone Soccer Ball',
    category: 'Drone Soccer',
    summary: 'Competition-ready drone soccer ball for training and matches.',
    overview:
      'Durable drone soccer ball designed for indoor arenas and organised play. Suitable for academies, schools and clubs.',
    features: ['Arena-ready durability', 'Club & academy friendly', 'Bulk order support'],
    specifications: [
      { label: 'Use case', value: 'Drone soccer matches & training' },
      { label: 'Availability', value: 'Standard & bulk packs' },
      { label: 'Warranty', value: 'As per product warranty policy' },
    ],
    applications: ['Schools', 'Colleges', 'Sports academies', 'Corporate events'],
    configurations: ['Single unit', 'Team pack', 'Bulk institutional pack'],
    price: 14999,
    priceLabel: '₹14,999',
    purchaseMethod: 'buy-or-quote',
    featured: true,
    imageTone: '#007BFF',
  },
  {
    id: 'team-kit',
    slug: 'drone-soccer-team-kit',
    name: 'Drone Soccer Team Kit',
    category: 'Drone Soccer',
    summary: 'Matched kit for competitive drone soccer teams.',
    overview: 'Team kit bundling competition essentials for organised drone soccer squads.',
    features: ['Team-ready bundle', 'Training & match use', 'Quote support for custom branding'],
    specifications: [
      { label: 'Contents', value: 'Team essentials pack (details on request)' },
      { label: 'Customisation', value: 'Branding options on quote' },
    ],
    applications: ['Inter-school competitions', 'College leagues', 'Academies'],
    configurations: ['Standard team kit', 'Custom branded kit'],
    price: 89999,
    priceLabel: '₹89,999',
    purchaseMethod: 'buy-or-quote',
    featured: true,
    imageTone: '#00D4FF',
  },
  {
    id: 'toy-drone',
    slug: 'toy-drone',
    name: 'Toy Drones',
    category: 'Drone Soccer',
    summary: 'Beginner-friendly toy drones for drone soccer practice, schools and recreational flying.',
    overview:
      'Toy drones for first-flight practice, classroom demos and recreational drone soccer sessions. Suitable for academies, schools and event programmes.',
    features: ['Easy first-flight controls', 'Indoor-friendly practice', 'Bulk institutional packs'],
    specifications: [
      { label: 'Use case', value: 'Practice, demos and recreational flying' },
      { label: 'Availability', value: 'Single units and institutional packs' },
    ],
    applications: ['Schools', 'Colleges', 'Drone soccer academies', 'Corporate events'],
    configurations: ['Single unit', 'Class pack', 'Bulk institutional pack'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#00B4E4',
  },
  {
    id: 'custom-arena',
    slug: 'custom-drone-soccer-arena',
    name: 'Customised Drone Soccer Arena',
    category: 'Arenas & Infrastructure',
    summary: 'Bespoke arena design for unique venues and branding.',
    overview: 'Custom arena engineering for non-standard spaces, branding and competition formats.',
    features: ['Site-specific design', 'Commissioning available', 'Proposal-led delivery'],
    specifications: [{ label: 'Scope', value: 'Custom — based on site survey' }],
    applications: ['Large campuses', 'Dedicated sports venues', 'Corporate experience centres'],
    configurations: ['Design + supply', 'Turnkey install'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#003A75',
  },
  {
    id: 'batteries',
    slug: 'drone-batteries-chargers',
    name: 'Batteries, Chargers & Controllers',
    category: 'Accessories & Spares',
    summary: 'Essential power and control accessories for drone fleets.',
    overview: 'Batteries, chargers and controllers for training fleets, sports drones and operational platforms.',
    features: ['Fleet-ready SKUs', 'Compatible accessory sets', 'Fast replenishment for institutions'],
    specifications: [
      { label: 'Range', value: 'Multiple capacities (confirm per platform)' },
      { label: 'Sales', value: 'Online purchase' },
    ],
    applications: ['Training centres', 'Sports teams', 'Service fleets'],
    configurations: ['Single units', 'Bulk packs'],
    price: 4999,
    priceLabel: 'From ₹4,999',
    purchaseMethod: 'buy',
    featured: true,
    imageTone: '#1A3A5C',
  },
  {
    id: 'spares',
    slug: 'drone-spare-parts',
    name: 'Spare Parts',
    category: 'Accessories & Spares',
    summary: 'Props, frames, motors and maintenance spares.',
    overview: 'Common spare parts to keep training, sports and service drones flight-ready.',
    features: ['Maintenance essentials', 'Quick ship SKUs', 'Bulk institutional orders'],
    specifications: [{ label: 'Catalogue', value: 'Expanding SKU list' }],
    applications: ['Workshops', 'Arenas', 'Service operations'],
    configurations: ['Individual parts', 'Maintenance kits'],
    price: 999,
    priceLabel: 'From ₹999',
    purchaseMethod: 'buy',
    featured: true,
    imageTone: '#245B8A',
  },
  {
    id: 'fpv-racing',
    slug: 'fpv-racing-drone',
    name: 'FPV Drone',
    category: 'FPV & Racing',
    summary: 'Agile FPV platforms for racing, freestyle and experiential flying.',
    overview: 'FPV drones for tracks, competitions, training programmes and immersive flight.',
    features: ['Racing agility', 'Training & competition use', 'Quote for custom builds'],
    specifications: [
      { label: 'Class', value: 'FPV' },
      { label: 'Purchase', value: 'Buy online or request quote' },
    ],
    applications: ['Racing clubs', 'Campus events', 'Pilot training'],
    configurations: ['Ready-to-fly', 'Custom race setup'],
    price: 34999,
    priceLabel: 'From ₹34,999',
    purchaseMethod: 'buy-or-quote',
    featured: true,
    imageTone: '#007BFF',
    image: '/images/products/fpv.jpg',
  },
  {
    id: 'industrial-custom',
    slug: 'custom-industrial-drone',
    name: 'Customised Industrial Drone',
    category: 'Industrial Platforms',
    summary: 'Bespoke industrial platforms with optional AI payloads.',
    overview:
      'Custom design and manufacturing for surveillance, survey, agriculture, inspection, logistics and warehouse use cases — with AI integration where feasible.',
    features: [
      'Requirement-led design',
      'Payload integration',
      'AI options: detection, CV, autonomy, edge processing',
    ],
    specifications: [{ label: 'Delivery model', value: 'Quotation / proposal based' }],
    applications: [
      'Surveillance',
      'Survey',
      'Agriculture',
      'Inspection',
      'Logistics',
      'Warehouse inventory',
    ],
    configurations: ['Airframe only', 'Airframe + payload', 'Airframe + AI stack'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#0B192F',
  },
  {
    id: 'turnkey-sports',
    slug: 'turnkey-drone-sports-solution',
    name: 'Turnkey Drone Sports Solution',
    category: 'Arenas & Infrastructure',
    summary: 'End-to-end sports programme: gear, arena, training and events.',
    overview: 'Complete drone sports deployment covering equipment, infrastructure, training and launch events.',
    features: ['Single-partner delivery', 'Training + events', 'Proposal-based scoping'],
    specifications: [{ label: 'Engagement', value: 'Request a Proposal' }],
    applications: ['Institutions', 'Sports academies', 'Corporate campuses'],
    configurations: ['Pilot programme', 'Full campus rollout'],
    price: null,
    priceLabel: 'Request a Proposal',
    purchaseMethod: 'proposal',
    imageTone: '#00A3C4',
  },
  {
    id: 'surveillance-drone',
    slug: 'surveillance-drone',
    name: 'Surveillance Drone',
    category: 'Industrial Platforms',
    summary: 'Aerial surveillance platforms for security and monitoring.',
    overview: 'Surveillance-oriented drone platforms configurable for persistent monitoring missions.',
    features: ['Mission-configurable', 'Optional AI surveillance stack', 'Quote-based configurations'],
    specifications: [{ label: 'Sales model', value: 'Catalogue + quote' }],
    applications: ['Security', 'Perimeter monitoring', 'Public safety support'],
    configurations: ['Standard', 'AI-enabled'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#0E2A4A',
    image: '/images/products/surveillance.jpg',
  },
  {
    id: 'survey-drone',
    slug: 'survey-grade-drone',
    name: 'Survey Drone',
    category: 'Industrial Platforms',
    summary: 'Survey platforms with RGB, thermal, LiDAR and multispectral payload options.',
    overview:
      'Survey drones configurable for RGB mapping, thermal inspection support, LiDAR capture and multispectral crop / terrain analytics.',
    features: [
      'RGB & thermal payload options',
      'LiDAR-ready configurations',
      'Multispectral sensor options',
      'Pairs with data processing services',
    ],
    specifications: [
      { label: 'Sensors', value: 'RGB, Thermal, LiDAR, Multispectral (as scoped)' },
      { label: 'Sales model', value: 'Quote' },
    ],
    applications: ['Land survey', 'Infrastructure', 'Mining', 'Agriculture mapping'],
    configurations: ['RGB mapping kit', 'Thermal kit', 'LiDAR kit', 'Multispectral kit', 'Custom sensor suite'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#123556',
    image: '/images/products/survey.jpg',
  },
  {
    id: 'agri-drone',
    slug: 'agricultural-drone',
    name: 'Agricultural Drone',
    category: 'Industrial Platforms',
    summary: 'Spray and scout platforms for agricultural operations.',
    overview: 'Agricultural drones for spraying and crop monitoring workflows.',
    features: ['Field operations focus', 'Training pathways available', 'Customisation on request'],
    specifications: [{ label: 'Sales model', value: 'Quote' }],
    applications: ['Farming', 'Agri-business', 'Cooperatives'],
    configurations: ['Spray', 'Scout', 'Combined'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#1B4D3E',
    image: '/images/products/agriculture.jpg',
  },
  {
    id: 'warehouse-drone',
    slug: 'warehouse-management-drone',
    name: 'Warehouse Management Drone',
    category: 'Industrial Platforms',
    summary: 'Inventory monitoring and warehouse automation-oriented platforms.',
    overview:
      'Drones for warehouse inventory monitoring and indoor / facility logistics visibility with optional automation.',
    features: ['Warehouse inventory focus', 'Automation options', 'Feasibility-led AI'],
    specifications: [{ label: 'Sales model', value: 'Quote' }],
    applications: ['Warehouses', 'Supply chain', 'E-commerce ops'],
    configurations: ['Inventory monitoring', 'Facility survey platforms'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#1A365D',
    image: '/images/products/warehouse.jpg',
  },
  {
    id: 'crowd-multipurpose',
    slug: 'crowd-monitoring-multipurpose-drone',
    name: 'Crowd Monitoring & Multipurpose Drone',
    category: 'Industrial Platforms',
    summary: 'Flexible platforms for crowd monitoring and multi-mission deployments.',
    overview:
      'Multipurpose drones configurable for crowd monitoring, event awareness and mixed operational roles.',
    features: ['Crowd monitoring configurations', 'Multipurpose mission flexibility', 'Quote-based payloads'],
    specifications: [{ label: 'Sales model', value: 'Quote' }],
    applications: ['Public events', 'Campus security support', 'Multi-role fleets'],
    configurations: ['Crowd monitoring kit', 'Multipurpose base platform'],
    price: null,
    priceLabel: 'Request a Quote',
    purchaseMethod: 'quote',
    featured: true,
    imageTone: '#2C3E50',
    image: '/images/products/crowd-monitoring.jpg',
  },
]

/** Ordered catalogue for Our Product Offerings */
export const productOfferingSlugs = [
  'agricultural-drone',
  'survey-grade-drone',
  'surveillance-drone',
  'warehouse-management-drone',
  'crowd-monitoring-multipurpose-drone',
  'fpv-racing-drone',
] as const

export function getProductOfferings() {
  return productOfferingSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p))
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function formatInr(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
