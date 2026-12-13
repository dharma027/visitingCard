export const COMPANY_INFO = {
  name: 'DN TECH SOLUTION',
  brandMeaning: 'DAY & NIGHT',
  brandStatement: 'Innovating Ideas. Building Technology. Enabling Growth.',
  website: 'https://dntechsolution.com/',
  tagline: 'IDEAS | TECHNOLOGY | GROWTH',
  inquiryEmail: 'info@dntechsolution.com',
  supportEmail: 'support@dntechsolution.com',
}

export const businessContacts = [
  { label: 'General Enquiries', email: COMPANY_INFO.inquiryEmail },
  { label: 'Customer Support', email: COMPANY_INFO.supportEmail },
]

export const buildVCardString = () => [
  'BEGIN:VCARD',
  'VERSION:3.0',
  `N:${COMPANY_INFO.name};;;;`,
  `FN:${COMPANY_INFO.name}`,
  `ORG:${COMPANY_INFO.name}`,
  `URL:${COMPANY_INFO.website}`,
  `EMAIL;TYPE=INTERNET,WORK:${COMPANY_INFO.inquiryEmail}`,
  'END:VCARD',
  '',
].join('\r\n')

export const QR_PROJECTS = [
  {
    name: 'Synergy',
    description: 'QR based verification and tracking solutions for Synergy operations.',
    tags: ['QR Generation', 'Verification', 'Tracking']
  },
  {
    name: 'Corteva',
    description: 'QR integration for agricultural product authentication and farmer engagement.',
    tags: ['QR Scanning', 'Product Authentication', 'Farmers']
  },
  {
    name: 'Agri Sciences',
    description: 'QR enabled data collection and reporting for Agri Sciences research.',
    tags: ['Data Collection', 'Research', 'QR']
  },
  {
    name: 'Shakthi Seeds',
    description: 'QR codes for seed packaging to provide traceability and planting guides.',
    tags: ['Traceability', 'Packaging', 'Guides']
  },
  {
    name: 'Pioneer Farmer Connect',
    description: 'QR platform connecting pioneer farmers with resources and data.',
    tags: ['QR Collaboration', 'Farmer Community', 'Data Exchange']
  }
];

