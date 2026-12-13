export const COMPANY_INFO = {
  name: 'DN TECH SOLUTION',
  brandMeaning: 'DAY & NIGHT',
  brandStatement: 'Innovating Ideas. Building Technology. Enabling Growth.',
  website: 'https://dntechsolution.com/',
  ownerEmail: 'dharmarouthu@dntechsolution.com',
  tagline: 'IDEAS | TECHNOLOGY | GROWTH',
  founder: 'Dharma Routhu',
  designation: 'Founder & CEO | Java Full-Stack Developer',
  inquiryEmail: 'info@dntechsolution.com',
  supportEmail: 'support@dntechsolution.com',
}

export const businessContacts = [
  { label: 'General Enquiries', email: COMPANY_INFO.inquiryEmail },
  { label: 'Owner', email: COMPANY_INFO.ownerEmail },
  { label: 'Customer Support', email: COMPANY_INFO.supportEmail },
]

export const buildVCardString = () => [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Routhu;Dharma;;;',
  `FN:${COMPANY_INFO.founder}`,
  `ORG:${COMPANY_INFO.name}`,
  `TITLE:${COMPANY_INFO.designation}`,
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

