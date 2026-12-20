// Location page content, one entry per city in `cities` (src/data/site.ts), keyed by slug.
// Each page is written for that city (housing, travel from Davenport, typical jobs, local FAQ) so it is
// useful on its own and not a copy of the others. No per-city addresses or phone numbers: the business
// is a service-area business based in Davenport.
import type { ImageMetadata } from 'astro';
import type { Faq } from '../lib/schema';
import ballfield from '../assets/images/about/davenport-iowa-ballfield-city.webp';
import van from '../assets/images/about/current-electric-company-van.webp';
import vanWide from '../assets/images/emergency/current-electric-van_crp_rsz.webp';
import panelAfter from '../assets/images/about/electrical-panel-after.webp';
import meter from '../assets/images/gallery/electric-meter-upgrade.webp';
import outsideMeter from '../assets/images/gallery/ouside-meter-connection.webp';
import mainPower from '../assets/images/gallery/main-power-connection-to-electrical-meter.webp';
import fanPanel from '../assets/images/gallery/fan-control-panel.webp';
import cable from '../assets/images/gallery/burried-electrical-cable.webp';

export type Location = {
  title: string;
  description: string;
  h1: string;
  intro: string[];
  localHeading: string;
  local: string[];
  jobsHeading: string;
  jobs: string[];
  image: ImageMetadata;
  imageAlt: string;
  faqs: Faq[];
};

export const locations: Record<string, Location> = {
  'electrician-davenport-ia': {
    title: 'Electrician in Davenport, IA | Current Electric',
    description:
      'Davenport-based residential electrician since 1994. Panel and service upgrades, repairs, lighting, generators and 24/7 emergency service. Call 563-579-3360.',
    h1: 'Residential Electrician in Davenport, IA',
    intro: [
      'Davenport is home base for Current Electric. We have been wiring, repairing and upgrading Davenport homes since 1994, so when you call, you get a local, licensed electrician who already knows the neighborhoods, the housing stock and the way older Davenport homes were built.',
      'From a single dead outlet to a full service upgrade, we handle residential electrical work across the city, and we answer emergency calls 24 hours a day.',
    ],
    localHeading: 'Electrical Work for Davenport’s Older and Newer Homes',
    local: [
      'Davenport has a wide mix of homes: historic houses near downtown, the Village of East Davenport and the river bluffs, mid-century ranches across the central city, and newer subdivisions on the north and west sides. Each brings its own electrical needs.',
      'In older homes we often replace outdated panels (including Federal Pacific), upgrade 60 or 100 amp services to 200 amps, replace two-prong outlets with grounded or GFCI protection and add circuits for kitchens and laundry rooms that were never wired for today’s appliances. In newer homes the calls are more about EV charger outlets, lighting upgrades, standby generators and finishing basements.',
      'Because we are based in Davenport, emergency calls inside the city usually get the fastest response we can give.',
    ],
    jobsHeading: 'Common Jobs We Do in Davenport',
    jobs: [
      '100 and 200 amp service and meter upgrades',
      'Federal Pacific and other outdated panel replacements',
      'Troubleshooting breakers that keep tripping and flickering lights',
      'GFCI/AFCI protection for kitchens, baths and bedrooms',
      'EV charger outlets and dedicated appliance circuits',
      'Repairs after a home inspection, for buyers, sellers and realtors',
    ],
    image: ballfield,
    imageAlt: 'Davenport, Iowa riverfront ballfield and skyline',
    faqs: [
      { q: 'Is Current Electric based in Davenport?', a: 'Yes. Current Electric is a locally owned electrical contractor based in Davenport, Iowa, and has served Davenport homeowners since 1994. Being local means shorter travel times, quicker scheduling and a team that knows the city’s older and newer homes.' },
      { q: 'Do you offer 24 hour emergency electrical service in Davenport?', a: 'Yes. Call 563-579-3360 any time, day or night, for urgent problems such as a burning smell, sparking outlets, partial power loss or a breaker that will not reset. See our <a href="/24-hour-electrician-davenport-ia/">24 hour electrician page</a> for what counts as an emergency.' },
      { q: 'My Davenport home still has a Federal Pacific panel. Should I replace it?', a: 'Federal Pacific panels are widely considered a safety concern because their breakers may not trip when they should. We recommend replacing them, often together with a service upgrade, so the home can safely handle modern loads. We can look at your panel and give you a clear recommendation.' },
      { q: 'Can you help with electrical repairs before closing on a Davenport home?', a: 'Yes. We regularly complete electrical repairs listed in home inspection reports for buyers, sellers and realtors, and we work to meet closing deadlines. Learn more on our <a href="/realtor-services/">realtor services page</a>.' },
    ],
  },

  'electrician-bettendorf-ia': {
    title: 'Electrician in Bettendorf, IA | Current Electric',
    description:
      'Residential electrician serving Bettendorf, IA: panel upgrades, EV charger outlets, lighting, generators, repairs and 24/7 emergency service. Call 563-579-3360.',
    h1: 'Residential Electrician in Bettendorf, IA',
    intro: [
      'Bettendorf sits right next door to our Davenport base, so Bettendorf homeowners get the same quick scheduling and 24/7 emergency response as our hometown customers.',
      'Current Electric has served Bettendorf since 1994 with repairs, upgrades and new installations done to code, on time and on budget.',
    ],
    localHeading: 'Upgrades for Growing Bettendorf Homes',
    local: [
      'Bettendorf combines established neighborhoods near the river with many newer homes and subdivisions to the north. A lot of the work we do here is about adding capacity: dedicated circuits for kitchen remodels, finished basements, home offices, hot tubs and electric vehicle chargers.',
      'Homes built in the 1960s and 1970s often have panels that are full or near the end of their life. We can tell you whether a sub-panel, a panel replacement or a full 200 amp service upgrade makes the most sense for your plans.',
      'We also install recessed and LED lighting, landscape and security lighting, motion sensors and whole-home standby generators with transfer switches.',
    ],
    jobsHeading: 'Common Jobs We Do in Bettendorf',
    jobs: [
      'EV charger outlets and 240-volt circuits for garages',
      'Panel replacements and 200 amp service upgrades',
      'Wiring for kitchen, bath and basement remodels',
      'Recessed, LED, landscape and security lighting',
      'Home standby generators and transfer switches',
      'Hot tub and swimming pool electrical',
    ],
    image: panelAfter,
    imageAlt: 'New residential electrical panel installed by Current Electric',
    faqs: [
      { q: 'Can you install an EV charger outlet at my Bettendorf home?', a: 'Yes. We install dedicated 240-volt circuits and outlets for electric vehicle chargers. First we check that your panel and service have the capacity; if they do not, we can recommend a panel or service upgrade so the charger runs safely alongside the rest of your home.' },
      { q: 'How quickly can you get to Bettendorf?', a: 'Bettendorf is right next to our Davenport base, so scheduled work is easy to fit in and emergency calls get a fast response. For urgent problems, call 563-579-3360 any time of day or night.' },
      { q: 'Do I need a bigger electrical service for my remodel?', a: 'Often, yes. Kitchens, basements and additions add circuits, and older 100 amp services can run out of room. We review your current panel and planned loads, then tell you honestly whether you need a new panel, a sub-panel or a 200 amp upgrade.' },
      { q: 'Do you install home standby generators in Bettendorf?', a: 'Yes. We install standby generators with automatic or manual transfer switches and help you decide which circuits should stay powered during an outage, such as the furnace, sump pump, refrigerator and well or medical equipment.' },
    ],
  },

  'electrician-rock-island-il': {
    title: 'Electrician in Rock Island, IL | Current Electric',
    description:
      'Residential electrician serving Rock Island, IL. Rewiring, panel and service upgrades, repairs after home inspections and 24/7 emergency service. 563-579-3360.',
    h1: 'Residential Electrician in Rock Island, IL',
    intro: [
      'Rock Island is just across the Mississippi from Davenport, and Current Electric is licensed in Illinois as well as Iowa. That means Rock Island homeowners get a local Quad Cities electrician who can cross the river to help, including for 24 hour emergencies.',
      'Since 1994 we have handled repairs, upgrades and safety improvements in homes throughout the Quad Cities, Rock Island included.',
    ],
    localHeading: 'Safe Updates for Rock Island’s Historic Homes',
    local: [
      'Rock Island has many older homes, from the historic houses around the Broadway district and the bluffs to the early twentieth century neighborhoods across the city. Older wiring is common: ungrounded two-prong outlets, small fuse or breaker panels, overloaded circuits and old work done by previous owners.',
      'We make these homes safer without losing what makes them special. Typical projects include panel replacements, service upgrades, grounded and GFCI-protected outlets, smoke detector circuits and careful rewiring of rooms that need it.',
      'Buying or selling in Rock Island? We complete the electrical repairs called out in home inspection reports and provide documentation for the closing.',
    ],
    jobsHeading: 'Common Jobs We Do in Rock Island',
    jobs: [
      'Replacing fuse boxes and outdated or Federal Pacific panels',
      'Rewiring rooms with old or unsafe wiring',
      'Grounded, GFCI and AFCI outlet upgrades',
      'Service and meter upgrades for older homes',
      'Repairs listed in home inspection reports',
      'Emergency troubleshooting for outages and tripping breakers',
    ],
    image: mainPower,
    imageAlt: 'Main power connection to an electrical meter on a Quad Cities home',
    faqs: [
      { q: 'Are you licensed to work in Rock Island, Illinois?', a: 'Yes. Current Electric is licensed in Iowa and Illinois and serves homeowners on both sides of the river. We take care of the permits and inspections a job requires so the work is done to code.' },
      { q: 'My older Rock Island home still has a fuse box. Should I upgrade?', a: 'In most cases, yes. Fuse boxes and small panels were not designed for today’s electrical loads, and insurance companies and home buyers often flag them. Replacing them with a modern breaker panel, sized for your home, improves safety and makes future additions easier.' },
      { q: 'Can you do repairs from a home inspection report before closing?', a: 'Yes. We regularly work with buyers, sellers and realtors to complete electrical repairs from inspection reports quickly, and we can provide documentation or invoices for the closing. See our <a href="/realtor-services/">realtor services</a>.' },
      { q: 'Do you offer emergency electrical service in Rock Island?', a: 'Yes. Our emergency service is available 24/7 across the Quad Cities, including Rock Island. Call 563-579-3360 if you notice a burning smell, sparking, buzzing from the panel or a partial loss of power.' },
    ],
  },

  'electrician-moline-il': {
    title: 'Electrician in Moline, IL | Current Electric',
    description:
      'Residential electrician in Moline, IL: panel and service upgrades, lighting, EV charger outlets, generators and 24/7 emergency repairs. Call 563-579-3360.',
    h1: 'Residential Electrician in Moline, IL',
    intro: [
      'Current Electric serves Moline homeowners with dependable residential electrical work, from troubleshooting and repairs to panel upgrades, lighting and new circuits. We are licensed in Illinois and Iowa and have served the Quad Cities since 1994.',
      'Moline is a short trip across the river from our Davenport base, and our 24/7 emergency service covers the Illinois side too.',
    ],
    localHeading: 'Electrical Service for Every Moline Neighborhood',
    local: [
      'Moline’s homes range from older houses near downtown and up the bluff to post-war ranches and newer homes in the south and east parts of the city. We see a bit of everything: aging panels and wiring in the older homes, and requests for EV charger outlets, lighting upgrades and generators in the newer ones.',
      'Many Moline basements were finished long after the house was built, sometimes with circuits that were added without much planning. We can trace problem circuits, correct unsafe work and add proper dedicated circuits where they are needed.',
      'Whatever the job, we explain what we find, give you clear options and leave the work clean and up to code.',
    ],
    jobsHeading: 'Common Jobs We Do in Moline',
    jobs: [
      'Panel replacements and 100/200 amp service upgrades',
      'Correcting unsafe or overloaded basement circuits',
      'EV charger outlets and dedicated appliance circuits',
      'LED, recessed and exterior security lighting',
      'Smoke detector and GFCI/AFCI safety upgrades',
      'Standby generator installation',
    ],
    image: outsideMeter,
    imageAlt: 'Outside electric meter connection installed by Current Electric',
    faqs: [
      { q: 'Do you serve Moline, Illinois?', a: 'Yes. Current Electric is licensed in Illinois and Iowa and serves homeowners in Moline and the rest of the Quad Cities. We schedule regular work in Moline and also respond to emergency calls there 24/7.' },
      { q: 'Why do my breakers keep tripping?', a: 'A breaker that trips repeatedly is usually protecting an overloaded circuit, a short or a ground fault, and sometimes the breaker itself is failing. It is a warning, not a nuisance. We find the cause and fix it, whether that means rebalancing circuits, adding a dedicated circuit or repairing damaged wiring.' },
      { q: 'Can you add lighting to my Moline home without major drywall damage?', a: 'In most homes, yes. We plan routes through attics, basements and existing openings to install recessed lights, fixtures and switches with as little patching as possible, and we tell you up front if any wall or ceiling repairs will be needed.' },
      { q: 'How do I request service in Moline?', a: 'Call or text 563-579-3360, or use the request form on this page. Tell us your city and the type of service you need and we will get back to you to schedule.' },
    ],
  },

  'electrician-east-moline-il': {
    title: 'Electrician in East Moline, IL | Current Electric',
    description:
      'Residential electrician serving East Moline, IL. Repairs, panel and service upgrades, outlets, lighting and 24/7 emergency electrical service. 563-579-3360.',
    h1: 'Residential Electrician in East Moline, IL',
    intro: [
      'East Moline homeowners can count on Current Electric for safe, code-compliant residential electrical work. We are a locally owned Quad Cities contractor, licensed in Illinois and Iowa, and we have been serving the area since 1994.',
      'Whether you need a quick repair, an upgrade or help in an emergency, we are a phone call away at 563-579-3360.',
    ],
    localHeading: 'Practical Electrical Work for East Moline Homes',
    local: [
      'Much of East Moline’s housing is made up of established neighborhoods with homes that have been updated piece by piece over the years. That often means a mix of old and new wiring, panels that have run out of space and outlets that do not meet current safety standards.',
      'We help East Moline homeowners sort that out sensibly: fixing what is unsafe first, then planning upgrades such as a new panel, more outlets in the rooms that need them, GFCI protection near water and better lighting.',
      'Storms along the river can also bring outages and damaged service equipment. We repair storm damage and can install standby generators so your essentials stay powered.',
    ],
    jobsHeading: 'Common Jobs We Do in East Moline',
    jobs: [
      'Panel replacements and service upgrades',
      'Adding outlets and dedicated circuits',
      'GFCI protection for kitchens, bathrooms, garages and outdoors',
      'Storm-damaged service equipment repairs',
      'Standby generator and transfer switch installation',
      'Ceiling fans, fixtures and LED lighting upgrades',
    ],
    image: fanPanel,
    imageAlt: 'Fan control panel wiring by Current Electric',
    faqs: [
      { q: 'Do you work in East Moline?', a: 'Yes. East Moline is part of our regular Quad Cities service area. Current Electric is licensed in Illinois and Iowa and handles residential repairs, upgrades and installations there, plus 24/7 emergency calls.' },
      { q: 'What should I do if a storm damages the electrical service on my house?', a: 'Stay away from any downed lines and call the utility first if the line from the pole is down. Damage to the meter base, mast or service entrance on your house is the homeowner’s responsibility, and we can repair it so the utility can restore power. Call 563-579-3360 for help.' },
      { q: 'Do I need GFCI outlets in my East Moline home?', a: 'GFCI protection is required by current code in kitchens, bathrooms, garages, laundry areas, basements and outdoors because it prevents electric shock near water. Older homes often lack it. We can add GFCI outlets or breakers where they are needed.' },
      { q: 'Can you give me an estimate before starting work?', a: 'Yes. Use the form on this page or call us to request a quote. We look at the job, explain what we recommend and why, and give you a clear price before any work begins.' },
    ],
  },

  'electrician-buffalo-ia': {
    title: 'Electrician in Buffalo, IA | Current Electric',
    description:
      'Residential electrician serving Buffalo, IA along the river: repairs, service upgrades, generators, storm damage and 24/7 emergency service. 563-579-3360.',
    h1: 'Residential Electrician in Buffalo, IA',
    intro: [
      'Buffalo is a short drive west of Davenport along Highway 22, and it has been part of Current Electric’s service area for years. Buffalo homeowners get the same licensed, experienced electricians and the same 24/7 emergency service as the rest of the Quad Cities.',
      'We handle everything from small repairs to service upgrades, generators and outbuilding wiring.',
    ],
    localHeading: 'Electrical Work for River-Town Living',
    local: [
      'Life along the Mississippi brings its own electrical needs. Many Buffalo homes have garages, shops or outbuildings that need power, and storms and high water make reliable backup power and properly protected outdoor wiring important.',
      'We install underground feeders to detached garages and sheds, sub-panels for workshops, weatherproof GFCI outlets for outdoor areas and standby generators that keep sump pumps, furnaces and refrigerators running during an outage.',
      'For older homes in town, we also handle panel replacements, service upgrades and repairs found during home inspections.',
    ],
    jobsHeading: 'Common Jobs We Do in Buffalo',
    jobs: [
      'Underground wiring to garages, sheds and shops',
      'Sub-panels for workshops and outbuildings',
      'Standby generators for sump pumps and essentials',
      'Weatherproof GFCI outlets and outdoor lighting',
      'Service and meter upgrades',
      'Storm and water-damage electrical repairs',
    ],
    image: cable,
    imageAlt: 'Buried electrical cable being installed by Current Electric',
    faqs: [
      { q: 'Do you serve Buffalo, Iowa?', a: 'Yes. Buffalo is a short drive from our Davenport base along Highway 22, and we serve Buffalo homeowners for repairs, upgrades, new circuits and 24/7 emergency calls.' },
      { q: 'Can you run power to my detached garage or shed?', a: 'Yes. We size and install the feeder, usually underground, add a sub-panel if you need several circuits, and install the outlets and lighting. The work is done to code, with proper burial depth and GFCI protection where required.' },
      { q: 'What should I do if water got into my electrical system?', a: 'Do not touch the panel or any wet outlets, and keep power off to the affected area if you can do it safely. Water-damaged wiring, outlets and breakers usually need to be replaced. Call 563-579-3360 and we will make the system safe and restore power.' },
      { q: 'Is a standby generator worth it for a home near the river?', a: 'For many homes near the river, yes. A standby generator with a transfer switch keeps the sump pump, furnace, refrigerator and other essentials running during storms and outages. We help you choose the size and the circuits to back up.' },
    ],
  },

  'electrician-coal-valley-il': {
    title: 'Electrician in Coal Valley, IL | Current Electric',
    description:
      'Residential electrician serving Coal Valley, IL: panel upgrades, new circuits, lighting, EV charger outlets, generators and 24/7 emergency service.',
    h1: 'Residential Electrician in Coal Valley, IL',
    intro: [
      'Coal Valley, just southeast of Moline, is part of Current Electric’s Illinois service area. We are licensed in Illinois and Iowa and bring more than thirty years of Quad Cities experience to every job.',
      'From upgrades and remodel wiring to emergency repairs, Coal Valley homeowners can reach us at 563-579-3360, any time.',
    ],
    localHeading: 'Electrical Upgrades for Coal Valley Homes',
    local: [
      'Coal Valley is largely residential, with established homes in the village and newer houses on larger lots around it. Larger lots often mean longer runs to garages, outbuildings, landscape lighting and backyard projects like pools and hot tubs.',
      'We plan and install those circuits properly, upgrade panels and services when the existing ones are full, and add EV charger outlets for homeowners who commute across the Quad Cities.',
      'If you are building, remodeling or finishing a basement, we can design the wiring with you so outlets, lighting and dedicated circuits end up where you actually need them.',
    ],
    jobsHeading: 'Common Jobs We Do in Coal Valley',
    jobs: [
      'Wiring for remodels, additions and finished basements',
      'Pool, hot tub and outdoor living electrical',
      'Landscape and security lighting',
      'EV charger outlets',
      'Panel replacements and 200 amp service upgrades',
      'Standby generators and transfer switches',
    ],
    image: meter,
    imageAlt: 'Electric meter upgrade completed by Current Electric',
    faqs: [
      { q: 'Do you serve Coal Valley, Illinois?', a: 'Yes. Coal Valley is part of our Illinois service area along with Moline, East Moline and Rock Island. We are licensed in Illinois and Iowa and handle residential electrical work and emergency calls there.' },
      { q: 'Can you wire a new hot tub or pool?', a: 'Yes. Pools and hot tubs need dedicated circuits, the right disconnects, GFCI protection and proper bonding. We install all of it to code and check that your panel has the capacity before we start.' },
      { q: 'Can you help plan the wiring for my basement or addition?', a: 'Yes. We walk through the space with you, plan outlet, switch and lighting locations, and add the dedicated circuits you will need, so the wiring fits how you will actually use the room.' },
      { q: 'Do you handle emergency calls in Coal Valley?', a: 'Yes. Our 24/7 emergency service covers Coal Valley. Call 563-579-3360 for urgent problems like sparking, a burning smell, a hot panel or a partial loss of power.' },
    ],
  },

  'electrician-princeton-ia': {
    title: 'Electrician in Princeton, IA | Current Electric',
    description:
      'Residential electrician serving Princeton, IA on the Mississippi: repairs, service upgrades, river-home wiring, generators and 24/7 emergency service.',
    h1: 'Residential Electrician in Princeton, IA',
    intro: [
      'Princeton sits along the Mississippi north of LeClaire on U.S. 67, and Current Electric serves homeowners there with the same care we give our Davenport customers. We are licensed, insured and have been doing residential electrical work in the area since 1994.',
      'Whether it is a year-round home or a place on the river, we can keep it safe, powered and up to code.',
    ],
    localHeading: 'Reliable Power for Homes on the River',
    local: [
      'Princeton has a mix of year-round homes, older houses in town and river properties. River homes in particular need electrical work that stands up to moisture and high water: properly protected outdoor outlets, raised or relocated equipment where it makes sense, and reliable backup power.',
      'We install and upgrade services and panels, run power to docks, garages and outbuildings, add outdoor and security lighting and install standby generators so sump pumps and essentials keep running when the power goes out.',
      'For homes that have been updated over many years, we also find and correct old or unsafe wiring before it becomes a problem.',
    ],
    jobsHeading: 'Common Jobs We Do in Princeton',
    jobs: [
      'Service and panel upgrades',
      'Power to garages, outbuildings and docks',
      'Weatherproof GFCI outlets and outdoor lighting',
      'Standby generators and transfer switches',
      'Correcting old or unsafe wiring',
      'Storm and water-damage repairs',
    ],
    image: vanWide,
    imageAlt: 'Current Electric service van',
    faqs: [
      { q: 'Do you travel to Princeton, Iowa?', a: 'Yes. Princeton is a short drive up U.S. 67 from the Quad Cities, and we serve homeowners there for repairs, upgrades and installations. For urgent problems, our 24/7 emergency line is 563-579-3360.' },
      { q: 'Can you run power down to a dock or boathouse?', a: 'In many cases, yes. Power near water must be installed with the right wiring methods, GFCI protection and disconnects. We look at the site, explain what is required and install it safely.' },
      { q: 'What generator size do I need for my home?', a: 'It depends on what you want to keep running. Most homeowners choose to back up the furnace, sump pump, refrigerator, well pump and a few lights and outlets. We review those loads and recommend a generator and transfer switch that fit your home and budget.' },
      { q: 'Can you inspect wiring in an older Princeton home?', a: 'Yes. We can check your panel, wiring, outlets and grounding, point out safety concerns and code issues and give you clear recommendations, with the most urgent items first.' },
    ],
  },

  'electrician-clinton-ia': {
    title: 'Electrician in Clinton, IA | Current Electric',
    description:
      'Current Electric serves Clinton, IA with residential panel and service upgrades, rewiring, repairs after inspections, generators and emergency service.',
    h1: 'Residential Electrician in Clinton, IA',
    intro: [
      'Clinton is up the Mississippi from the Quad Cities on U.S. 67, and Current Electric serves Clinton homeowners who want an experienced, licensed residential electrician. We have been doing electrical work in eastern Iowa since 1994.',
      'Call 563-579-3360 or use the form on this page to schedule repairs, upgrades or a quote.',
    ],
    localHeading: 'Updating Clinton’s Older Homes Safely',
    local: [
      'Clinton has a large stock of older homes, many built in the late 1800s and early 1900s, including the historic neighborhoods in Clinton and Lyons. Homes that age often still have original or early wiring, small services and panels that were not designed for modern appliances.',
      'We specialize in making those homes safe and practical: replacing fuse boxes and outdated panels, upgrading services to 100 or 200 amps, rewiring rooms with old wiring and adding grounded and GFCI-protected outlets.',
      'Selling or buying a Clinton home? We complete the electrical repairs listed in inspection reports so the transaction can move forward.',
    ],
    jobsHeading: 'Common Jobs We Do in Clinton',
    jobs: [
      'Fuse box and outdated panel replacements',
      '100 and 200 amp service upgrades',
      'Rewiring rooms with old or unsafe wiring',
      'Grounded, GFCI and AFCI outlet upgrades',
      'Repairs listed in home inspection reports',
      'Standby generators and transfer switches',
    ],
    image: van,
    imageAlt: 'Current Electric company van',
    faqs: [
      { q: 'Do you serve Clinton, Iowa?', a: 'Yes. Clinton is part of our service area along the Mississippi. We schedule residential repairs, upgrades and installations there; call 563-579-3360 or send a request through the form on this page.' },
      { q: 'Does my older Clinton home need to be rewired?', a: 'Not always. Many older homes can be made safe by replacing the panel, upgrading the service and rewiring only the circuits that are damaged, overloaded or ungrounded. We inspect the system first and tell you honestly what needs to be done now and what can wait.' },
      { q: 'Can you complete repairs from a home inspection before closing?', a: 'Yes. We regularly complete post-inspection electrical repairs for buyers, sellers and realtors and can provide documentation for the closing. Learn more on our <a href="/realtor-services/">realtor services page</a>.' },
      { q: 'Do you offer emergency service in Clinton?', a: 'Our emergency line is answered 24/7 at 563-579-3360. Because Clinton is farther from our Davenport base than the Quad Cities, travel time is longer; we will tell you when we can be there and what to do to stay safe until we arrive.' },
    ],
  },
};
