export const SITE_URL = 'https://dheeraj-the-developer.vercel.app';

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
}

export const PROFILE = {
  brand: 'DHEERAJ — DEVELOPER ECOSYSTEM',
  appTitle: 'THE DEVELOPER SPACE PROGRAM',
  missionCode: 'MISSION: DEVELOPER-001',
  crewMember: 'CREW MEMBER: DHEERAJ',
  crewRole: 'ROLE: WEB DEVELOPER',
  crewSpecialty: 'MISSION SPECIALITY: DIGITAL ENGINEERING',
  name: 'Dheeraj Kumar',
  shortName: 'DHEERAJ',
  initials: 'DK',
  heroQuote: 'Exploring possibilities. Engineering experiences.',
  heroSubQuote: 'EXPLORING IDEAS. ENGINEERING DIGITAL EXPERIENCES.',
  designation: 'WORDPRESS DEVELOPER | FRONTEND DEVELOPER | WEB DEVELOPER',
  missionIntroCopy:
    'Every great discovery begins with curiosity. I build digital experiences through engineering, experimentation, and a relentless pursuit of better solutions.',
  role: 'Web Developer & UI/UX Designer',
  headline: 'Digital Experiences Built for Clarity & Impact.',
  heroH1: 'Web Developer & Shopify Developer in Bangalore.',
  tagline:
    "I'm Dheeraj Kumar, a web developer and UI/UX designer in Bengaluru with 5+ years of experience building custom websites, Shopify stores, WordPress sites and responsive interfaces for clients in India, Australia and the UAE.",
  designPhilosophy: 'Clarity in structure, intention in every pixel, reliability in production.',
  location: 'Bengaluru, Karnataka, India',
  shortLocation: 'Bengaluru, India',
  coordinates: '12.9126° N · 77.6278° E',
  dob: '28 November 1998',
  bornIn: 'India',
  education: 'Bachelor of Science (BSc UX Design & Development)',
  yearsExperience: '5+',
  websitesLive: '100+',
  degreeShort: 'BSc',
  availability: 'Available for select projects',
  email: 'dheerajmsd2404@gmail.com',
  phone: '+91 8074 887 687',
  phoneHref: 'tel:+918074887687',
  mapUrl: 'https://maps.app.goo.gl/f84uevp2HYFhYZpP6',
  mapEmbedUrl: 'https://maps.google.com/maps?q=12.9126202,77.6278046&t=m&z=17&output=embed&iwloc=near',
  images: {
    portrait: '/images/dheeraj-portrait.webp',
    cutout: '/images/dheeraj-cutout.png',
    ogCover: '/images/og-cover.jpg',
  },
  aboutLead:
    "I'm Dheeraj Kumar — a Bangalore-based Web Developer & UI/UX Designer turning complex business ideas into clear, dependable websites.",
  aboutParagraphs: [
    'Holding a Bachelor of Science in UX Design & Development, I bridge visual hierarchy with practical front-end, Shopify, and CMS engineering so websites feel intentional and load reliably on every device.',
    "Over 5 years across companies and agency teams (Bova Technologies, Shopamarketing, Buzzzcraft, Brandshark) and freelance collaborations, I've delivered 100+ live websites for real estate, healthcare, retail, e-commerce, and corporate clients in India, Australia, and the UAE.",
    'My focus stays consistent across every build: structured layout systems, responsive precision, clean handoff, and thoughtful interactive details that serve the user rather than distract.',
  ],
  stats: [
    { value: '5+', label: 'Years of delivery', code: 'EXP-05Y' },
    { value: '100+', label: 'Live client websites', code: 'DEP-100+' },
    { value: 'BSc', label: 'UX Design & Dev', code: 'EDU-BSC' },
  ],
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dheerajmsd/', handle: '/in/dheerajmsd' },
    { label: 'Instagram', url: 'https://instagram.com/dheeraj_klaus/', handle: '@dheeraj_klaus' },
    { label: 'Facebook', url: 'https://facebook.com/dheeraj2811/', handle: '/dheeraj2811' },
  ] as SocialLink[],
  knowsAbout: [
    'Web Development',
    'Shopify Development',
    'UI/UX Design',
    'Responsive Web Design',
    'WordPress',
    'HTML5',
    'CSS3',
    'JavaScript',
  ],
} as const;
