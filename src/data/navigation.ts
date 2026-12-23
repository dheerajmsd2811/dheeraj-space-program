export interface PlanetDestination {
  id: string;
  planet: string;
  designation: string;
  sectionTitle: string;
  route: string;
  chapterId: string;
  description: string;
  telemetryCode: string;
  orbitRadius: number;
  startAngle: number;
  size: number;
  color: string;
  atmosphereColor: string;
  ring?: boolean;
  isStation?: boolean;
}

export interface ExpeditionChapter {
  index: number;
  code: string;
  id: string;
  planet: string;
  title: string;
  route: string;
  seoTitle: string;
  seoDescription: string;
}

export const EXPEDITION_CHAPTERS: ExpeditionChapter[] = [
  {
    index: 0,
    code: 'CH-01',
    id: 'chapter-earth-init',
    planet: 'EARTH',
    title: 'Mission Initialization',
    route: '/',
    seoTitle: 'DHEERAJ — The Developer Space Program | Web, WordPress & Shopify Developer',
    seoDescription:
      'Dheeraj Kumar — Bangalore-based WordPress, Frontend, Shopify, and UI/UX Web Developer with 5+ years of experience and 100+ live client websites.',
  },
  {
    index: 1,
    code: 'CH-02',
    id: 'chapter-launch',
    planet: 'LAUNCH',
    title: 'First Descent Into Space',
    route: '/',
    seoTitle: 'DHEERAJ — The Developer Space Program | Orbital Launch',
    seoDescription: 'Departing Low Earth Orbit into the Developer Space Program.',
  },
  {
    index: 2,
    code: 'CH-03',
    id: 'chapter-about',
    planet: 'EARTH ORBIT',
    title: 'Astronaut Profile',
    route: '/about/',
    seoTitle: 'About Dheeraj Kumar | Astronaut Mission Profile — Developer Space Program',
    seoDescription:
      "I'm Dheeraj Kumar — a Bangalore-based Web Developer & UI/UX Designer turning complex business ideas into clear, dependable websites.",
  },
  {
    index: 3,
    code: 'CH-04',
    id: 'chapter-skills',
    planet: 'MERCURY',
    title: 'Technical Systems',
    route: '/skills/',
    seoTitle: 'Spacecraft Systems (Skills) | WordPress, Shopify, Frontend & UI/UX — Dheeraj Kumar',
    seoDescription:
      'Verified technical capabilities across Frontend Systems, WordPress & Elementor Engineering, Shopify E-Commerce, UI/UX Design, and On-Page SEO.',
  },
  {
    index: 4,
    code: 'CH-05',
    id: 'chapter-services',
    planet: 'VENUS',
    title: 'Development Capabilities',
    route: '/services/',
    seoTitle: 'Web Design & Development Services in Bangalore | Dheeraj Kumar',
    seoDescription:
      'UI/UX Design, Web Development, Shopify Development, Responsive Design, CMS Development, and Website Management.',
  },
  {
    index: 5,
    code: 'CH-06',
    id: 'chapter-projects',
    planet: 'MARS',
    title: 'Project Expeditions',
    route: '/projects/',
    seoTitle: 'Mission Archives (Projects) — 12 Shipped Websites & Shopify Stores | Dheeraj Kumar',
    seoDescription:
      'Explore 12 archived websites and Shopify storefronts delivered across India, Australia, and the UAE.',
  },
  {
    index: 6,
    code: 'CH-07',
    id: 'chapter-experience',
    planet: 'JUPITER',
    title: 'Professional Expansion',
    route: '/experience/',
    seoTitle: 'Mission History (Experience) — 5+ Years in Web & WordPress Engineering | Dheeraj Kumar',
    seoDescription: 'Career timeline across Bova Technologies (KlipIt), Shopamarketing, Buzzzcraft, and Brandshark.',
  },
  {
    index: 7,
    code: 'CH-08',
    id: 'chapter-education',
    planet: 'SATURN',
    title: 'Learning Orbit',
    route: '/education/',
    seoTitle: 'Space Academy (Education) — BSc UX Design & Development | Dheeraj Kumar',
    seoDescription: 'Academic foundation in UX Design & Development and core engineering disciplines.',
  },
  {
    index: 8,
    code: 'CH-09',
    id: 'chapter-testimonials',
    planet: 'URANUS',
    title: 'Crew Recognition',
    route: '/testimonials/',
    seoTitle: 'Mission Control Recognition (Testimonials) | Dheeraj Kumar',
    seoDescription: 'Verified client and teammate endorsements from Buzzzcraft, Shopamarketing, and ABC Tech Solutions.',
  },
  {
    index: 9,
    code: 'CH-10',
    id: 'chapter-blog',
    planet: 'NEPTUNE',
    title: 'The Deep Space Journal',
    route: '/blog/',
    seoTitle: 'The Deep Space Journal — Web Engineering & UX Publications | Dheeraj Kumar',
    seoDescription: 'Discoveries, experiments, technical insights, and ideas from the frontier of web development.',
  },
  {
    index: 10,
    code: 'CH-11',
    id: 'chapter-station',
    planet: 'DEEP SPACE STATION',
    title: 'Final Destination · Support & Contact',
    route: '/contact/',
    seoTitle: 'Deep Space Communications (Contact) — Hire Dheeraj Kumar | Bengaluru',
    seoDescription: 'Contact Dheeraj Kumar for WordPress, Shopify, UI/UX design, or custom frontend web development.',
  },
];

export const PLANET_DESTINATIONS: PlanetDestination[] = [
  {
    id: 'earth',
    planet: 'EARTH',
    designation: 'CHAPTER 01 · LAUNCHPAD',
    sectionTitle: 'Home & Launch',
    route: '/',
    chapterId: 'chapter-earth-init',
    description: 'Earth Orbit Launchpad & Mission Initialization sequence.',
    telemetryCode: 'ORB-01 · LEO',
    orbitRadius: 20,
    startAngle: -32,
    size: 26,
    color: '#3B82F6',
    atmosphereColor: '#8CCBFF',
  },
  {
    id: 'mercury',
    planet: 'MERCURY',
    designation: 'CHAPTER 04 · SYSTEMS',
    sectionTitle: 'Technical Systems',
    route: '/skills/',
    chapterId: 'chapter-skills',
    description: 'Spacecraft Systems: WordPress, Shopify, Frontend & UI/UX diagnostics.',
    telemetryCode: 'SYS-DIAG-04',
    orbitRadius: 27,
    startAngle: 35,
    size: 16,
    color: '#94A3B8',
    atmosphereColor: '#CBD5E1',
  },
  {
    id: 'venus',
    planet: 'VENUS',
    designation: 'CHAPTER 05 · CAPABILITIES',
    sectionTitle: 'Services & Approach',
    route: '/services/',
    chapterId: 'chapter-services',
    description: 'Development capabilities, process & specialized service modules.',
    telemetryCode: 'CAP-VEN-05',
    orbitRadius: 34,
    startAngle: 122,
    size: 21,
    color: '#EAB308',
    atmosphereColor: '#FDE68A',
  },
  {
    id: 'mars',
    planet: 'MARS',
    designation: 'CHAPTER 06 · EXPEDITIONS',
    sectionTitle: 'Projects Archive',
    route: '/projects/',
    chapterId: 'chapter-projects',
    description: 'Research Mission Expeditions: 12 verified websites & Shopify builds.',
    telemetryCode: 'MSN-12-LIVE',
    orbitRadius: 43,
    startAngle: 208,
    size: 23,
    color: '#FC3D21',
    atmosphereColor: '#FF8B73',
  },
  {
    id: 'jupiter',
    planet: 'JUPITER',
    designation: 'CHAPTER 07 · EXPANSION',
    sectionTitle: 'Experience',
    route: '/experience/',
    chapterId: 'chapter-experience',
    description: '5+ years across Bova Technologies, Shopamarketing, Buzzzcraft & Brandshark.',
    telemetryCode: 'LOG-2021-26',
    orbitRadius: 53,
    startAngle: -102,
    size: 32,
    color: '#D97706',
    atmosphereColor: '#FDBA74',
  },
  {
    id: 'saturn',
    planet: 'SATURN',
    designation: 'CHAPTER 08 · LEARNING',
    sectionTitle: 'Education',
    route: '/education/',
    chapterId: 'chapter-education',
    description: 'Learning Orbit: BSc UX Design & Development engineering foundation.',
    telemetryCode: 'ACAD-BSC-08',
    orbitRadius: 63,
    startAngle: 12,
    size: 28,
    color: '#E5C07B',
    atmosphereColor: '#FDE68A',
    ring: true,
  },
  {
    id: 'uranus',
    planet: 'URANUS',
    designation: 'CHAPTER 09 · RECOGNITION',
    sectionTitle: 'Testimonials',
    route: '/testimonials/',
    chapterId: 'chapter-testimonials',
    description: 'Crew Recognition from agency leaders and collaborators.',
    telemetryCode: 'ACK-03-COMMS',
    orbitRadius: 72,
    startAngle: 158,
    size: 22,
    color: '#5CE1E6',
    atmosphereColor: '#A5F3FC',
  },
  {
    id: 'neptune',
    planet: 'NEPTUNE',
    designation: 'CHAPTER 10 · JOURNAL',
    sectionTitle: 'Deep Space Journal',
    route: '/blog/',
    chapterId: 'chapter-blog',
    description: 'The Deep Space Journal: engineering, Shopify, SEO & UX publications.',
    telemetryCode: 'JRN-DSJ-10',
    orbitRadius: 80,
    startAngle: -56,
    size: 22,
    color: '#2563EB',
    atmosphereColor: '#8CCBFF',
  },
  {
    id: 'lunar-station',
    planet: 'LUNAR STATION',
    designation: 'STATION · SUPPORT',
    sectionTitle: 'Mission Support (FAQ)',
    route: '/faq/',
    chapterId: 'chapter-faq-anchor',
    description: 'Mission Support briefings on platforms, process, timelines & maintenance.',
    telemetryCode: 'LNR-FAQ-11',
    orbitRadius: 88,
    startAngle: 82,
    size: 18,
    color: '#AAB5C4',
    atmosphereColor: '#E2E8F0',
    isStation: true,
  },
  {
    id: 'deep-space-station',
    planet: 'DEEP SPACE STATION',
    designation: 'CHAPTER 11 · UPLINK',
    sectionTitle: 'Final Destination · Contact',
    route: '/contact/',
    chapterId: 'chapter-station',
    description: 'Deep Space Research Station: FAQ support & direct project transmission.',
    telemetryCode: 'DSS-TX-11',
    orbitRadius: 95,
    startAngle: -145,
    size: 20,
    color: '#F3F5F7',
    atmosphereColor: '#FC3D21',
    isStation: true,
  },
];

export const SECONDARY_ROUTES = [
  { label: 'Astronaut Profile (/about/)', route: '/about/', sector: 'EARTH ORBIT' },
  { label: 'UI/UX Design', route: '/services/ui-ux-design/', sector: 'VENUS' },
  { label: 'Web Development', route: '/services/web-development/', sector: 'VENUS' },
  { label: 'Shopify Development', route: '/services/shopify-development/', sector: 'VENUS' },
  { label: 'Responsive Design', route: '/services/responsive-design/', sector: 'VENUS' },
  { label: 'CMS Development', route: '/services/cms-development/', sector: 'VENUS' },
  { label: 'Website Management', route: '/services/website-management/', sector: 'VENUS' },
  { label: 'Web Developer Bangalore', route: '/freelance-web-developer-bangalore/', sector: 'EARTH' },
  { label: 'Web Developer India', route: '/freelance-web-developer-india/', sector: 'EARTH' },
];

export function resolveChapterIdForRoute(pathname: string): string | null {
  const clean = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (clean === '/') return 'chapter-earth-init';
  if (clean === '/about/') return 'chapter-about';
  if (clean === '/skills/') return 'chapter-skills';
  if (clean === '/services/') return 'chapter-services';
  if (clean === '/projects/' || clean === '/portfolio/') return 'chapter-projects';
  if (clean === '/experience/') return 'chapter-experience';
  if (clean === '/education/') return 'chapter-education';
  if (clean === '/testimonials/') return 'chapter-testimonials';
  if (clean === '/blog/') return 'chapter-blog';
  if (clean === '/faq/') return 'chapter-faq-anchor';
  if (clean === '/contact/' || clean === '/contact-me/') return 'chapter-station';
  return null;
}

export function resolveActiveDestination(pathname: string): PlanetDestination {
  const clean = pathname === '/' ? '/' : pathname.endsWith('/') ? pathname : `${pathname}/`;

  if (clean === '/' || clean.startsWith('/about') || clean.startsWith('/freelance-web-developer-')) {
    return PLANET_DESTINATIONS[0]; // EARTH / EARTH ORBIT
  }
  if (clean.startsWith('/skills')) return PLANET_DESTINATIONS[1]; // MERCURY
  if (clean.startsWith('/services')) return PLANET_DESTINATIONS[2]; // VENUS
  if (clean.startsWith('/projects') || clean.startsWith('/portfolio')) return PLANET_DESTINATIONS[3]; // MARS
  if (clean.startsWith('/experience')) return PLANET_DESTINATIONS[4]; // JUPITER
  if (clean.startsWith('/education')) return PLANET_DESTINATIONS[5]; // SATURN
  if (clean.startsWith('/testimonials')) return PLANET_DESTINATIONS[6]; // URANUS
  if (clean.startsWith('/blog')) return PLANET_DESTINATIONS[7]; // NEPTUNE
  if (clean.startsWith('/faq')) return PLANET_DESTINATIONS[8]; // LUNAR STATION
  if (clean.startsWith('/contact')) return PLANET_DESTINATIONS[9]; // DEEP SPACE STATION

  return PLANET_DESTINATIONS[0];
}
