export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceOffering {
  index: string;
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  summary: string;
  headline: string;
  intro: string;
  approachTitle: string;
  approachCopy: string[];
  deliverables: string[];
  included: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
  featuredProjectIds?: string[];
}

export const SERVICES: ServiceOffering[] = [
  {
    index: '01',
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc: 'Flows, wireframes, prototypes',
    summary:
      'User-centered wireframes, interface systems, and visual prototypes crafted to guide visitors effortlessly.',
    headline: 'UI/UX Design Services in Bangalore',
    intro:
      'User-centered wireframes, interface hierarchies, and Adobe XD prototypes crafted so visitors understand your offer immediately and move naturally toward inquiry.',
    approachTitle: 'How I Approach UI/UX Design',
    approachCopy: [
      'Every effective website starts with clear information architecture before visual styling begins. I map user flows, page priorities, and conversion touchpoints so visitors never have to guess where to go next.',
      'From wireframes to clickable Adobe XD prototypes, each interface is designed for readability, visual balance, and smooth translation into production front-end code.',
    ],
    deliverables: ['User Flows', 'Wireframes', 'Adobe XD Prototypes', 'Visual Hierarchy'],
    included: [
      'Information architecture & sitemap planning',
      'Low-fidelity & structured wireframes',
      'Clickable Adobe XD interface prototypes',
      'Typography, spacing & visual hierarchy systems',
      'Responsive breakpoint planning (desktop, tablet, mobile)',
      'Developer-ready layout handoff or direct implementation',
    ],
    process: [
      { step: '01', title: 'Understand', detail: 'Clarify audience goals, business priorities, and content requirements.' },
      { step: '02', title: 'Structure', detail: 'Organize user flows, navigation paths, and section wireframes.' },
      { step: '03', title: 'Design', detail: 'Build clean visual systems and interactive Adobe XD prototypes.' },
      { step: '04', title: 'Refine & hand off', detail: 'Review feedback, polish details, and prepare for build.' },
    ],
    faqs: [
      {
        q: 'What is the difference between UI and UX design?',
        a: 'UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together.',
      },
      {
        q: 'Will I get a prototype before development starts?',
        a: 'Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.',
      },
      {
        q: 'Can the same person design and develop my website?',
        a: 'Yes. I do both, which keeps the finished website faithful to the design and avoids handoff problems.',
      },
    ],
  },
  {
    index: '02',
    id: 'web-development',
    slug: 'web-development',
    title: 'Web Development',
    shortDesc: 'Custom sites and web apps',
    summary:
      'Custom websites and web apps for businesses — corporate sites, landing pages, and CMS-driven platforms — engineered for speed, reliability, and clean maintainability.',
    headline: 'Web Development Services in Bangalore',
    intro:
      'Custom business websites, corporate platforms, and landing pages engineered with clean semantic HTML5, CSS3, JavaScript, and dependable maintainability.',
    approachTitle: 'How I Approach Web Development',
    approachCopy: [
      'I build production websites around clarity, fast loading, and cross-device stability. Rather than shipping bloated templates, I structure clean markup and lightweight interactive components that remain easy to maintain.',
      'Having delivered 100+ live websites across India, Australia, and the UAE, every build is tested across modern browsers and real mobile screen sizes before launch.',
    ],
    deliverables: ['HTML5 / CSS3 / JS', 'Interactive Components', 'Form Workflows', 'Clean Architecture'],
    included: [
      'Semantic HTML5, CSS3 & JavaScript engineering',
      'Responsive desktop, tablet & mobile implementation',
      'Interactive UI components, tabs, filters & modals',
      'Validated contact & lead inquiry form workflows',
      'On-page SEO metadata, semantic headings & Schema.org markup',
      'Pre-launch cross-browser & speed checks',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Review business objectives, target audience, and technical scope.' },
      { step: '02', title: 'Plan & design', detail: 'Define page structure, layout hierarchy, and interactive states.' },
      { step: '03', title: 'Build & test', detail: 'Engineer clean front-end code and test across viewports.' },
      { step: '04', title: 'Launch & support', detail: 'Deploy cleanly with SEO foundations and ongoing guidance.' },
    ],
    faqs: [
      {
        q: 'How long does a website take to build?',
        a: 'It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer. I confirm a timeline once I understand your requirements.',
      },
      {
        q: 'Will my website be SEO friendly?',
        a: 'Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site.',
      },
      {
        q: 'Do you work with clients outside India?',
        a: 'Yes. I have delivered websites for clients in India, Australia and the UAE and work remotely across time zones.',
      },
      {
        q: 'Can I update the website myself after launch?',
        a: 'Where it makes sense, I set up an easy content workflow and hand the site over with guidance so you can make routine updates yourself.',
      },
    ],
  },
  {
    index: '03',
    id: 'shopify-development',
    slug: 'shopify-development',
    title: 'Shopify Development',
    shortDesc: 'Stores and custom themes',
    summary:
      'End-to-end Shopify stores and custom themes — from design to launch — built to showcase products and convert visitors into customers.',
    headline: 'Shopify Developer in Bangalore — Store & Theme Development',
    intro:
      'End-to-end Shopify stores, custom theme customization, bilingual English/Arabic storefronts, and multi-currency e-commerce builds for brands in India, the UAE, and globally.',
    approachTitle: 'How I Approach Shopify Development',
    approachCopy: [
      'An effective online store balances brand storytelling with friction-free product discovery and checkout. From boutique perfumeries like House of Favola to bilingual fragrance flagships like Oud Alfaisal, I structure collections, navigation, and product pages so customers shop with confidence.',
      'Whether starting from an approved design or upgrading an existing Shopify store, I configure clean product taxonomies, multi-language/currency support where needed, and smooth mobile cart interactions.',
    ],
    deliverables: [
      'Custom Theme Development',
      'Product & Collection Pages',
      'Multi-Language & Multi-Currency',
      'Store Setup & Launch',
    ],
    included: [
      'End-to-end Shopify store setup & launch configuration',
      'Custom theme builds & design-faithful layout customization',
      'Structured product & collection page architecture',
      'Multi-language (e.g. English & Arabic) & multi-currency setup',
      'Mobile-optimized navigation & streamlined cart flow',
      'Store handover & day-to-day management walkthrough',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Audit product catalog, target regions, currencies, and brand tone.' },
      { step: '02', title: 'Plan & design', detail: 'Structure collections, homepage merchandising, and product templates.' },
      { step: '03', title: 'Build & test', detail: 'Develop theme sections, test multi-currency/language & mobile checkout.' },
      { step: '04', title: 'Launch & support', detail: 'Go live smoothly and hand over catalog management workflows.' },
    ],
    featuredProjectIds: ['oud-alfaisal', 'house-of-favola'],
    faqs: [
      {
        q: 'Can you build a Shopify theme from my design?',
        a: 'Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.',
      },
      {
        q: 'Do you support Arabic and multiple currencies?',
        a: 'Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.',
      },
      {
        q: 'Do you set up products and collections?',
        a: 'Yes. I can structure collections and navigation and set up the store so it is ready for you to manage day to day.',
      },
      {
        q: 'Can you work with an existing Shopify store?',
        a: 'Yes. I can improve or extend an existing store, such as new pages, layout changes or theme customisation.',
      },
    ],
  },
  {
    index: '04',
    id: 'responsive-design',
    slug: 'responsive-design',
    title: 'Responsive Design',
    shortDesc: 'Mobile-first layouts',
    summary:
      'Fluid, mobile-first layouts tested across desktops, tablets, and smartphones for seamless usability.',
    headline: 'Responsive Web Design Services',
    intro:
      'Fluid typography, touch-friendly navigation, and multi-breakpoint layout engineering tested across real phones, tablets, and desktop displays.',
    approachTitle: 'How I Approach Responsive Design',
    approachCopy: [
      'Most visitors encounter a website on a mobile device first. I design with fluid spacing, readable type scales, and ergonomic tap targets so pages feel intentional rather than cramped on small screens.',
      'Before launch, every route is checked across screen widths and browsers to eliminate horizontal overflow, clipped text, and awkward menu behaviors.',
    ],
    deliverables: ['Fluid Typography', 'Mobile Navigation', 'Touch Ergonomics', 'Cross-Device QA'],
    included: [
      'Mobile-first layout architecture & fluid CSS grids',
      'Adaptive typography scaling across viewports',
      'Accessible mobile menus & touch-friendly controls',
      'Responsive image sizing without layout shifts',
      'Cross-device & cross-browser QA verification',
      'Remediation of broken mobile layouts on existing sites',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Inspect current breakpoints, mobile friction points, and content density.' },
      { step: '02', title: 'Plan & design', detail: 'Define clean stacking rules, touch targets, and fluid typography.' },
      { step: '03', title: 'Build & test', detail: 'Implement responsive CSS systems and verify across device widths.' },
      { step: '04', title: 'Launch & support', detail: 'Deploy verified mobile-ready pages with zero horizontal overflow.' },
    ],
    faqs: [
      {
        q: 'Can you make my existing website mobile friendly?',
        a: 'Yes. I can review your current site and fix layout, navigation and usability problems on phones and tablets.',
      },
      {
        q: 'What does mobile-first mean?',
        a: 'It means designing for the smallest screens first and enhancing the layout for larger ones, which keeps mobile experiences fast and focused.',
      },
      {
        q: 'Do you test on real devices?',
        a: 'Yes. I check layouts across common screen sizes and browsers before launch.',
      },
    ],
  },
  {
    index: '05',
    id: 'cms-development',
    slug: 'cms-development',
    title: 'CMS Development',
    shortDesc: 'WordPress and CMS builds',
    summary:
      'Tailored WordPress and other CMS-based websites with easy content management, speed optimization, and SEO readiness.',
    headline: 'WordPress & CMS Development in Bangalore',
    intro:
      'Conversion-focused WordPress and Elementor websites engineered for speed, clean on-page SEO, and effortless day-to-day editing by your team.',
    approachTitle: 'How I Approach WordPress & CMS Development',
    approachCopy: [
      'A CMS website should empower your team rather than lock simple edits behind a developer ticket. With years of experience building WordPress and Elementor platforms at Shopamarketing and for clients across healthcare, real estate, and retail, I structure clean, modular templates.',
      'Every CMS launch includes lighter page structure, on-page SEO foundations, and a practical handover walkthrough so routine text, image, and page updates stay simple.',
    ],
    deliverables: ['Custom Theme Builds', 'Theme Customization', 'CMS Handover', 'On-Page SEO Setup'],
    included: [
      'Custom WordPress & Elementor page architecture',
      'Theme customization aligned with your brand system',
      'Modular sections for straightforward team editing',
      'On-page SEO setup (clean URLs, titles, descriptions, headings)',
      'Image optimization & lighter layout performance tuning',
      'Practical CMS handover & editing documentation',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Map content types, editing workflows, and business conversion goals.' },
      { step: '02', title: 'Plan & design', detail: 'Design reusable WordPress/Elementor layout components.' },
      { step: '03', title: 'Build & test', detail: 'Build CMS templates, test speed, mobile layout, and SEO readiness.' },
      { step: '04', title: 'Launch & support', detail: 'Deploy live and walk your team through routine content updates.' },
    ],
    faqs: [
      {
        q: 'Will I be able to edit my own pages?',
        a: 'Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.',
      },
      {
        q: 'Do you customise existing WordPress themes?',
        a: 'Yes. I can customise a theme or build a bespoke layout depending on what your project needs.',
      },
      {
        q: 'Can you make my WordPress site faster?',
        a: 'Yes. I can review and improve loading speed through lighter layouts, optimised images and cleaner setup.',
      },
    ],
  },
  {
    index: '06',
    id: 'website-management',
    slug: 'website-management',
    title: 'Website Management',
    shortDesc: 'Updates, backups, security',
    summary:
      'Ongoing updates, backups, security hardening, and performance monitoring to keep your site running smoothly.',
    headline: 'Website Maintenance & Management Services',
    intro:
      'Dependable ongoing care for live websites: routine content updates, WordPress plugin maintenance, scheduled backups, security checks, and speed monitoring.',
    approachTitle: 'How I Approach Website Management',
    approachCopy: [
      'Launching a website is only half the mission — keeping it secure, fast, and current requires consistent maintenance. I handle routine updates, backups, and security hygiene so your business website stays dependable.',
      'I can take over maintenance even on WordPress, Shopify, or custom websites I did not originally build, starting with a careful site review.',
    ],
    deliverables: ['Content Updates', 'Plugin Maintenance', 'Uptime & Backups', 'Speed Checks'],
    included: [
      'Timely text, image & page content updates',
      'WordPress core & plugin compatibility updates',
      'Scheduled backups & recovery readiness',
      'Security hardening & routine vulnerability checks',
      'Speed & Core Web Vitals health monitoring',
      'Priority troubleshooting when layout or form issues arise',
    ],
    process: [
      { step: '01', title: 'Review', detail: 'Audit current hosting, plugins, backups, and security posture.' },
      { step: '02', title: 'Fix & secure', detail: 'Resolve pending issues, configure backups, and update safely.' },
      { step: '03', title: 'Maintain', detail: 'Deliver regular content updates and software maintenance.' },
      { step: '04', title: 'Monitor', detail: 'Track speed, uptime, and form reliability continuously.' },
    ],
    faqs: [
      {
        q: 'Do you maintain websites you did not build?',
        a: 'Yes. I start with a review of the site and then take over routine maintenance.',
      },
      {
        q: 'What does website maintenance include?',
        a: 'Typically content updates, plugin and software updates, backups, security checks and performance checks.',
      },
      {
        q: 'Can you make small content changes quickly?',
        a: 'Yes. Text, image and page updates are part of ongoing management.',
      },
    ],
  },
];

export interface LocationLandingPage {
  slug: string;
  regionLabel: string;
  title: string;
  headline: string;
  intro: string;
  approachTitle: string;
  approachCopy: string[];
  included: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
}

export const LOCATION_PAGES: LocationLandingPage[] = [
  {
    slug: 'freelance-web-developer-bangalore',
    regionLabel: 'Bengaluru, Karnataka · 12.9126° N · 77.6278° E',
    title: 'Hire a Freelance Web Developer in Bangalore',
    headline: 'Freelance Web Developer in Bangalore for Custom Websites & Shopify Stores',
    intro:
      "I'm Dheeraj Kumar, a Bengaluru-based Web Developer, WordPress Specialist, Shopify Developer, and UI/UX Designer with 5+ years of experience and 100+ live websites shipped for startups, agencies, and businesses across India, Australia, and the UAE.",
    approachTitle: 'Direct Engineering Collaboration in Bengaluru',
    approachCopy: [
      'Working directly with a dedicated freelance web developer in Bangalore removes layers between design thinking and production code. You communicate directly with the person planning your UX structure, building your layouts, and testing mobile responsiveness.',
      'Whether you need a custom Shopify store, a conversion-focused WordPress & Elementor website, or a fast custom HTML/CSS/JS build, every engagement follows a clear scope, transparent milestones, and clean post-launch handover.',
    ],
    included: [
      'Direct collaboration with zero agency middlemen',
      'UI/UX wireframes, Adobe XD prototypes & visual systems',
      'WordPress & Elementor websites built for easy editing',
      'Shopify stores with custom themes & multi-currency support',
      'Clean semantic HTML5, CSS3, JavaScript & React interfaces',
      'On-page SEO, structured data & cross-device QA before launch',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Align on business goals, target audience, and reference direction.' },
      { step: '02', title: 'Plan & design', detail: 'Confirm scope, timeline, sitemap, and visual UI structure.' },
      { step: '03', title: 'Build & test', detail: 'Develop cleanly and verify across desktop and mobile viewports.' },
      { step: '04', title: 'Launch & support', detail: 'Deploy live with SEO readiness and optional ongoing maintenance.' },
    ],
    faqs: [
      {
        q: 'Do you work with businesses in Bangalore?',
        a: "Yes. I'm based in Bengaluru and work with local startups, small businesses and professionals, as well as clients elsewhere in India and overseas. Most communication happens over calls, chat and email, which keeps projects moving quickly.",
      },
      {
        q: 'Why hire a freelance web developer instead of an agency?',
        a: 'You work directly with the person building your site, which means faster answers and fewer layers between you and the work. Agencies can suit very large projects; for most business websites and online stores, a dedicated freelancer is a flexible and practical option.',
      },
      {
        q: 'What affects the cost of a website?',
        a: 'Mainly the number of pages, the amount of custom design and functionality, whether you need e-commerce, and how much content is ready. I share a clear scope and quote after understanding your requirements, so there are no surprises.',
      },
      {
        q: 'How long does a website take to build?',
        a: 'A focused business website usually takes a few weeks, while online stores and custom builds take longer. I confirm a timeline once the scope is agreed.',
      },
      {
        q: 'Can you redesign or fix my existing website?',
        a: 'Yes. I can redesign, speed up or repair existing WordPress, Shopify and custom websites, and provide ongoing website management after launch.',
      },
    ],
  },
  {
    slug: 'freelance-web-developer-india',
    regionLabel: 'India · Australia · UAE Remote Delivery',
    title: 'Hire a Freelance Web Developer in India',
    headline: 'Freelance Web, WordPress & Shopify Developer Serving India & International Teams',
    intro:
      'Based in Bengaluru and partnering remotely with businesses across India, Australia, and the UAE — delivering high-clarity corporate websites, Shopify storefronts, and responsive UI/UX systems.',
    approachTitle: 'Reliable Remote Delivery Across Time Zones',
    approachCopy: [
      'Over 5+ years across agency teams and direct client collaborations, I have built and shipped 100+ live websites for healthcare practices in Australia, luxury fragrance e-commerce in the UAE, and real estate, industrial, and technology firms across India.',
      'Clear milestone reviews, clean codebases, and thorough device QA ensure remote projects launch smoothly regardless of time zone.',
    ],
    included: [
      'Remote collaboration tailored for India, UAE & Australia time zones',
      'Shopify e-commerce stores (including bilingual EN/AR & multi-currency)',
      'WordPress & Elementor business, healthcare & real estate sites',
      'Custom HTML5, CSS3, JavaScript & React front-end builds',
      'On-page SEO, accessibility & Core Web Vitals hygiene',
      'Ongoing website updates, backups & security maintenance',
    ],
    process: [
      { step: '01', title: 'Discover', detail: 'Review your brief, goals, timeline, and regional audience.' },
      { step: '02', title: 'Plan & design', detail: 'Establish information architecture, wireframes, and clear milestones.' },
      { step: '03', title: 'Build & test', detail: 'Ship responsive code and validate performance on real devices.' },
      { step: '04', title: 'Launch & support', detail: 'Go live cleanly with handover documentation and ongoing care.' },
    ],
    faqs: [
      {
        q: 'Can you work with clients outside Bangalore?',
        a: 'Yes. Most of my work is done remotely, so I work with businesses across India and abroad. We stay in touch through video calls, chat and email, with clear milestones throughout.',
      },
      {
        q: 'Do you build online stores?',
        a: 'Yes. I build Shopify stores, shaping the store structure, product pages and checkout experience around your customers, and connecting the payment and shipping options the platform supports.',
      },
      {
        q: 'Which technologies do you use?',
        a: 'WordPress, Shopify, and custom HTML, CSS and JavaScript, chosen according to your goals, budget and how often you want to update content yourself.',
      },
      {
        q: 'How do we get started?',
        a: "Send a short brief through the contact form with what you need, your timeline and any reference websites you like. I'll reply with questions or a proposed scope and next steps.",
      },
      {
        q: 'Do you also work with international clients?',
        a: "Yes. I've worked with clients in Australia and the UAE and can adapt to different time zones.",
      },
    ],
  },
];
