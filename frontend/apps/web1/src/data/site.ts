export const site = {
  name: 'DroneShiksha Technologies',
  tagline: '360° Drone & Intelligent Aerial Solutions',
  heroHeadline: 'Empowering the Future with 360° Drone Solutions',
  heroSupport:
    'From drone education, advanced manufacturing and AI-powered customised solutions to aerial services, institutional excellence and competitive drone sports.',
  coverage: 'Pan-India · Headquartered in Pune, Maharashtra',
  contact: {
    phoneLabel: 'To be provided',
    phone: '',
    whatsappLabel: 'To be provided',
    /** Replace with live WhatsApp Business number (digits only, country code) when available */
    whatsapp: '919999999999',
    emailLabel: 'To be provided',
    email: 'enquiries@droneshiksha.example',
    headOffice: 'Pune, Maharashtra (proposed)',
    registeredOffice: 'To be provided',
    trainingCentre: 'To be provided',
    hours: 'To be confirmed',
    social: {
      linkedin: '#',
      instagram: '#',
      facebook: '#',
      youtube: '#',
    },
  },
} as const

export const enquiryCategories = [
  'Drone Training & Education',
  'Drone Manufacturing & AI Solutions',
  'Drone Services & Data Analytics',
  'Institutional Solutions & CoE',
  'Drone Sports & Experiential Learning',
  'Drone Soccer Product Purchase',
  'Drone Soccer Arena Setup',
  'Bulk Product Orders',
  'Business Partnership',
  'Other',
] as const

export type EnquiryCategory = (typeof enquiryCategories)[number]
