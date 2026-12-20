import { business, cities, SITE_URL, type City } from '../data/site';

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export type Faq = { q: string; a: string };

const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

export function cityPlace(c: City) {
  return {
    '@type': 'City',
    name: `${c.name}, ${c.state}`,
    containedInPlace: { '@type': 'AdministrativeArea', name: `${c.county}, ${c.stateName}` },
    sameAs: c.wikipedia,
  };
}

export const areaServed = () => [
  ...cities.map(cityPlace),
  { '@type': 'Place', name: 'Quad Cities, Iowa and Illinois' },
];

/** The business: an Electrician (LocalBusiness subtype) that serves an area; no street address is published. */
export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    '@id': BUSINESS_ID,
    name: business.name,
    alternateName: business.shortName,
    description: business.description,
    url: `${SITE_URL}/`,
    logo: business.logo,
    image: business.image,
    email: business.email,
    telephone: business.telephone,
    foundingDate: business.foundingDate,
    address: { '@type': 'PostalAddress', ...business.address },
    geo: { '@type': 'GeoCoordinates', ...business.geo },
    areaServed: areaServed(),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    knowsAbout: [
      'Residential electrical repair',
      'Electrical panel upgrades',
      '100 and 200 amp service upgrades',
      'Federal Pacific panel replacement',
      'Lighting installation',
      'Standby generator installation',
      'EV charger outlets',
      'GFCI and AFCI protection',
      'Emergency electrical service',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: business.telephone,
        email: business.email,
        areaServed: ['US-IA', 'US-IL'],
        availableLanguage: 'English',
      },
    ],
    ...(business.sameAs.length ? { sameAs: business.sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: business.name,
    url: `${SITE_URL}/`,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqSchema(faqs: Faq[], path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: stripTags(f.q),
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
    })),
  };
}

export function serviceSchema(opts: { name: string; serviceType: string; description: string; path: string; city?: City }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: opts.city ? cityPlace(opts.city) : areaServed(),
  };
}
