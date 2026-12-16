export const SITE_CONFIG = {
  brandName: 'THE SPRINKLER INDIA',
  displayName: 'The Sprinkler India',
  domain: 'sprinklerindia.com',
  url: 'https://sprinklerindia.com',
  tagline: 'Smart Irrigation. Better Farming.',
  description:
    'The Sprinkler India — modern agricultural drip irrigation, sprinkler systems, irrigation pipes, filters, and custom farm irrigation solutions in Maharashtra, India.',
  phoneDisplay: '+91 98671 36886',
  phoneRaw: '+919867136886',
  whatsappNumber: '919867136886',
  email: 'sprinklerindia@gmail.com',
  locationShort: 'Maharashtra, India',
  address:
    'Samarth Krupa Chawl, Room No. 06, Near DHP Imperial, Dombivli (East), Maharashtra 421201, India',
  businessHours: 'Monday – Saturday, 9:00 AM – 6:30 PM IST',
  serviceDistricts: [
    'Pune',
    'Nashik',
    'Ahmednagar',
    'Satara',
    'Sangli',
    'Kolhapur',
    'Solapur',
    'Jalgaon',
    'Chhatrapati Sambhajinagar',
    'Nagpur',
    'Latur',
    'Baramati & Indapur',
  ],
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact Us' },
] as const;
