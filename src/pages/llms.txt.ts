// /llms.txt: a plain-language guide to this site for AI assistants (format: https://llmstxt.org).
// Business details, cities and answers come from the site's own data, so they stay in step with the pages.
// Only state facts that are also on the site's pages.
import type { APIRoute } from 'astro';
import { business, cities, SITE_URL } from '../data/site';
import { aboutFaqs, emergencyFaqs, realtorFaqs, servicesFaqs } from '../data/faqs';
import { locations } from '../data/locations';

const url = (path: string) => `${SITE_URL}${path}`;
const text = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const link = (name: string, path: string, note?: string) => `- [${name}](${url(path)})${note ? `: ${note}` : ''}`;

/** Looks a question up in the site's FAQ data, so answers here always match the visible page. */
const allFaqs = [...aboutFaqs, ...servicesFaqs, ...realtorFaqs, ...emergencyFaqs, ...Object.values(locations).flatMap((l) => l.faqs)];
const faq = (question: string) => {
  const item = allFaqs.find((f) => f.q === question);
  if (!item) throw new Error(`llms.txt: FAQ not found: ${question}`);
  return ['', `### ${item.q}`, '', text(item.a)];
};

export const GET: APIRoute = () => {
  const lines = [
    `# ${business.name}`,
    '',
    `> ${business.description}`,
    '',
    '## Key facts',
    '',
    `- Based in: ${business.address.addressLocality}, Iowa (service-area business; work is done at the customer's home)`,
    `- Phone (call or text): ${business.telephoneDisplay}`,
    `- Email: ${business.email}`,
    '- Hours: 24-hour emergency service, 7 days a week',
    `- In business since: ${business.foundingDate}`,
    '- Licensed in: Iowa and Illinois',
    '- Customers: homeowners, home buyers and sellers, realtors and home builders',
    `- Service area: the Quad Cities, including ${cities.map((c) => `${c.name}, ${c.state}`).join('; ')}; also Blue Grass and Walcott, IA`,
    '',
    '## Services',
    '',
    link('Residential electrical services', '/our-services/', 'the full list of services'),
    link('24-hour emergency electrician', '/24-hour-electrician-davenport-ia/', 'power loss, sparking outlets, burning smells, tripping breakers and storm damage'),
    link('Realtor services', '/realtor-services/', 'electrical repairs for home sales, with fast turnaround to meet closing deadlines'),
    '',
    'Work includes:',
    '',
    '- Panels and service: 100 and 200 amp service upgrades, Federal Pacific panel replacement, dedicated circuits, rewiring of older homes',
    '- EV charging and backup power: electric vehicle charger outlets, home standby generators and transfer switches',
    '- Lighting: recessed, LED, landscape and security lighting, motion sensors, wireless lighting controls and smart switches',
    '- Safety: GFCI and AFCI protection, tamper-resistant outlets, smoke detection devices',
    '- Repairs and remodels: troubleshooting, outlets and switches, ceiling fans, and wiring for kitchens, bathrooms and additions',
    '- Special installations: swimming pools, soffit outlets for seasonal lighting, fire damage repair',
    '',
    '## Service areas',
    '',
    link('All service areas', '/service-areas/'),
    ...cities.map((c) => link(`Electrician in ${c.name}, ${c.stateName}`, `/${c.slug}/`, c.county)),
    '',
    '## Common questions',
    ...faq('Do you offer 24 hour electrician service in Davenport, IA?'),
    ...faq('What counts as an electrical emergency at home?'),
    ...faq('What should I do if I smell burning or see sparks from an outlet?'),
    ...faq('Can you replace outdated electrical panels like Federal Pacific panels?'),
    ...faq('Do you offer 100 amp and 200 amp electrical service upgrades?'),
    ...faq('Can you install an EV charger outlet at my Bettendorf home?'),
    ...faq('Do you install home standby generators?'),
    ...faq('Do you work directly with real estate agents?'),
    '',
    '## Company',
    '',
    link('About Current Electric', '/about-us/'),
    link('Contact and service requests', '/contact-us/'),
    '',
    '## Optional',
    '',
    link('Privacy policy', '/privacy-policy/'),
    link('Sitemap', '/sitemap-index.xml'),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
