export const BLOG_CATEGORIES = [
  'WordPress Engineering',
  'Frontend Development',
  'JavaScript & React',
  'Web Design & UI/UX',
  'Website Performance',
  'SEO & Optimization',
  'Developer Tools',
  'Tutorials & Guides',
  'Developer Journey',
  'Experiments & Discoveries',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    language: string;
    filename: string;
    snippet: string;
  };
  callout?: {
    label: string;
    text: string;
  };
}

export interface BlogArticleData {
  slug: string;
  journalCode: string;
  title: string;
  subtitle: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  featured?: boolean;
  editorialStatus: 'SAMPLE EDITORIAL GUIDE';
  accentColor: string;
  coverVariant: 'orbital-core' | 'deep-field' | 'telemetry-grid' | 'solar-array' | 'horizon-scan' | 'lunar-relay' | 'star-chart';
  excerpt: string;
  sections: BlogSection[];
}

export const BLOG_ARTICLES: BlogArticleData[] = [
  {
    slug: 'wordpress-vs-custom-frontend-builds',
    journalCode: 'DSJ-001 · ARCHITECTURE',
    title: 'WordPress with Elementor or a Custom HTML, CSS & JS Build?',
    subtitle: 'Choosing the right spacecraft hull between client self-service CMS editing and lean bespoke front-end engineering.',
    category: 'WordPress Engineering',
    tags: ['WordPress', 'Elementor', 'HTML5', 'Architecture'],
    publishedAt: '2026-11-18',
    readingTime: '6 min read',
    featured: true,
    editorialStatus: 'SAMPLE EDITORIAL GUIDE',
    accentColor: '#8CCBFF',
    coverVariant: 'orbital-core',
    excerpt:
      'A practical engineering comparison for growing teams deciding between a manageable WordPress CMS build and a lean custom front-end architecture.',
    sections: [
      {
        id: 'mission-criteria',
        heading: 'Start with Who Operates the Website After Launch',
        paragraphs: [
          'Technical stack choices fail most often when they ignore the day-two operator. If a marketing or clinical team needs to publish new service pages, swap seasonal banners, or edit FAQ entries every week without touching code, WordPress paired with clean Elementor components wins on operational velocity.',
          'Conversely, when a brand flagship has a focused set of pages, strict Core Web Vitals budgets, or interactive workflows that rarely require layout editing, a custom HTML, CSS, and JavaScript (or React) build removes plugin overhead completely.',
        ],
        bullets: [
          'Choose WordPress + structured templates when non-technical teams publish pages or listings frequently.',
          'Choose a custom frontend build when asset weight, custom interactions, and zero-plugin maintenance matter most.',
          'Avoid installing heavy multi-purpose page builder addons when clean native CSS grids solve the layout.',
        ],
      },
      {
        id: 'keeping-wordpress-lean',
        heading: 'Keeping WordPress Builds Predictable and Fast',
        paragraphs: [
          'WordPress itself is rarely the bottleneck; unrestrained plugin stacking and nested layout containers are. Defining global typography tokens, consistent container widths, and minimal third-party scripts keeps Elementor sites crisp across mobile viewports.',
        ],
        code: {
          language: 'css',
          filename: 'global-layout-tokens.css',
          snippet: `:root {
  --container-width: min(1240px, 92vw);
  --space-section: clamp(3.5rem, 6vw, 6.5rem);
  --type-display: clamp(2rem, 4.2vw, 3.75rem);
}

.page-section {
  padding-block: var(--space-section);
}`,
        },
      },
      {
        id: 'decision-checklist',
        heading: 'Pre-Build Architecture Checklist',
        paragraphs: [
          'Before committing to either architecture, audit content update frequency, multi-language requirements, third-party form integrations, and long-term maintenance ownership.',
        ],
        callout: {
          label: 'MISSION BRIEFING',
          text: 'Need help picking the right platform for your business site? Review the CMS Development or Web Development service specs.',
        },
      },
    ],
  },
  {
    slug: 'bilingual-multi-currency-shopify-uae',
    journalCode: 'DSJ-002 · E-COMMERCE',
    title: 'Engineering Bilingual & Multi-Currency Shopify Stores for GCC Regions',
    subtitle: 'Architectural notes on English/Arabic RTL typography, AED/QAR/SAR/USD currency switching, and clean collection hierarchies.',
    category: 'Web Design & UI/UX',
    tags: ['Shopify', 'Multi-Language', 'RTL', 'E-commerce'],
    publishedAt: '2026-11-04',
    readingTime: '7 min read',
    editorialStatus: 'SAMPLE EDITORIAL GUIDE',
    accentColor: '#FC3D21',
    coverVariant: 'solar-array',
    excerpt:
      'Practical considerations for structuring bilingual English and Arabic Shopify storefronts with multi-currency pricing across UAE and GCC markets.',
    sections: [
      {
        id: 'rtl-layout-discipline',
        heading: 'Designing for Bidirectional Layout Symmetry (LTR & RTL)',
        paragraphs: [
          'Supporting both English and Arabic on Shopify means more than translating product titles. Directional margins, navigation drawers, breadcrumb chevrons, and carousel controls all need logical CSS properties so flipping dir="rtl" preserves visual balance.',
        ],
        code: {
          language: 'css',
          filename: 'logical-spacing.css',
          snippet: `.collection-card__meta {
  display: flex;
  justify-content: space-between;
  padding-inline-start: 1rem;
  border-inline-start: 2px solid var(--accent-brand);
  text-align: start;
}`,
        },
      },
      {
        id: 'currency-clarity',
        heading: 'Regional Currency Clarity Without Checkout Friction',
        paragraphs: [
          'Shoppers across the UAE, Qatar, Saudi Arabia, and international destinations expect immediate price clarity in AED, QAR, SAR, or USD. Keep the currency selector accessible in the persistent header without obscuring primary product actions.',
        ],
        bullets: [
          'Verify Arabic font legibility at both mobile product-card and checkout summary sizes.',
          'Keep collection taxonomies consistent across both language trees so filters stay predictable.',
          'Test cart drawer updates after switching currency and locale.',
        ],
      },
    ],
  },
  {
    slug: 'speed-up-shopify-store-core-web-vitals',
    journalCode: 'DSJ-003 · TELEMETRY',
    title: 'Reducing Payload Drag: Improving Shopify Core Web Vitals',
    subtitle: 'Practical steps to eliminate layout shift, trim unused app scripts, and keep mobile product pages responsive.',
    category: 'Website Performance',
    tags: ['Shopify', 'Performance', 'Core Web Vitals', 'Images'],
    publishedAt: '2026-10-21',
    readingTime: '5 min read',
    editorialStatus: 'SAMPLE EDITORIAL GUIDE',
    accentColor: '#5CE1E6',
    coverVariant: 'telemetry-grid',
    excerpt:
      'A disciplined performance checklist for storefront owners and developers looking to cut render-blocking scripts and stabilize mobile layouts.',
    sections: [
      {
        id: 'lcp-and-hero-media',
        heading: 'Prioritizing the Above-the-Fold Hero Asset',
        paragraphs: [
          'Large hero carousels often delay Largest Contentful Paint (LCP) when multiple high-resolution banners load eagerly on mobile. Reserve eager priority for the single primary hero image and apply lazy loading to secondary slides and collection thumbnails.',
        ],
        code: {
          language: 'html',
          filename: 'hero-image-priority.html',
          snippet: `<img
  src="/images/hero-banner.webp"
  alt="Featured seasonal collection"
  width="1600"
  height="900"
  fetchpriority="high"
  decoding="async"
/>`,
        },
      },
      {
        id: 'cls-prevention',
        heading: 'Eliminating Cumulative Layout Shift (CLS)',
        paragraphs: [
          'Always declare explicit aspect ratios or width and height attributes on product cards, announcement bars, and dynamically injected review badges so buyers never mis-tap a shifting Buy button.',
        ],
      },
    ],
  },
  {
    slug: 'information-architecture-before-code',
    journalCode: 'DSJ-004 · UX SYSTEMS',
    title: 'Information Architecture Before Code: Mapping Clear User Journeys',
    subtitle: 'Why sitemaps, page hierarchy, and plain-language navigation do more for conversion than decorative animations.',
    category: 'Web Design & UI/UX',
    tags: ['UI/UX', 'Information Architecture', 'Wireframes', 'Adobe XD'],
    publishedAt: '2026-10-08',
    readingTime: '5 min read',
    editorialStatus: 'SAMPLE EDITORIAL GUIDE',
    accentColor: '#8CCBFF',
    coverVariant: 'star-chart',
    excerpt:
      'How structured wireframing and clear service hierarchies turn complex multi-division companies into intuitive digital experiences.',
    sections: [
      {
        id: 'clarity-over-decoration',
        heading: 'Structure Answers Questions Before Visuals Impress',
        paragraphs: [
          'Enterprise visitors, healthcare patients, and parents researching schools share one habit: they scan headings and navigation labels within seconds to verify whether an organization solves their exact problem.',
          'Sketching user flows and low-fidelity wireframes in Adobe XD exposes missing decision steps early—before front-end templates are locked in.',
        ],
        bullets: [
          'Group offerings around visitor intent rather than internal company department names.',
          'Give every primary page a single unambiguous next action (inquiry, tour booking, or catalog browse).',
          'Validate mobile navigation depth so critical pages stay within one or two taps.',
        ],
      },
    ],
  },
  {
    slug: 'on-page-seo-checklist-small-business-website',
    journalCode: 'DSJ-005 · VISIBILITY',
    title: 'On-Page Technical SEO Checklist for Service & Business Websites',
    subtitle: 'Canonical URLs, clean heading hierarchies, JSON-LD structured data, and XML sitemaps without guesswork.',
    category: 'SEO & Optimization',
    tags: ['SEO', 'JSON-LD', 'HTML5', 'Sitemap'],
    publishedAt: '2026-09-25',
    readingTime: '6 min read',
    editorialStatus: 'SAMPLE EDITORIAL GUIDE',
    accentColor: '#5CE1E6',
    coverVariant: 'horizon-scan',
    excerpt:
      'Essential technical SEO hygiene every custom, WordPress, and React site should ship with from day one.',
    sections: [
      {
        id: 'canonical-and-meta',
        heading: 'One Canonical URL Per Page, Zero Template Placeholders',
        paragraphs: [
          'Every route needs a unique title, a specific meta description, and a resolved absolute canonical URL. Unreplaced template placeholders or duplicate trailing-slash routes dilute search indexing.',
        ],
        code: {
          language: 'json',
          filename: 'service-schema.json',
          snippet: `{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Dheeraj Kumar — Web Development",
  "areaServed": ["Bengaluru", "India", "Australia", "UAE"],
  "serviceType": ["Web Development", "Shopify Development", "UI/UX Design"]
}`,
        },
      },
      {
        id: 'semantic-headings',
        heading: 'Semantic Landmarks and Clean Heading Levels',
        paragraphs: [
          'Use one descriptive H1 per page, follow a logical H2 → H3 outline, and provide descriptive alt text for project previews and photography.',
        ],
      },
    ],
  },
  {
    slug: 'responsive-ergonomics-real-devices',
    journalCode: 'DSJ-006 · FRONTEND',
    title: 'Responsive Ergonomics: Fluid Typography, Tap Targets & Accessible Forms',
    subtitle: 'Building interfaces that hold their precision from 360px phones up to ultra-wide monitors.',
    category: 'Frontend Development',
    tags: ['CSS3', 'Responsive Design', 'Accessibility', 'Mobile'],
    publishedAt: '2026-09-10',
    readingTime: '5 min read',
    editorialStatus: 'SAMPLE EDITORIAL GUIDE',
    accentColor: '#8CCBFF',
    coverVariant: 'lunar-relay',
    excerpt:
      'Practical CSS clamp scales, 44px touch target discipline, and keyboard-accessible modal & form patterns.',
    sections: [
      {
        id: 'fluid-clamp-scales',
        heading: 'Replacing Brittle Breakpoint Jumps with CSS clamp()',
        paragraphs: [
          'Instead of abruptly snapping font sizes across five media queries, fluid clamp() expressions scale headings and section padding smoothly across every viewport width.',
        ],
        code: {
          language: 'css',
          filename: 'fluid-type.css',
          snippet: `.hero-heading {
  font-size: clamp(2.1rem, 4.6vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: -0.025em;
}

.tap-target {
  min-width: 44px;
  min-height: 44px;
}`,
        },
      },
      {
        id: 'reduced-motion-respect',
        heading: 'Honoring Reduced-Motion Preferences by Default',
        paragraphs: [
          'Space-inspired transitions and scroll choreography should elevate storytelling without causing vestibular discomfort. Always respect prefers-reduced-motion: reduce in both CSS and JavaScript animation timelines.',
        ],
      },
    ],
  },
  {
    slug: 'accessible-interactive-components-react-js',
    journalCode: 'DSJ-007 · ENGINEERING',
    title: 'Keyboard-First Navigation, Focus Traps & Escape Handling in Interactive Web Apps',
    subtitle: 'Engineering overlays, filterable archives, and custom navigation panels that remain effortless for keyboard and screen-reader users.',
    category: 'JavaScript & React',
    tags: ['React', 'JavaScript', 'Accessibility', 'Tutorials'],
    publishedAt: '2026-08-29',
    readingTime: '6 min read',
    editorialStatus: 'SAMPLE EDITORIAL GUIDE',
    accentColor: '#FC3D21',
    coverVariant: 'deep-field',
    excerpt:
      'How to wire Escape-key dismissal, focus restoration, ARIA states, and clean browser history synchronization into interactive overlays.',
    sections: [
      {
        id: 'focus-restoration',
        heading: 'Restore Focus When Any Overlay Closes',
        paragraphs: [
          'Whenever a user opens a full-screen navigation map or project briefing modal, store the triggering element reference, move focus cleanly inside the dialog, and return focus to the trigger when closing via Escape or close button.',
        ],
        code: {
          language: 'typescript',
          filename: 'useEscapeClose.ts',
          snippet: `useEffect(() => {
  if (!isOpen) return;
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };
  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}, [isOpen, onClose]);`,
        },
      },
      {
        id: 'history-sync',
        heading: 'Keep Custom Navigation Synchronized with Browser History',
        paragraphs: [
          'Rich interactive navigation should never break native back/forward buttons or deep links. Update window.history via pushState and listen for popstate so every route remains bookmarkable.',
        ],
      },
    ],
  },
];
