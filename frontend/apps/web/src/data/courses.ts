export type CourseGroup = 'dgca' | 'non-dgca' | 'workshops'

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
}

export const courseGroupLabels: Record<CourseGroup, string> = {
  dgca: 'DGCA Training',
  'non-dgca': 'Non-DGCA / Skill Enhancement Trainings',
  workshops: 'Drone Workshops',
}

export const courses: Course[] = [
  {
    id: 'dgca-small-medium',
    slug: 'dgca-training-small-medium-class',
    title: 'DGCA Training for Small & Medium Class',
    summary: 'Regulatory remote pilot pathway covering Small and Medium class operations in India.',
    overview:
      'Structured preparation for DGCA Remote Pilot Certification focused on Small & Medium class aircraft — air regulations, flight operations, safety and practical flying under authorised training arrangements.',
    eligibility: 'As per applicable DGCA / RPTO norms (age, medical and documentation requirements apply).',
    duration: 'As per batch schedule — typically multi-day intensive',
    fees: 'On request',
    curriculum: [
      'Aviation regulations and airspace awareness',
      'Small & Medium class systems and performance',
      'Flight planning and risk assessment',
      'Practical flying exercises',
      'Emergency procedures and safety culture',
    ],
    outcomes: [
      'Ready for RPC assessment pathway (Small & Medium class)',
      'Operational safety mindset',
      'Foundation for commercial remote pilot roles',
    ],
    certification: 'Aligned to DGCA RPC requirements via authorised partnership (details to be confirmed).',
    group: 'dgca',
    featured: true,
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
  },
  {
    id: 'survey-gis',
    slug: 'survey-gis-drone-data-processing',
    title: 'Survey, GIS & Drone Data Processing',
    summary: 'From survey capture to maps, orthomosaics, GIS layers and analytics.',
    overview:
      'End-to-end survey planning and processing of drone data for GIS deliverables used in planning and engineering.',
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
    group: 'non-dgca',
    featured: true,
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
  },
]

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug)
}
