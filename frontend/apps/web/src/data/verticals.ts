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

export const verticals: Vertical[] = [
  {
    id: 'training',
    slug: 'drone-training',
    title: 'Drone Training & Education',
    shortTitle: 'Training & Education',
    summary:
      'DGCA RPC pathways, specialised industry courses and hands-on STEM workshops for schools and aspiring pilots.',
    description:
      'Industry-oriented drone education spanning certification, building, cinematography, agriculture, disaster management, GIS processing and school-level STEM programmes.',
    href: '/solutions/training',
    accent: '#007BFF',
    image: '/images/vertical-training.jpg',
    offerings: [
      'DGCA Remote Pilot Certification (RPC) Training',
      'Drone Building Courses',
      'Drones for Aerial Cinematography',
      'Drones in Agriculture',
      'Drones in Disaster Management',
      'GIS & Drone Data Processing',
      'School-Level Drone & STEM Workshops',
      'Hands-on Drone Flying and Assembly Workshops',
    ],
  },
  {
    id: 'manufacturing',
    slug: 'drone-manufacturing',
    title: 'Drone Manufacturing, AI & Customised Solutions',
    shortTitle: 'Manufacturing & AI',
    summary:
      'Surveillance, survey, agriculture, inspection, logistics and AI-integrated platforms — plus custom design and payload integration.',
    description:
      'End-to-end drone design, development and manufacturing with AI capabilities tailored to customer requirements and technical feasibility.',
    href: '/solutions/manufacturing',
    accent: '#00D4FF',
    image: '/images/vertical-manufacturing.jpg',
    offerings: [
      'Surveillance Drones',
      'Survey-Grade Drones',
      'Agricultural Drones',
      'Industrial Inspection Drones',
      'FPV Drones',
      'Multipurpose Drones',
      'Disaster Management Drones',
      'Logistics & Supply Chain Drones',
      'Cargo & Delivery Drones',
      'Warehouse Management & Inventory Monitoring Drones',
      'AI-Integrated & Autonomous Drones',
      'Custom Drone Design, Development & Manufacturing',
      'Custom Payload Integration',
    ],
  },
  {
    id: 'services',
    slug: 'drone-services',
    title: 'Drone Services & Data Analytics',
    shortTitle: 'Services & Analytics',
    summary:
      'Surveying, mapping, inspection, agriculture, surveillance and GIS data processing for infrastructure and industry.',
    description:
      'Project-ready aerial services with actionable deliverables across land, infrastructure, energy, agriculture and security use cases.',
    href: '/solutions/services',
    accent: '#3D8BFF',
    image: '/images/vertical-services.jpg',
    offerings: [
      'Drone Surveying & Mapping',
      'GIS & Drone Data Processing',
      'Land and Topographical Surveys',
      'Infrastructure Surveys',
      'Road & Highway Surveys',
      'Railway Surveys',
      'Mining & Quarry Surveys',
      'Construction Progress Monitoring',
      'Industrial Asset Inspection',
      'Solar Plant Inspection',
      'Power Line Inspection',
      'Agricultural Drone Services',
      'Aerial Surveillance & Monitoring',
      'Aerial Photography & Cinematography',
      'Disaster Management Services',
      'Warehouse & Inventory Monitoring',
      'Customised Drone-Based Services',
    ],
  },
  {
    id: 'institutional',
    slug: 'institutional-solutions',
    title: 'Institutional Solutions & Centre of Excellence',
    shortTitle: 'Institutional & CoE',
    summary:
      'Drone labs, Centres of Excellence, STEM programmes and academic collaborations for schools, colleges and universities.',
    description:
      'Turnkey institutional infrastructure and curriculum-aligned programmes that build lasting drone capability on campus.',
    href: '/solutions/institutional',
    accent: '#5AC8FA',
    image: '/images/vertical-institutional.jpg',
    offerings: [
      'Drone Centre of Excellence (CoE)',
      'Drone Technology Lab Setup',
      'School-Level Drone & STEM Labs',
      'College & University Drone Labs',
      'Academic Collaborations',
      'Curriculum-Based Drone Education',
      'Faculty Development Programmes',
      'Student Skill Development Programmes',
      'Research & Development Collaborations',
      'Drone Simulator Lab Setup',
      'Industry-Oriented Workshops',
      'CSR-Based Skill Development Programmes',
    ],
  },
  {
    id: 'sports',
    slug: 'drone-sports',
    title: 'Drone Sports & Experiential Learning',
    shortTitle: 'Drone Sports',
    summary:
      'Drone soccer, FPV racing, arenas, tournaments and corporate or campus experiential events.',
    description:
      'Competitive and recreational drone sports — from soccer balls and arenas to racing tracks, training and turnkey event delivery.',
    href: '/solutions/sports',
    accent: '#00B4E4',
    image: '/images/vertical-sports.jpg',
    offerings: [
      'Drone Soccer Balls, Kits & Arenas',
      'Arena Installation & Commissioning',
      'Drone Soccer Training & Tournaments',
      'FPV Racing Drones & Track Setup',
      'Indoor & Outdoor Drone Arenas',
      'Simulators, Gates, Scoreboards & Accessories',
      'Corporate & Campus Experiential Programmes',
      'Turnkey Drone Sports Solutions',
    ],
  },
]
