/**
 * SINGLE SOURCE OF TRUTH for all contact details.
 * Edit here and the top bar, footer, floating widgets, chatbot, SEO and Contact page all update.
 *
 * ACTION REQUIRED BEFORE LAUNCH
 *  - phone: the number supplied has only 9 digits (+91 9164654446). Indian mobile numbers have 10.
 *    Verify and correct `phoneDisplay`, `phoneTel` and `whatsappNumber` below.
 *  - email: reddykrm@aeroplatina.com is a PLACEHOLDER. Confirm the real inbox.
 *  - hours: placeholder working hours. Confirm.
 *  - geo: add latitude/longitude (optional) to enrich the LocalBusiness structured data.
 */
export const CONTACT = {
  phoneDisplay: '+91 9164654446',
  phoneTel: '+91636088978',
  /** digits only, country code first, for wa.me links */
  whatsappNumber: '91636088978',
  whatsappMessage:
    'Hello Aero Platina Technologies Private Limited, I would like to discuss a manufacturing requirement.',
  email: 'reddykrm@aeroplatina.com',
  website: 'https://www.aeroplatinatechnologies.com',
  companyName: 'Aero Platina Technologies Private Limited',
  shortName: 'Aero Platina Technologies Private Limited',
  address: {
    street: 'Plot No 131 & 132, Hi-Tech Defence & Aerospace Park, Jala Hobli',
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '562129',
    country: 'India',
  },
  hours: 'Mon – Sat, 9:00 AM – 6:00 PM IST (placeholder, please confirm)',
  /** set to e.g. { lat: 13.2, lng: 77.7 } once verified. Left empty on purpose: not supplied by the owner. */
  geo: null as { lat: number; lng: number } | null,
  /** keyless Google Maps embed driven by the address */
  mapEmbedUrl:
    'https://www.google.com/maps?q=Hi-Tech+Defence+and+Aerospace+Park+Devanahalli+Bengaluru+562129&output=embed',
  mapLinkUrl:
    'https://www.google.com/maps/search/?api=1&query=Hi-Tech+Defence+and+Aerospace+Park+Devanahalli+Bengaluru+562129',
  /** add profile URLs here to include them in structured data (sameAs) */
  sameAs: [] as string[],
} as const;

export const ADDRESS_ONE_LINE = `${CONTACT.address.street}, ${CONTACT.address.locality} ${CONTACT.address.postalCode}, ${CONTACT.address.region}, ${CONTACT.address.country}`;

export const whatsappLink = (message: string = CONTACT.whatsappMessage): string =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
