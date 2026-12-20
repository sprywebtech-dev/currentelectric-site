// Central business details (NAP), used by the header, footer, schema markup and location pages.
// Keep these identical to the Google Business Profile.
export const SITE_URL = 'https://currentelectricqca.com';

// lightGallery (astro-lightgallery) licence key. lightGallery is GPLv3 or commercial: a closed-source
// client site needs a commercial key. Leave empty until one is bought (it still works, with a console warning).
export const LIGHTGALLERY_LICENSE_KEY = '';

/** Cloudflare Turnstile site key (public). Empty until go-live; set with TURNSTILE_HOSTNAMES in wrangler.jsonc. */
export const TURNSTILE_SITEKEY = '0x4AAAAAAG461M1Do1fEYKLT';


export const business = {
  name: 'Current Electric Inc.',
  shortName: 'Current Electric',
  description:
    'Current Electric is a locally owned residential electrical contractor based in Davenport, Iowa, serving the Quad Cities since 1994 with electrical repairs, upgrades, installations and 24/7 emergency service. Licensed in Iowa and Illinois.',
  url: SITE_URL,
  email: 'jmiller@currentelectricqca.com',
  telephone: '+1-563-579-3360',
  telephoneDisplay: '563-579-3360',
  telHref: 'tel:+15635793360',
  smsHref: 'sms:+15635793360',
  foundingDate: '1994',
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/icon-512.png`,
  // Service-area business: no street address is published (city/ZIP only).
  address: {
    addressLocality: 'Davenport',
    addressRegion: 'IA',
    postalCode: '52804',
    addressCountry: 'US',
  },
  geo: { latitude: 41.5236, longitude: -90.5776 },
  sameAs: [] as string[],
};

export type City = {
  slug: string; // URL of the location page (no slashes)
  name: string;
  state: 'IA' | 'IL';
  stateName: 'Iowa' | 'Illinois';
  county: string;
  wikipedia: string;
  geo: { latitude: number; longitude: number };
};

// Target service areas (location pages). Order = order shown on /service-areas/ and in the footer.
export const cities: City[] = [
  { slug: 'electrician-davenport-ia', name: 'Davenport', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Davenport,_Iowa', geo: { latitude: 41.5236, longitude: -90.5776 } },
  { slug: 'electrician-bettendorf-ia', name: 'Bettendorf', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Bettendorf,_Iowa', geo: { latitude: 41.5245, longitude: -90.5157 } },
  { slug: 'electrician-rock-island-il', name: 'Rock Island', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/Rock_Island,_Illinois', geo: { latitude: 41.5095, longitude: -90.5787 } },
  { slug: 'electrician-moline-il', name: 'Moline', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/Moline,_Illinois', geo: { latitude: 41.5067, longitude: -90.5151 } },
  { slug: 'electrician-east-moline-il', name: 'East Moline', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/East_Moline,_Illinois', geo: { latitude: 41.5009, longitude: -90.4443 } },
  { slug: 'electrician-buffalo-ia', name: 'Buffalo', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Buffalo,_Iowa', geo: { latitude: 41.4564, longitude: -90.7235 } },
  { slug: 'electrician-coal-valley-il', name: 'Coal Valley', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/Coal_Valley,_Illinois', geo: { latitude: 41.4287, longitude: -90.4610 } },
  { slug: 'electrician-princeton-ia', name: 'Princeton', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Princeton,_Iowa', geo: { latitude: 41.6739, longitude: -90.3418 } },
  { slug: 'electrician-clinton-ia', name: 'Clinton', state: 'IA', stateName: 'Iowa', county: 'Clinton County', wikipedia: 'https://en.wikipedia.org/wiki/Clinton,_Iowa', geo: { latitude: 41.8445, longitude: -90.1887 } },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Our Services', href: '/our-services/' },
  { label: 'Realtor Services', href: '/realtor-services/' },
  { label: 'Emergency Services', href: '/24-hour-electrician-davenport-ia/' },
  { label: 'Contact Us', href: '/contact-us/' },
];
