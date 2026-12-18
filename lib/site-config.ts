export const SITE_CONFIG = {
  brandName: 'The Sprinkler India',
  displayName: 'The Sprinkler India',
  domain: 'sprinklerindia.com',
  url: 'https://sprinklerindia.com',
  tagline: 'Smart Irrigation. Better Farming.',
  description:
    'The Sprinkler India — modern agricultural drip irrigation, sprinkler systems, irrigation pipes, filters, and custom farm irrigation solutions across Maharashtra and Goa, India.',
  phoneDisplay: '+91 98671 36886',
  phoneRaw: '+919867136886',
  whatsappNumber: '919867136886',
  email: 'thesprinklerindia@gmail.com',
  locationShort: 'Maharashtra & Goa, India',
  address:
    'Samarth Krupa Building, Room No. 06, Near DHP Imperial, Dombivli (East), Maharashtra 421201, India',
  businessHours: 'Monday to Friday, 10:30 AM to 06:00 PM IST',
  serviceDistricts: [
    'Ahilyanagar',
    'Sambhaji Nagar',
    'Pune',
    'Satara',
    'Sangli',
    'Kolhapur',
    'Nashik',
    'Mumbai',
    'Thane',
    'Raigad',
    'Ratnagiri',
    'Sindhudurg',
    'Goa',
  ],
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact Us' },
] as const;
