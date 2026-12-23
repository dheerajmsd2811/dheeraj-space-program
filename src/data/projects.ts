export interface ProjectItem {
  id: string;
  slug: string;
  missionNumber: string;
  missionLabel: string;
  featured: boolean;
  archetype: 'retail' | 'creative' | 'enterprise' | 'editorial' | 'industrial' | 'healthcare';
  title: string;
  shortCategory: 'Shopify' | 'Development' | 'UI/UX & Dev' | 'Design';
  category: string;
  region: 'UAE' | 'India' | 'Australia';
  accent: string;
  domain: string;
  kicker: string;
  image: string;
  summary: string;
  description: string;
  problemStatement: string;
  contribution: string;
  implementationDetails: string[];
  verifiedResults: string[];
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'oud-alfaisal',
    slug: 'oud-alfaisal',
    missionNumber: 'MISSION 001',
    missionLabel: 'MISSION 001 — SHOPIFY ENGINEERING',
    featured: true,
    archetype: 'retail',
    title: 'Oud Alfaisal',
    shortCategory: 'Shopify',
    category: 'Shopify Development',
    region: 'UAE',
    accent: '#C9A24B',
    domain: 'oudalfaisalll.com',
    kicker: 'Oud & Fragrance E-commerce',
    image: '/images/projects/oud-alfaisal.png',
    summary:
      'Bilingual Shopify storefront for an oud and fragrance house, with multi-currency checkout and a rich product catalogue.',
    description:
      'Built the Oud Alfaisal Shopify store with English and Arabic versions, AED, QAR, SAR and USD pricing, and clearly organised collections for oud, perfumes, bakhoor, home fragrances, and gifting.',
    problemStatement:
      'The fragrance house needed an online flagship capable of serving both English and Arabic shoppers across multiple GCC and international currencies without cluttering product discovery.',
    contribution:
      'Engineered the full Shopify storefront architecture, bilingual English/Arabic navigation, multi-currency display, and structured collection hierarchy.',
    implementationDetails: [
      'Configured English and Arabic storefront versions for regional accessibility.',
      'Integrated multi-currency pricing across AED, QAR, SAR, and USD.',
      'Structured collections for oud, perfumes, bakhoor, home fragrances, and gifting.',
    ],
    verifiedResults: [
      'Live production Shopify storefront at oudalfaisalll.com serving UAE and regional buyers.',
      'Streamlined collection browsing across five primary fragrance categories.',
    ],
    tags: ['Shopify', 'E-commerce', 'Multi-Language'],
    liveUrl: 'https://oudalfaisalll.com/',
  },
  {
    id: 'house-of-favola',
    slug: 'house-of-favola',
    missionNumber: 'MISSION 002',
    missionLabel: 'MISSION 002 — SHOPIFY STORYTELLING',
    featured: true,
    archetype: 'creative',
    title: 'House of Favola',
    shortCategory: 'Shopify',
    category: 'Shopify Development',
    region: 'UAE',
    accent: '#D8A7A0',
    domain: 'houseofavola.com',
    kicker: 'Perfumery & Brand Storytelling',
    image: '/images/projects/house-of-favola.png',
    summary:
      'Story-led Shopify experience for a perfume house, pairing editorial brand pages with a smooth shopping flow.',
    description:
      'Developed the House of Favola Shopify site around its brand narrative, with dedicated pages for the perfumery, discovery sets, and upcoming collections alongside a streamlined cart experience.',
    problemStatement:
      'A boutique perfumery needed to communicate editorial brand storytelling while keeping discovery sets and checkout intuitive on mobile and desktop.',
    contribution:
      'Developed the Shopify theme layout, narrative product pages, discovery set merchandising, and streamlined cart flow.',
    implementationDetails: [
      'Built dedicated editorial pages for the perfumery story and upcoming collections.',
      'Structured discovery set merchandising to encourage product exploration.',
      'Refined responsive shopping and cart interactions across devices.',
    ],
    verifiedResults: [
      'Live UAE e-commerce launch at houseofavola.com pairing editorial storytelling with commerce.',
    ],
    tags: ['Shopify', 'E-commerce', 'Brand Storytelling'],
    liveUrl: 'https://houseofavola.com/',
  },
  {
    id: 'fifth-designs',
    slug: 'fifth-designs',
    missionNumber: 'MISSION 003',
    missionLabel: 'MISSION 003 — DIGITAL EXPERIENCE',
    featured: true,
    archetype: 'creative',
    title: 'Fifth Designs',
    shortCategory: 'Development',
    category: 'Website Design & Development',
    region: 'UAE',
    accent: '#8CCBFF',
    domain: 'fifthdesigns.com/ae',
    kicker: 'Creative & Technology Agency',
    image: '/images/projects/fifth-designs.png',
    summary:
      "Agency website for Fifth Designs' UAE presence, presenting services, featured case studies, and client enquiry paths.",
    description:
      'Worked on the Fifth Designs UAE website, structuring its services, portfolio case studies, and contact flow into a clear, responsive experience for prospective clients.',
    problemStatement:
      'The agency required a crisp regional web presence in the UAE that showcased multidisciplinary capabilities and guided prospects directly into project inquiries.',
    contribution:
      'Built responsive service pages, structured case study layouts, and streamlined client inquiry workflows.',
    implementationDetails: [
      'Structured service divisions and featured agency case studies for scannability.',
      'Built responsive layouts tested across desktop and mobile viewports.',
      'Connected portfolio showcases directly to client inquiry touchpoints.',
    ],
    verifiedResults: [
      'Live UAE regional agency website at fifthdesigns.com/ae/.',
    ],
    tags: ['Web Development', 'Agency', 'Responsive'],
    liveUrl: 'https://fifthdesigns.com/ae/',
  },
  {
    id: 'sbl-corp',
    slug: 'sbl-corp',
    missionNumber: 'MISSION 004',
    missionLabel: 'MISSION 004 — ENTERPRISE UI/UX & DEV',
    featured: true,
    archetype: 'enterprise',
    title: 'SBL Corp',
    shortCategory: 'UI/UX & Dev',
    category: 'UI UX Design & Website Development',
    region: 'India',
    accent: '#5CE1E6',
    domain: 'sblcorp.com',
    kicker: 'Enterprise Digital Presence',
    image: '/images/projects/sbl-corp.png',
    summary:
      'End-to-end UI/UX architecture and corporate website built for clarity, enterprise credibility, and cross-device reach.',
    description:
      'Designed the complete visual structure and production website for SBL Corp, balancing clear corporate storytelling with an intuitive navigation flow across service divisions and inquiry touchpoints.',
    problemStatement:
      'An enterprise organization needed a unified digital architecture to clarify multiple service divisions and present a credible corporate image.',
    contribution:
      'Led end-to-end UI/UX architecture and production website development across all corporate divisions and inquiry flows.',
    implementationDetails: [
      'Designed information architecture and visual hierarchy before front-end implementation.',
      'Built intuitive navigation across enterprise service divisions.',
      'Ensured consistent responsive layout behavior across viewports.',
    ],
    verifiedResults: [
      'Live enterprise corporate website at sblcorp.com.',
    ],
    tags: ['UI/UX Design', 'Website Development', 'Responsive'],
    liveUrl: 'https://sblcorp.com/',
  },
  {
    id: 'the-estates',
    slug: 'the-estates',
    missionNumber: 'MISSION 005',
    missionLabel: 'MISSION 005 — WORDPRESS ENGINEERING',
    featured: true,
    archetype: 'editorial',
    title: 'The Estates',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'India',
    accent: '#D97706',
    domain: 'theestates.in',
    kicker: 'Luxury Real Estate Showcase',
    image: '/images/projects/the-estates.png',
    summary:
      'Custom real estate website crafted for architectural property presentation and qualified buyer inquiries.',
    description:
      'Created a structured, visually driven web experience for The Estates highlighting property listings, architectural atmosphere, and direct consultation forms.',
    problemStatement:
      'A luxury real estate brand needed an editorial showcase where architectural photography and property specifications naturally lead to buyer consultations.',
    contribution:
      'Developed the WordPress & Elementor property showcase, listing hierarchy, and direct consultation inquiry forms.',
    implementationDetails: [
      'Crafted bespoke Elementor sections tailored to architectural photography.',
      'Organized property highlights for rapid buyer evaluation.',
      'Integrated direct consultation request forms.',
    ],
    verifiedResults: [
      'Live real estate platform at theestates.in.',
    ],
    tags: ['WordPress', 'Elementor', 'Web Design'],
    liveUrl: 'https://theestates.in/',
  },
  {
    id: 'maharshi',
    slug: 'maharshi',
    missionNumber: 'MISSION 006',
    missionLabel: 'MISSION 006 — INDUSTRIAL SYSTEMS',
    featured: true,
    archetype: 'industrial',
    title: 'Maharshi',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'India',
    accent: '#10B981',
    domain: 'maharshi.com',
    kicker: 'Industrial Systems & Brand',
    image: '/images/projects/maharshi.png',
    summary:
      'Responsive corporate platform structured for industrial product discovery and consistent global brand presentation.',
    description:
      'Developed and launched the Maharshi corporate web presence with clear information architecture, clean typography, and reliable mobile performance.',
    problemStatement:
      'An industrial machinery and packaging company needed structured product discovery and clean typography that performs reliably on mobile and desktop.',
    contribution:
      'Built the responsive HTML/CSS corporate platform with clear product categorization and global brand presentation.',
    implementationDetails: [
      'Organized complex industrial product catalogs into clear information architecture.',
      'Applied clean semantic HTML/CSS typography and responsive breakpoints.',
      'Verified cross-device performance for international visitors.',
    ],
    verifiedResults: [
      'Live industrial corporate website at maharshi.com.',
    ],
    tags: ['Website Development', 'HTML / CSS', 'Responsive'],
    liveUrl: 'https://maharshi.com/',
  },
  {
    id: 'firststage',
    slug: 'firststage',
    missionNumber: 'MISSION 007',
    missionLabel: 'MISSION 007 — BRAND & WEB BUILD',
    featured: true,
    archetype: 'creative',
    title: 'Firststage',
    shortCategory: 'UI/UX & Dev',
    category: 'UI UX Design & Website Development',
    region: 'India',
    accent: '#FC3D21',
    domain: 'firststage.in',
    kicker: 'Modern Brand & Web Build',
    image: '/images/projects/firststage.png',
    summary:
      'Modern UI/UX design and full website build giving Firststage an expressive, conversion-ready digital presence.',
    description:
      "Combined UX planning and front-end engineering to deliver an engaging, responsive web experience tailored to Firststage's audience.",
    problemStatement:
      'Firststage required a modern digital presence combining expressive visual design with clear user journeys and interactive front-end polish.',
    contribution:
      'Executed UX planning, UI design, and JavaScript-powered front-end implementation from concept to launch.',
    implementationDetails: [
      'Created user-focused page flows and conversion-ready section pacing.',
      'Implemented responsive interactive JavaScript behaviors.',
      'Delivered cohesive visual styling across all viewports.',
    ],
    verifiedResults: [
      'Live brand and web platform at firststage.in.',
    ],
    tags: ['UI/UX Design', 'Web Development', 'JavaScript'],
    liveUrl: 'https://firststage.in/',
  },
  {
    id: 'rs-dental-group',
    slug: 'rs-dental-group',
    missionNumber: 'MISSION 008',
    missionLabel: 'MISSION 008 — HEALTHCARE WORDPRESS',
    featured: false,
    archetype: 'healthcare',
    title: 'RS Dental Group',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#0EA5E9',
    domain: 'rsdentalgroup.com.au',
    kicker: 'Clinical & Patient Care',
    image: '/images/projects/rs-dental-group.png',
    summary:
      'Patient-centered website for RS Dental Group in Australia with clear service and booking pathways.',
    description:
      'Designed a welcoming, accessible dental practice website making treatments, clinic details, and appointment inquiries effortless for patients.',
    problemStatement:
      'Patients visiting an Australian dental group needed clear treatment descriptions, approachable visual warmth, and friction-free appointment booking paths.',
    contribution:
      'Built the WordPress healthcare site focusing on patient accessibility, treatment clarity, and straightforward clinic contact flows.',
    implementationDetails: [
      'Structured treatments and clinic information for quick patient comprehension.',
      'Designed clear appointment inquiry pathways across mobile and desktop.',
      'Built with WordPress for straightforward practice team updates.',
    ],
    verifiedResults: [
      'Live Australian dental practice website at rsdentalgroup.com.au.',
    ],
    tags: ['WordPress', 'Healthcare', 'Web Design'],
    liveUrl: 'https://rsdentalgroup.com.au/',
  },
  {
    id: 'rolys-mobiles',
    slug: 'rolys-mobiles',
    missionNumber: 'MISSION 009',
    missionLabel: 'MISSION 009 — RETAIL WORDPRESS',
    featured: false,
    archetype: 'retail',
    title: "Roly's Mobiles",
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#EF4444',
    domain: 'rolysmobiles.com.au',
    kicker: 'Retail & Device Service',
    image: '/images/projects/rolys-mobiles.png',
    summary:
      'Conversion-oriented retail & mobile service website built for quick local browsing.',
    description:
      'Crafted a sharp, easy-to-navigate retail website highlighting devices, repair offerings, and store contact details.',
    problemStatement:
      'Local mobile retail and repair shoppers needed fast access to device listings, repair services, and store locations on mobile phones.',
    contribution:
      'Developed the WordPress & Elementor retail build focused on fast local browsing and clear repair service navigation.',
    implementationDetails: [
      'Built scannable sections for devices, repairs, and store details.',
      'Designed mobile-friendly layouts for on-the-go local searchers.',
      'Configured Elementor templates for routine catalog updates.',
    ],
    verifiedResults: [
      'Live Australian retail & repair site at rolysmobiles.com.au.',
    ],
    tags: ['WordPress', 'Retail', 'Elementor'],
    liveUrl: 'https://rolysmobiles.com.au/',
  },
  {
    id: '1-heart-care',
    slug: '1-heart-care',
    missionNumber: 'MISSION 010',
    missionLabel: 'MISSION 010 — ACCESSIBLE CARE PLATFORM',
    featured: false,
    archetype: 'healthcare',
    title: '1 Heart Care Services',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#E11D48',
    domain: '1heartcare.com.au',
    kicker: 'Disability & Community Care',
    image: '',
    summary:
      'Compassionate care services website focused on trust, readability, and accessible contact.',
    description:
      'Structured a warm, readable website helping families and clients explore support services and reach care coordinators.',
    problemStatement:
      'Families and NDIS/community care clients required a high-readability, trustworthy interface to understand support services and reach care coordinators easily.',
    contribution:
      'Built the accessible WordPress website emphasizing legible typography, clear service categorization, and friction-free coordinator contact.',
    implementationDetails: [
      'Prioritized accessible contrast, readable font scales, and clear navigation.',
      'Organized community care offerings for families and participants.',
      'Streamlined direct inquiry routes to care coordinators.',
    ],
    verifiedResults: [
      'Live Australian community care platform at 1heartcare.com.au.',
    ],
    tags: ['WordPress', 'Accessibility', 'Web Design'],
    liveUrl: 'https://1heartcare.com.au/',
  },
  {
    id: 'beginnings-early-learners',
    slug: 'beginnings-early-learners',
    missionNumber: 'MISSION 011',
    missionLabel: 'MISSION 011 — EDUCATION UI/UX',
    featured: false,
    archetype: 'editorial',
    title: 'Beginnings Early Learners',
    shortCategory: 'Design',
    category: 'Website Design',
    region: 'Australia',
    accent: '#F59E0B',
    domain: 'beginningsearlylearners.com.au',
    kicker: 'Early Childhood Education',
    image: '/images/projects/beginnings-early-learners.png',
    summary:
      'Warm, parent-friendly website design showcasing early learning programs and enrollment tours.',
    description:
      'Created an inviting layout highlighting curriculum, learning spaces, and straightforward enrollment inquiries for parents.',
    problemStatement:
      'Parents evaluating early learning centers needed an inviting, informative design highlighting curriculum, facilities, and tour scheduling.',
    contribution:
      'Designed the parent-focused UI/UX architecture, curriculum showcase layouts, and responsive enrollment inquiry touchpoints.',
    implementationDetails: [
      'Designed warm visual hierarchy tailored to families and young learners.',
      'Highlighted curriculum, learning environments, and tour booking paths.',
      'Ensured effortless mobile browsing for busy parents.',
    ],
    verifiedResults: [
      'Live Australian early childhood education website at beginningsearlylearners.com.au.',
    ],
    tags: ['Website Design', 'UI/UX', 'Responsive'],
    liveUrl: 'https://beginningsearlylearners.com.au/',
  },
  {
    id: 'complete-care-support',
    slug: 'complete-care-support',
    missionNumber: 'MISSION 012',
    missionLabel: 'MISSION 012 — SUPPORT SERVICES PLATFORM',
    featured: false,
    archetype: 'industrial',
    title: 'Complete Care Support Services',
    shortCategory: 'Development',
    category: 'Website Development',
    region: 'Australia',
    accent: '#14B8A6',
    domain: 'completecaresupportservices.au',
    kicker: 'Support Services Platform',
    image: '/images/projects/complete-care.png',
    summary:
      'Dedicated support services web platform built for clarity, accessibility, and fast mobile navigation.',
    description:
      'Developed a clean, responsive service website enabling visitors to review support options and contact the team smoothly.',
    problemStatement:
      'A support services provider in Australia needed an accessible, fast-loading platform where clients could review support programs without navigation friction.',
    contribution:
      'Engineered the responsive website layout, accessible content hierarchy, and mobile navigation.',
    implementationDetails: [
      'Structured support service tiers for clarity and ease of comparison.',
      'Implemented accessible typography and mobile-first navigation.',
      'Optimized inquiry flows for rapid team connection.',
    ],
    verifiedResults: [
      'Live Australian support services platform at completecaresupportservices.au.',
    ],
    tags: ['Website Development', 'Responsive', 'Accessibility'],
    liveUrl: 'https://completecaresupportservices.au/',
  },
];
