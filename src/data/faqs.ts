export interface FaqEntry {
  id: string;
  category:
    | 'Capabilities & Availability'
    | 'WordPress Development'
    | 'Shopify & E-Commerce'
    | 'Frontend & UI/UX'
    | 'Services & Collaboration';
  question: string;
  answer: string;
  relatedRoute?: string;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'faq-freelance',
    category: 'Capabilities & Availability',
    question: 'Are you available for freelance web development?',
    answer:
      'Yes. I take on freelance web development, Shopify and UI/UX projects. Send your requirements through the contact form, by email or by phone.',
    relatedRoute: '/contact/',
  },
  {
    id: 'faq-bangalore-remote',
    category: 'Capabilities & Availability',
    question: 'Do you only work with businesses in Bangalore?',
    answer:
      'No. I am based in Bengaluru and have built websites for clients in India, Australia and the UAE, working remotely.',
    relatedRoute: '/freelance-web-developer-india/',
  },
  {
    id: 'faq-platforms',
    category: 'Capabilities & Availability',
    question: 'Which platforms do you build websites on?',
    answer:
      'Shopify for online stores, WordPress (including Elementor) for content-managed sites, and HTML, CSS and JavaScript for custom builds.',
    relatedRoute: '/skills/',
  },
  {
    id: 'faq-maintain',
    category: 'Services & Collaboration',
    question: 'Can you maintain or fix an existing website?',
    answer:
      'Yes. I handle content updates, plugin maintenance, backups, security and speed checks, including on sites I did not build.',
    relatedRoute: '/services/website-management/',
  },
  {
    id: 'faq-wp-edit',
    category: 'WordPress Development',
    question: 'Will I be able to edit my own WordPress pages?',
    answer:
      'Yes. I build the site so common changes such as text, images and new pages are simple, and I walk you through it at handover.',
    relatedRoute: '/services/cms-development/',
  },
  {
    id: 'faq-wp-custom',
    category: 'WordPress Development',
    question: 'Do you customise existing WordPress themes?',
    answer:
      'Yes. I can customise a theme or build a bespoke layout depending on what your project needs.',
    relatedRoute: '/services/cms-development/',
  },
  {
    id: 'faq-wp-speed',
    category: 'WordPress Development',
    question: 'Can you make my WordPress site faster?',
    answer:
      'Yes. I can review and improve loading speed through lighter layouts, optimised images and cleaner setup.',
    relatedRoute: '/services/cms-development/',
  },
  {
    id: 'faq-shopify-theme',
    category: 'Shopify & E-Commerce',
    question: 'Can you build a Shopify theme from my design?',
    answer:
      'Yes. I can turn an approved design into a custom Shopify theme and replicate each page as designed.',
    relatedRoute: '/services/shopify-development/',
  },
  {
    id: 'faq-shopify-arabic',
    category: 'Shopify & E-Commerce',
    question: 'Do you support Arabic and multiple currencies on Shopify?',
    answer:
      'Yes. I have worked on a Shopify store with English and Arabic versions and pricing in several currencies.',
    relatedRoute: '/projects/oud-alfaisal/',
  },
  {
    id: 'faq-shopify-existing',
    category: 'Shopify & E-Commerce',
    question: 'Can you work with an existing Shopify store?',
    answer:
      'Yes. I can improve or extend an existing store, such as new pages, layout changes or theme customisation.',
    relatedRoute: '/services/shopify-development/',
  },
  {
    id: 'faq-ui-ux-diff',
    category: 'Frontend & UI/UX',
    question: 'What is the difference between UI and UX design?',
    answer:
      'UX design is about how a website works and flows for the user. UI design is how it looks. Good websites need both to work together.',
    relatedRoute: '/services/ui-ux-design/',
  },
  {
    id: 'faq-prototype',
    category: 'Frontend & UI/UX',
    question: 'Will I get a prototype before development starts?',
    answer:
      'Yes. I can provide wireframes and a clickable prototype so you can review the experience before anything is built.',
    relatedRoute: '/services/ui-ux-design/',
  },
  {
    id: 'faq-mobile-first',
    category: 'Frontend & UI/UX',
    question: 'Do you test responsive websites on real screen sizes?',
    answer:
      'Yes. I check layouts across common phone, tablet, and desktop screen sizes and browsers before launch to ensure clean mobile usability.',
    relatedRoute: '/services/responsive-design/',
  },
  {
    id: 'faq-seo',
    category: 'Frontend & UI/UX',
    question: 'Will my website be SEO friendly?',
    answer:
      'Yes. I use semantic HTML, fast-loading pages, clean URLs, proper page titles and descriptions, and structured data so search engines can understand your site.',
    relatedRoute: '/services/web-development/',
  },
  {
    id: 'faq-timeline',
    category: 'Services & Collaboration',
    question: 'How long does a website take to build?',
    answer:
      'It depends on the number of pages and features. A focused business website usually takes a few weeks, while larger platforms take longer. I confirm a timeline once I understand your requirements.',
    relatedRoute: '/contact/',
  },
  {
    id: 'faq-how-to-start',
    category: 'Services & Collaboration',
    question: 'How do we get started on a project?',
    answer:
      "Send a short brief through the contact form with what you need, your timeline and any reference websites you like. I'll reply with questions or a proposed scope and next steps.",
    relatedRoute: '/contact/',
  },
];
