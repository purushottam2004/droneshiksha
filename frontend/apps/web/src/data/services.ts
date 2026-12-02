export type Service = {
  id: string
  slug: string
  title: string
  summary: string
  overview: string
  industries: string[]
  scope: string[]
  deliverables: string[]
  benefits: string[]
}

export const services: Service[] = [
  {
    id: 'survey',
    slug: 'drone-survey',
    title: 'Survey',
    summary:
      'Aerial surveys for mining, infrastructure, railway, roads and agricultural projects.',
    overview:
      'Project-ready survey missions covering mining and quarry sites, infrastructure corridors, railway and road programmes, and agricultural survey needs — from flight planning through capture.',
    industries: ['Mining', 'Infrastructure', 'Railway', 'Roads & Highways', 'Agriculture'],
    scope: [
      'Mining & quarry surveys',
      'Infrastructure surveys',
      'Railway corridor surveys',
      'Road & highway surveys',
      'Agricultural survey missions',
      'Flight planning, capture and QA',
    ],
    deliverables: ['Survey imagery sets', 'Maps / orthos as scoped', 'Survey reports'],
    benefits: ['Faster corridor and site coverage', 'Consistent documentation', 'Decision-ready field outputs'],
  },
  {
    id: 'data-processing',
    slug: 'data-processing-deliverables-reports',
    title: 'Data Processing, Deliverables & Reports',
    summary: 'Turn raw drone captures into maps, GIS packages and stakeholder-ready reports.',
    overview:
      'Processing pipelines that convert survey and inspection captures into GIS layers, orthomosaics, annotated outputs and formal deliverable reports.',
    industries: ['Infrastructure', 'Mining', 'Urban planning', 'Utilities', 'Agriculture'],
    scope: ['Dataset intake', 'Photogrammetry / GIS processing', 'QA', 'Report packaging'],
    deliverables: ['GIS packages', 'Orthomosaics / elevation products as scoped', 'Annotated maps', 'Formal reports'],
    benefits: ['Reusable spatial assets', 'Clear stakeholder communication', 'Audit-ready documentation'],
  },
  {
    id: 'agri-spraying',
    slug: 'agricultural-spraying',
    title: 'Agricultural Spraying',
    summary: 'Field spraying services for growers and agri-businesses.',
    overview:
      'Operational agricultural spraying missions with field assessment, mission execution and service reporting for farms and cooperatives.',
    industries: ['Agriculture', 'Agri-business', 'Cooperatives'],
    scope: ['Field assessment', 'Spray mission planning', 'Mission execution', 'Service reporting'],
    deliverables: ['Service logs', 'Field summaries'],
    benefits: ['Targeted field operations', 'Reduced manual spray effort', 'Repeatable mission records'],
  },
  {
    id: 'inspection',
    slug: 'tower-line-solar-inspection',
    title: 'Inspection',
    summary: 'Tower-line and solar panel inspection programmes for O&M teams.',
    overview:
      'Aerial inspection of power / tower lines and solar plants — visual and thermal-capable workflows where scoped — with findings packaged for maintenance teams.',
    industries: ['Energy & utilities', 'Renewables', 'Infrastructure'],
    scope: [
      'Tower / power-line inspection',
      'Solar panel / plant inspection',
      'Capture planning',
      'Defect documentation',
    ],
    deliverables: ['Inspection imagery', 'Issue / findings logs', 'Inspection reports'],
    benefits: ['Safer access to elevated assets', 'Faster plant and corridor coverage', 'Traceable maintenance records'],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
