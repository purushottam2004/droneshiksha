export type InstitutionalSolution = {
  id: string
  slug: string
  title: string
  summary: string
  overview: string
  targets: string[]
  infrastructure: string[]
  offerings: string[]
  benefits: string[]
}

export const institutionalSolutions: InstitutionalSolution[] = [
  {
    id: 'coe',
    slug: 'drone-centre-of-excellence',
    title: 'Drone Centre of Excellence (CoE)',
    summary: 'Flagship campus capability for training, R&D and industry linkage.',
    overview:
      'A Centre of Excellence that combines lab infrastructure, curriculum, faculty enablement and industry-oriented programmes.',
    targets: ['Universities', 'Engineering colleges', 'Large school groups', 'Government skill bodies'],
    infrastructure: ['Flight / simulator zones', 'Assembly & electronics labs', 'Classroom AV', 'Safety systems'],
    offerings: ['Curriculum design', 'Faculty development', 'Student cohorts', 'Industry workshops'],
    benefits: ['Institutional differentiation', 'Employability pathways', 'Research collaboration hooks'],
  },
  {
    id: 'tech-lab',
    slug: 'drone-technology-lab-setup',
    title: 'Drone Technology Lab Setup',
    summary: 'Turnkey drone technology laboratories for campuses.',
    overview: 'Design and deployment of drone technology labs with equipment, layout and operating guidelines.',
    targets: ['Colleges', 'Universities', 'Training institutes'],
    infrastructure: ['Workbenches', 'Tooling', 'Training drones', 'Storage & charging'],
    offerings: ['Lab blueprint', 'Equipment supply', 'Commissioning', 'Starter curriculum'],
    benefits: ['Ready-to-teach facility', 'Safer lab operations'],
  },
  {
    id: 'stem-lab',
    slug: 'school-stem-drone-labs',
    title: 'School-Level Drone & STEM Labs',
    summary: 'Age-appropriate STEM drone labs for schools.',
    overview: 'School STEM labs introducing drones through safe, structured experiential learning.',
    targets: ['Schools', 'School management groups'],
    infrastructure: ['Student kits', 'Safety nets / indoor flying area', 'Teaching aids'],
    offerings: ['Workshops', 'Teacher orientation', 'Event days'],
    benefits: ['STEM engagement', 'Future-skills branding'],
  },
  {
    id: 'uni-lab',
    slug: 'college-university-drone-labs',
    title: 'College & University Drone Labs',
    summary: 'Higher-education labs aligned to engineering and applied programmes.',
    overview: 'University and college labs supporting credit courses, projects and research.',
    targets: ['Colleges', 'Universities'],
    infrastructure: ['Advanced trainers', 'Sensors', 'Computing for processing', 'Simulators'],
    offerings: ['Course mapping', 'Project mentorship frameworks', 'Faculty FDPs'],
    benefits: ['Academic depth', 'Industry-ready graduates'],
  },
  {
    id: 'academic',
    slug: 'academic-collaborations',
    title: 'Academic Collaborations',
    summary: 'Partnership models for teaching, research and skilling.',
    overview: 'Flexible collaboration frameworks between DroneShiksha and academic institutions.',
    targets: ['Academic institutions', 'Research centres'],
    infrastructure: ['As required by MoU scope'],
    offerings: ['Joint programmes', 'Guest lectures', 'Shared projects'],
    benefits: ['Shared expertise', 'Faster programme launch'],
  },
  {
    id: 'curriculum',
    slug: 'curriculum-based-drone-education',
    title: 'Curriculum-Based Drone Education',
    summary: 'Structured syllabi for credit and certificate pathways.',
    overview: 'Curriculum packages that institutions can adopt within existing academic calendars.',
    targets: ['Schools', 'Colleges', 'Universities'],
    infrastructure: ['Depends on delivery mode'],
    offerings: ['Syllabus', 'Lab exercises', 'Assessment outlines'],
    benefits: ['Consistent learning outcomes', 'Easier accreditation storytelling'],
  },
  {
    id: 'fdp',
    slug: 'faculty-development-programmes',
    title: 'Faculty Development Programmes',
    summary: 'Enable teaching staff to deliver drone programmes confidently.',
    overview: 'FDPs covering pedagogy, safety, lab management and subject depth.',
    targets: ['Faculty', 'Trainers'],
    infrastructure: ['Training venue / lab access'],
    offerings: ['Multi-day FDP', 'Refresher modules'],
    benefits: ['Teaching capacity', 'Programme sustainability'],
  },
  {
    id: 'student-skill',
    slug: 'student-skill-development',
    title: 'Student Skill Development Programmes',
    summary: 'Cohort-based skilling for employability and entrepreneurship.',
    overview: 'Skill programmes that move students from fundamentals to applied project work.',
    targets: ['Students', 'Placement cells'],
    infrastructure: ['Lab + flying area'],
    offerings: ['Certificate cohorts', 'Project showcases'],
    benefits: ['Portfolio projects', 'Industry exposure'],
  },
  {
    id: 'rnd',
    slug: 'research-development-collaborations',
    title: 'Research & Development Collaborations',
    summary: 'Joint R&D on platforms, payloads and applications.',
    overview: 'Collaborative research engagements spanning platforms, AI payloads and domain applications.',
    targets: ['Universities', 'Research labs', 'Industry R&D'],
    infrastructure: ['As defined per project'],
    offerings: ['Joint proposals', 'Prototype support'],
    benefits: ['Innovation pipeline', 'Shared IP frameworks as agreed'],
  },
  {
    id: 'simulator',
    slug: 'drone-simulator-lab-setup',
    title: 'Drone Simulator Lab Setup',
    summary: 'Simulator-first training capacity with lower operational risk.',
    overview: 'Simulator labs that accelerate pilot training before live flying.',
    targets: ['Training institutes', 'Colleges', 'CoEs'],
    infrastructure: ['Simulator stations', 'Curriculum packs', 'Classroom layout'],
    offerings: ['Hardware + software setup', 'Instructor enablement'],
    benefits: ['Higher training throughput', 'Safer learning curve'],
  },
  {
    id: 'workshops',
    slug: 'industry-oriented-workshops',
    title: 'Industry-Oriented Workshops',
    summary: 'Short, applied workshops tied to real industry workflows.',
    overview: 'Workshops bridging classroom concepts with industry mission types.',
    targets: ['Institutions', 'Corporate L&D'],
    infrastructure: ['Event-ready flying / demo space'],
    offerings: ['Half-day to multi-day workshops'],
    benefits: ['Practical exposure', 'Recruitment signalling'],
  },
  {
    id: 'csr',
    slug: 'csr-skill-development',
    title: 'CSR-Based Skill Development Programmes',
    summary: 'CSR-aligned drone skilling for communities and campuses.',
    overview: 'CSR programme design and delivery focused on drone skills and STEM access.',
    targets: ['Corporate CSR', 'Foundations', 'Institutions'],
    infrastructure: ['Mobile or host-campus labs'],
    offerings: ['Programme design', 'Delivery', 'Impact reporting support'],
    benefits: ['Measurable skilling outcomes', 'Brand-aligned CSR'],
  },
]

export function getInstitutional(slug: string) {
  return institutionalSolutions.find((s) => s.slug === slug)
}
