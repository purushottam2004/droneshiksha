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
  featured?: boolean
}

export const courses: Course[] = [
  {
    id: 'dgca-rpc',
    slug: 'dgca-remote-pilot-certification',
    title: 'DGCA Remote Pilot Certification (RPC) Training',
    summary: 'Regulatory pathway for aspiring remote pilots in India.',
    overview:
      'Structured preparation for DGCA Remote Pilot Certification covering air regulations, flight operations, safety and practical flying under authorised training arrangements.',
    eligibility: 'As per applicable DGCA / RPTO norms (age, medical and documentation requirements apply).',
    duration: 'As per batch schedule — typically multi-day intensive',
    fees: 'On request',
    curriculum: [
      'Aviation regulations and airspace awareness',
      'Flight planning and risk assessment',
      'Aircraft systems and performance',
      'Practical flying exercises',
      'Emergency procedures and safety culture',
    ],
    outcomes: [
      'Ready for RPC assessment pathway',
      'Operational safety mindset',
      'Foundation for commercial remote pilot roles',
    ],
    certification: 'Aligned to DGCA RPC requirements via authorised partnership (details to be confirmed).',
    featured: true,
  },
  {
    id: 'drone-building',
    slug: 'drone-building',
    title: 'Drone Building Courses',
    summary: 'Hands-on assembly, tuning and flight of custom platforms.',
    overview:
      'Learn airframe selection, propulsion, flight controllers, wiring, calibration and maiden flight practices.',
    eligibility: 'Students, hobbyists and technicians with basic electronics interest.',
    duration: 'Weekend / short-term batches',
    fees: 'On request',
    curriculum: [
      'Airframe and component selection',
      'Soldering and wiring best practices',
      'Flight controller setup',
      'PID basics and tuning',
      'Test flights and troubleshooting',
    ],
    outcomes: ['Build and fly a training platform', 'Diagnose common hardware faults'],
    certification: 'Course completion certificate from DroneShiksha Technologies',
    featured: true,
  },
  {
    id: 'cinematography',
    slug: 'aerial-cinematography',
    title: 'Drones for Aerial Cinematography',
    summary: 'Creative flight craft for film, media and content teams.',
    overview: 'Camera drone operation, shot planning, safety for productions and cinematic techniques.',
    eligibility: 'Creators, media students and professionals.',
    duration: 'Short professional workshop',
    fees: 'On request',
    curriculum: ['Camera platform overview', 'Framing and movement', 'Lighting and exposure basics', 'On-set safety'],
    outcomes: ['Plan and capture aerial sequences', 'Operate safely on production sets'],
    certification: 'Course completion certificate',
  },
  {
    id: 'agriculture',
    slug: 'drones-in-agriculture',
    title: 'Drones in Agriculture',
    summary: 'Spraying, scouting and crop-health workflows for agri teams.',
    overview: 'Agricultural drone applications covering spray operations, NDVI-style monitoring concepts and field workflows.',
    eligibility: 'Farmers, agri-business staff and students.',
    duration: 'Short-term programme',
    fees: 'On request',
    curriculum: ['Agri drone types', 'Spray mission planning', 'Crop monitoring concepts', 'Safety and regulations'],
    outcomes: ['Understand agri drone workflows', 'Support field deployment decisions'],
    certification: 'Course completion certificate',
    featured: true,
  },
  {
    id: 'disaster',
    slug: 'drones-in-disaster-management',
    title: 'Drones in Disaster Management',
    summary: 'Aerial response skills for emergency and relief scenarios.',
    overview: 'Use of drones for situational awareness, search support and coordination in disaster contexts.',
    eligibility: 'Response teams, institutions and interested professionals.',
    duration: 'Workshop format',
    fees: 'On request',
    curriculum: ['Mission types', 'Airspace during emergencies', 'Payload considerations', 'Coordination protocols'],
    outcomes: ['Plan disaster-support drone missions', 'Communicate aerial intelligence clearly'],
    certification: 'Course completion certificate',
  },
  {
    id: 'gis',
    slug: 'gis-drone-data-processing',
    title: 'GIS & Drone Data Processing',
    summary: 'From imagery capture to maps, orthomosaics and analytics.',
    overview: 'End-to-end processing of drone survey data for GIS deliverables used in planning and engineering.',
    eligibility: 'Survey, GIS and civil engineering learners.',
    duration: 'Multi-day programme',
    fees: 'On request',
    curriculum: [
      'Survey flight planning',
      'Photogrammetry basics',
      'Orthomosaic and DSM/DTM concepts',
      'GIS export and reporting',
    ],
    outcomes: ['Process sample survey datasets', 'Produce client-ready map outputs'],
    certification: 'Course completion certificate',
    featured: true,
  },
  {
    id: 'stem-workshops',
    slug: 'school-stem-drone-workshops',
    title: 'School-Level Drone & STEM Workshops',
    summary: 'Age-appropriate drone STEM experiences for schools.',
    overview: 'Interactive workshops introducing aerodynamics, safety and hands-on flying for school students.',
    eligibility: 'Schools and school groups (age bands as per programme design).',
    duration: 'Half-day to multi-day',
    fees: 'On request',
    curriculum: ['STEM fundamentals', 'Safety briefings', 'Simulator / flying practice', 'Team challenges'],
    outcomes: ['Spark STEM interest', 'Safe first exposure to drone tech'],
    certification: 'Participation certificate for students (where applicable)',
    featured: true,
  },
  {
    id: 'flying-assembly',
    slug: 'hands-on-flying-assembly',
    title: 'Hands-on Drone Flying and Assembly Workshops',
    summary: 'Practical flying and build sessions for enthusiasts.',
    overview: 'Compact workshops focused on assembly practice and supervised flight time.',
    eligibility: 'Enthusiasts, students and corporate experiential groups.',
    duration: 'Half-day / full-day',
    fees: 'On request',
    curriculum: ['Safety & controls', 'Assembly lab', 'Supervised flying', 'Q&A'],
    outcomes: ['Confident basic piloting', 'Familiarity with drone hardware'],
    certification: 'Participation certificate',
  },
]

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug)
}
