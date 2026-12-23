export type Vertical = {
  id: string
  slug: string
  title: string
  shortTitle: string
  summary: string
  description: string
  href: string
  accent: string
  /** Public path under /images for vertical card + solution hero */
  image: string
  offerings: string[]
}

/** Display order: Academic Training → CoE/Labs → Drone Soccer Arena → Products → Services */
export const verticals: Vertical[] = [
  {
    id: 'training',
    slug: 'drone-training',
    title: 'Academic Training',
    shortTitle: 'Academic Training',
    summary:
      'DGCA Small & Medium class pathways, non-DGCA skill programmes, GIS, surveying, FPV training and workshops.',
    description:
      'Academic and skill-enhancement drone education — from DGCA certification for Small & Medium class to building & MRO, cinematography, agriculture, GIS & data processing, drone based surveying and FPV training, plus workshops.',
    href: '/solutions/training',
    accent: '#007BFF',
    image: '/images/vertical-training.jpg',
    offerings: [
      'DGCA RPC Training for Small & Medium class',
      'Non-DGCA / skill enhancement: Drone Building & MRO (Basic & Advance)',
      'Non-DGCA / skill enhancement: Aerial Cinematography',
      'Non-DGCA / skill enhancement: Drones in Agriculture',
      'Non-DGCA / skill enhancement: GIS & Drone Data Processing',
      'Non-DGCA / skill enhancement: Drone Based Surveying',
      'Non-DGCA / skill enhancement: FPV Training',
      'Drone Workshops',
    ],
  },
  {
    id: 'institutional',
    slug: 'institutional-solutions',
    title: 'Centre of Excellence & Drone Lab Setup',
    shortTitle: 'CoE & Drone Labs',
    summary:
      'Turnkey Centres of Excellence and drone laboratory setup for schools, colleges and universities.',
    description:
      'Institutional infrastructure and programmes — CoE design, drone technology labs, STEM labs, simulators, faculty enablement and campus capability build-out.',
    href: '/solutions/institutional',
    accent: '#5AC8FA',
    image: '/images/vertical-institutional.jpg',
    offerings: [
      'Drone Centre of Excellence (CoE)',
      'Drone Technology Lab Setup',
      'School-Level Drone & STEM Labs',
      'College & University Drone Labs',
      'Drone Simulator Lab Setup',
      'Faculty Development & Curriculum Support',
      'Research & Development Collaborations',
    ],
  },
  {
    id: 'sports',
    slug: 'drone-sports',
    title: 'Drone Soccer Arena',
    shortTitle: 'Drone Soccer Arena',
    summary:
      'Drone soccer arenas, balls, kits, toy drones, training, tournaments and turnkey experiential programmes.',
    description:
      'Compete and train with drone soccer — arena installation, equipment, toy drones, coaching pathways and campus or corporate events.',
    href: '/solutions/sports',
    accent: '#00B4E4',
    image: '/images/vertical-sports.jpg',
    offerings: [
      'Drone Soccer Arena Installation & Commissioning',
      'Drone Soccer Balls, Kits & Accessories',
      'Toy Drones',
      'Drone Soccer Training & Tournaments',
      'Indoor & Outdoor Arena Packages',
      'Corporate & Campus Experiential Programmes',
      'Turnkey Drone Soccer Solutions',
    ],
  },
  {
    id: 'manufacturing',
    slug: 'drone-manufacturing',
    title: 'Our Product Offerings',
    shortTitle: 'Product Offerings',
    summary:
      'Agricultural, survey (RGB, thermal, LiDAR, multispectral), surveillance, FPV, warehouse and multipurpose platforms.',
    description:
      'Catalogue and quote-led drone platforms for agriculture, surveying, surveillance, FPV, warehouse management, crowd monitoring and multipurpose missions.',
    href: '/solutions/manufacturing',
    accent: '#00D4FF',
    image: '/images/vertical-manufacturing.jpg',
    offerings: [
      'Agricultural Drone',
      'Survey Drone (RGB & Thermal, LiDAR, Multispectral)',
      'Surveillance Drones',
      'FPV Drones',
      'Warehouse Management Drone',
      'Crowd Monitoring & Multipurpose Drones',
    ],
  },
  {
    id: 'services',
    slug: 'drone-services',
    title: 'Drone Services',
    shortTitle: 'Services',
    summary:
      'Survey, data processing & reports, agricultural spraying, and tower-line / solar inspection programmes.',
    description:
      'Operational aerial services spanning mining, infrastructure, railway and road surveys, agricultural spraying, GIS deliverables and utility inspections.',
    href: '/solutions/services',
    accent: '#3D8BFF',
    image: '/images/vertical-services.jpg',
    offerings: [
      'Survey — Mining, Infrastructure, Railway, Roads & Agricultural Survey',
      'Data Processing, Deliverables & Reports',
      'Agricultural Spraying',
      'Inspection — Tower Line & Solar Panel Inspection',
    ],
  },
]
