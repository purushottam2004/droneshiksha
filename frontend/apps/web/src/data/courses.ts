export type CourseGroup = 'dgca' | 'non-dgca' | 'workshops'

export type CourseIconId =
  | 'dgca'
  | 'building'
  | 'cinema'
  | 'agriculture'
  | 'gis'
  | 'survey'
  | 'fpv'
  | 'workshop'

export type Course = {
  id: string
  slug: string
  title: string
  summary: string
  overview: string
  eligibility: string
  duration: string
  fees: string
  curriculum: string[]
  outcomes: string[]
  certification: string
  group: CourseGroup
  featured?: boolean
  /** Visual motif for course cards */
  icon: CourseIconId
  /** Course card / hero photo under public/images */
  image?: string
  /** Optional three-part pathway composite (DGCA RPC) */
  pathwayImage?: string
  /** Optional labelled pillars shown with the pathway image */
  pathway?: { title: string; description: string }[]
}

export const courseGroupLabels: Record<CourseGroup, string> = {
  dgca: 'DGCA Training',
  'non-dgca': 'Non-DGCA / Skill Enhancement Trainings',
  workshops: 'Drone Workshops',
}

/** Old course slugs that should redirect to a current course */
export const courseSlugRedirects: Record<string, string> = {
  'survey-gis-drone-data-processing': 'gis-drone-data-processing',
}

export const courses: Course[] = [
  {
    id: 'dgca-small-medium',
    slug: 'dgca-training-small-medium-class',
    title: 'DGCA RPC Training for Small & Medium Class',
    summary: 'DGCA Remote Pilot Certification pathway for Small and Medium class operations in India.',
    overview:
      'Structured preparation for DGCA Remote Pilot Certification (RPC) focused on Small & Medium class aircraft. This course includes three parts — classroom training (regulations, systems and safety theory), simulation training (risk-free stick time on professional simulators), and practical drone flying under authorised instructor supervision.',
    eligibility: 'As per applicable DGCA / RPTO norms (age, medical and documentation requirements apply).',
    duration: 'As per batch schedule — typically multi-day intensive',
    fees: 'On request',
    curriculum: [
      'Classroom training — aviation regulations, airspace awareness, Small & Medium class systems',
      'Simulation training — flight planning, risk assessment and controlled simulator drills',
      'Practical drone flying — supervised outdoor exercises and emergency procedures',
      'Safety culture and operational readiness for RPC assessment',
    ],
    outcomes: [
      'Ready for RPC assessment pathway (Small & Medium class)',
      'Operational safety mindset across classroom, sim and live flying',
      'Foundation for commercial remote pilot roles',
    ],
    certification: 'Aligned to DGCA RPC requirements via authorised partnership (details to be confirmed).',
    group: 'dgca',
    featured: true,
    icon: 'dgca',
    image: '/images/courses/dgca-rpc-small-medium.jpg',
    pathwayImage: '/images/dgca-rpc-small-medium-three-parts.jpg',
    pathway: [
      {
        title: 'Classroom Training',
        description: 'Regulations, airframe systems, flight planning and safety theory with instructor-led sessions.',
      },
      {
        title: 'Simulation Training',
        description: 'Risk-free stick time on professional flight simulators before outdoor flying.',
      },
      {
        title: 'Practical Drone Flying',
        description: 'Supervised live flying on marked training sites under DGCA-aligned instructor oversight.',
      },
    ],
  },
  {
    id: 'building-mro',
    slug: 'drone-building-mro',
    title: 'Drone Building & MRO (Basic & Advance)',
    summary: 'Hands-on build, maintenance, repair and overhaul pathways from basic to advance.',
    overview:
      'Learn airframe selection, propulsion, flight controllers, wiring, calibration, troubleshooting and MRO practices across basic and advance modules.',
    eligibility: 'Students, hobbyists and technicians with basic electronics interest.',
    duration: 'Weekend / short-term batches — Basic & Advance tracks',
    fees: 'On request',
    curriculum: [
      'Basic: airframe, propulsion, wiring and maiden flight',
      'Advance: diagnostics, repair workflows and overhaul practices',
      'Flight controller setup and tuning',
      'Safety, documentation and workshop discipline',
    ],
    outcomes: ['Build and maintain training platforms', 'Diagnose common hardware faults', 'Apply structured MRO habits'],
    certification: 'Course completion certificate from DroneShiksha Technologies',
    group: 'non-dgca',
    featured: true,
    icon: 'building',
    image: '/images/courses/drone-building-mro.jpg',
  },
  {
    id: 'cinematography',
    slug: 'aerial-cinematography',
    title: 'Aerial Cinematography',
    summary: 'Creative flight craft for film, media and content teams.',
    overview: 'Camera drone operation, shot planning, safety for productions and cinematic techniques.',
    eligibility: 'Creators, media students and professionals.',
    duration: 'Short professional workshop',
    fees: 'On request',
    curriculum: ['Camera platform overview', 'Framing and movement', 'Lighting and exposure basics', 'On-set safety'],
    outcomes: ['Plan and capture aerial sequences', 'Operate safely on production sets'],
    certification: 'Course completion certificate',
    group: 'non-dgca',
    featured: true,
    icon: 'cinema',
    image: '/images/courses/aerial-cinematography.jpg',
  },
  {
    id: 'agriculture',
    slug: 'drones-in-agriculture',
    title: 'Drones in Agriculture',
    summary: 'Spraying, scouting and crop-health workflows for agri teams.',
    overview:
      'Agricultural drone applications covering spray operations, monitoring concepts and field workflows.',
    eligibility: 'Farmers, agri-business staff and students.',
    duration: 'Short-term programme',
    fees: 'On request',
    curriculum: ['Agri drone types', 'Spray mission planning', 'Crop monitoring concepts', 'Safety and regulations'],
    outcomes: ['Understand agri drone workflows', 'Support field deployment decisions'],
    certification: 'Course completion certificate',
    group: 'non-dgca',
    featured: true,
    icon: 'agriculture',
    image: '/images/courses/drones-in-agriculture.jpg',
  },
  {
    id: 'gis-data',
    slug: 'gis-drone-data-processing',
    title: 'GIS & Drone Data Processing',
    summary: 'Software-based classroom training for maps, orthomosaics, GIS layers and analytics from drone data.',
    overview:
      'Classroom / lab-focused programme on processing drone imagery into GIS-ready deliverables — photogrammetry concepts, orthomosaics, DSM/DTM and reporting workflows used in planning and engineering.',
    eligibility: 'Survey, GIS, civil engineering and mapping learners.',
    duration: 'Multi-day classroom / lab programme',
    fees: 'On request',
    curriculum: [
      'Photogrammetry and drone data workflows',
      'Orthomosaic and DSM/DTM generation concepts',
      'GIS layer creation, export and analytics',
      'Quality checks and client-ready reporting',
    ],
    outcomes: ['Process sample drone datasets in software', 'Produce GIS-ready map outputs'],
    certification: 'Course completion certificate',
    group: 'non-dgca',
    featured: true,
    icon: 'gis',
    image: '/images/courses/gis-drone-data-processing.jpg',
  },
  {
    id: 'drone-surveying',
    slug: 'drone-based-surveying',
    title: 'Drone Based Surveying',
    summary: 'On-ground survey flight training — mission planning, field capture and site workflows.',
    overview:
      'Field-oriented training for drone-based surveying: site setup, flight planning, GCPs / checkpoints where applicable, and supervised capture missions that feed downstream GIS processing.',
    eligibility: 'Surveyors, civil / GIS teams and learners preparing for field mapping roles.',
    duration: 'Multi-day on-ground programme',
    fees: 'On request',
    curriculum: [
      'Survey mission planning and airspace checks',
      'Field setup, GCPs and capture discipline',
      'Supervised survey flight exercises',
      'Handoff to processing / GIS teams',
    ],
    outcomes: ['Plan and fly basic survey missions', 'Capture field-ready survey datasets'],
    certification: 'Course completion certificate',
    group: 'non-dgca',
    featured: true,
    icon: 'survey',
    image: '/images/courses/drone-based-surveying.jpg',
  },
  {
    id: 'fpv-training',
    slug: 'fpv-training',
    title: 'FPV Training',
    summary: 'First-person-view piloting skills for racing, freestyle and immersive flight.',
    overview:
      'FPV goggle workflows, line-of-sight awareness, simulator practice and supervised freestyle or racing fundamentals.',
    eligibility: 'Enthusiasts, students and sports / experiential groups.',
    duration: 'Short-term / weekend batches',
    fees: 'On request',
    curriculum: [
      'FPV hardware and link basics',
      'Simulator drills',
      'Safe outdoor / indoor practice',
      'Racing and freestyle fundamentals',
    ],
    outcomes: ['Confident basic FPV control', 'Safe immersion flight habits'],
    certification: 'Course completion certificate',
    group: 'non-dgca',
    featured: true,
    icon: 'fpv',
  },
  {
    id: 'drone-workshops',
    slug: 'drone-workshops',
    title: 'Drone Workshops',
    summary: 'Hands-on workshops for schools, campuses and experiential groups.',
    overview:
      'Compact workshop formats covering safety, assembly practice, supervised flying and STEM-oriented challenges.',
    eligibility: 'Schools, colleges, corporate experiential groups and enthusiasts.',
    duration: 'Half-day to multi-day',
    fees: 'On request',
    curriculum: ['Safety briefings', 'Assembly / flying labs', 'Team challenges', 'Q&A'],
    outcomes: ['Safe first exposure to drone tech', 'Spark STEM and skills interest'],
    certification: 'Participation certificate (where applicable)',
    group: 'workshops',
    featured: true,
    icon: 'workshop',
  },
]

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug)
}
