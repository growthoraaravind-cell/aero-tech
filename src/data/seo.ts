import { CONTACT, ADDRESS_ONE_LINE } from './contact';

export const SITE_URL = CONTACT.website;
export const SITE_NAME = 'Aero Platina Technologies Private Limited';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const KEYWORDS = [
  'aerospace precision machining Bangalore',
  'aerospace component manufacturers in Bengaluru',
  'AS9100D certified manufacturer India',
  'defence precision components India',
  'CNC machining services Bangalore',
  '5 axis CNC machining India',
  'jigs and fixtures manufacturers Bangalore',
  'aerospace tooling manufacturer',
  'GSE and GHE equipment manufacturer India',
  'aerospace sub-assembly manufacturer',
  'Hi-Tech Defence and Aerospace Park Devanahalli',
  'HAL vendor Bangalore',
  'MSME aerospace supplier India',
  'CMM inspection services',
  'aero structures manufacturing India',
  'Aero Platina Technologies Private Limited',
  'APT Bangalore',
];

/** Titles under 60 characters, descriptions under 160. */
export const PAGE_SEO = {
  home: {
    title: 'Aero Platina Technologies Private Limited | Aerospace Machining Bangalore',
    description:
      'AS9100D certified aerospace and defence precision machining, jigs, fixtures and GSE manufacturer at Devanahalli, Bengaluru.',
    path: '/',
  },
  about: {
    title: 'About APT | AS9100D Aerospace Manufacturer Bengaluru',
    description:
      'Meet Aero Platina Technologies Private Limited: mission, vision, core values and leadership of an AS9100D certified MSME aerospace supplier in Bengaluru.',
    path: '/about',
  },
  capabilities: {
    title: 'Capabilities | CNC Machining, Jigs, GHE and GSE',
    description:
      'Precision machining, tooling, jigs and fixtures, GHE and GSE, SolidCAM programming and special processes for aerospace in Bengaluru.',
    path: '/capabilities',
  },
  infrastructure: {
    title: 'Infrastructure and 5-Axis CNC Machines | APT',
    description:
      'Explore APT’s 13,450 sq ft hangar, Haas 5-axis CNC machines, Carl Zeiss CMM and an interactive 360° machine gallery.',
    path: '/infrastructure',
  },
  quality: {
    title: 'AS9100D Quality and Certifications | APT Bengaluru',
    description:
      'AS9100D certificate, quality policy and training at Aero Platina Technologies Private Limited, a certified aerospace component manufacturer.',
    path: '/quality',
  },
  gallery: {
    title: 'Gallery and Customers | Aerospace Components, GSE',
    description:
      'Components, tooling, GHE and GSE photos, plus major customers including HAL and ISRO.',
    path: '/gallery',
  },
  contact: {
    title: 'Contact APT | Aerospace Machining Devanahalli',
    description:
      'Request a quote from Aero Platina Technologies Private Limited at the Hi-Tech Defence and Aerospace Park, Devanahalli, Bengaluru.',
    path: '/contact',
  },
  privacy: {
    title: 'Privacy Policy | Aero Platina Technologies Private Limited',
    description: 'How Aero Platina Technologies Private Limited handles enquiry information submitted through this website.',
    path: '/privacy',
  },
  terms: {
    title: 'Terms of Use | Aero Platina Technologies Private Limited',
    description: 'Terms of use for the Aero Platina Technologies Private Limited website.',
    path: '/terms',
  },
  notFound: {
    title: 'Page not found | Aero Platina Technologies Private Limited',
    description: 'The page you are looking for could not be found.',
    path: '/404',
  },
} as const;

export const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'Manufacturer', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: CONTACT.companyName,
  alternateName: 'APT',
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/logo.png`,
  image: DEFAULT_OG_IMAGE,
  foundingDate: '2018',
  telephone: CONTACT.phoneTel,
  email: CONTACT.email,
  description:
    'AS9100D certified MSME manufacturing precision machined components, assemblies, tooling, jigs, fixtures and ground support equipment for aerospace and defence.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.address.street,
    addressLocality: CONTACT.address.locality,
    addressRegion: CONTACT.address.region,
    postalCode: CONTACT.address.postalCode,
    addressCountry: 'IN',
  },
  ...(CONTACT.geo
    ? { geo: { '@type': 'GeoCoordinates', latitude: CONTACT.geo.lat, longitude: CONTACT.geo.lng } }
    : {}),
  ...(CONTACT.sameAs.length ? { sameAs: CONTACT.sameAs } : {}),
  areaServed: 'IN',
  knowsAbout: KEYWORDS,
};

export const WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
};

export const ADDRESS_TEXT = ADDRESS_ONE_LINE;
