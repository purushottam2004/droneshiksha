export const site = {
  name: 'DroneShiksha Technologies',
  tagline: '360° Drone & Intelligent Aerial Solutions',
  heroHeadline: 'Empowering the Future with 360° Drone Solutions',
  heroSupport:
    'Academic training, Centres of Excellence & drone labs, drone soccer arenas, product platforms and aerial services — under one brand across India.',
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
  'Academic Training',
  'Centre of Excellence & Drone Lab Setup',
  'Drone Soccer Arena',
  'Our Product Offerings',
  'Drone Services',
  'Drone Soccer Product Purchase',
  'Bulk Product Orders',
  'Business Partnership',
  'Other',
] as const

export type EnquiryCategory = (typeof enquiryCategories)[number]
