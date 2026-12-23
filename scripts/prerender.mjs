import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://dheeraj-the-developer.vercel.app').replace(/\/$/, '');
const distDir = path.resolve(process.cwd(), 'dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Preserve a clean SPA fallback shell for Vercel rewrite
fs.writeFileSync(path.join(distDir, 'app-shell.html'), templateHtml, 'utf8');

const ROUTES = [
  {
    route: '/',
    title: 'DHEERAJ — The Developer Space Program | Web, WordPress & Shopify Developer',
    description:
      'Dheeraj Kumar — Bangalore-based WordPress, Frontend, Shopify, and UI/UX Web Developer with 5+ years of experience and 100+ live client websites.',
  },
  {
    route: '/about/',
    title: 'About Dheeraj Kumar | Astronaut Mission Profile — Developer Space Program',
    description:
      "I'm Dheeraj Kumar — a Bangalore-based Web Developer & UI/UX Designer turning complex business ideas into clear, dependable websites.",
  },
  {
    route: '/skills/',
    title: 'Spacecraft Systems (Skills) | WordPress, Shopify, Frontend & UI/UX — Dheeraj Kumar',
    description:
      'Verified technical capabilities across Frontend Systems, WordPress & Elementor Engineering, Shopify E-Commerce, UI/UX Design, and On-Page SEO.',
  },
  {
    route: '/projects/',
    title: 'Mission Archives (Projects) — 12 Shipped Websites & Shopify Stores | Dheeraj Kumar',
    description:
      'Explore 12 archived websites and Shopify storefronts delivered across India, Australia, and the UAE.',
  },
  {
    route: '/experience/',
    title: 'Mission History (Experience) — 5+ Years in Web & WordPress Engineering | Dheeraj Kumar',
    description: 'Career timeline across Bova Technologies (KlipIt), Shopamarketing, Buzzzcraft, and Brandshark.',
  },
  {
    route: '/education/',
    title: 'Space Academy (Education) — BSc UX Design & Development | Dheeraj Kumar',
    description: 'Academic foundation in UX Design & Development and core engineering disciplines.',
  },
  {
    route: '/testimonials/',
    title: 'Mission Control Recognition (Testimonials) | Dheeraj Kumar',
    description: 'Verified client and teammate endorsements from Buzzzcraft, Shopamarketing, and ABC Tech Solutions.',
  },
  {
    route: '/services/',
    title: 'Web Design & Development Services in Bangalore | Dheeraj Kumar',
    description:
      'UI/UX Design, Web Development, Shopify Development, Responsive Design, CMS Development, and Website Management.',
  },
  {
    route: '/services/ui-ux-design/',
    title: 'UI/UX Design Services in Bangalore | Dheeraj Kumar',
    description: 'User-centered wireframes, interface systems, and Adobe XD prototypes crafted to guide visitors effortlessly.',
  },
  {
    route: '/services/web-development/',
    title: 'Web Development Services in Bangalore | Dheeraj Kumar',
    description: 'Custom websites and corporate platforms engineered with clean semantic HTML5, CSS3, and JavaScript.',
  },
  {
    route: '/services/shopify-development/',
    title: 'Shopify Developer in Bangalore — Store & Theme Development | Dheeraj Kumar',
    description: 'End-to-end Shopify stores, custom themes, bilingual EN/AR storefronts, and multi-currency e-commerce.',
  },
  {
    route: '/services/responsive-design/',
    title: 'Responsive Web Design Services | Dheeraj Kumar',
    description: 'Fluid, mobile-first layouts tested across desktops, tablets, and smartphones.',
  },
  {
    route: '/services/cms-development/',
    title: 'WordPress & CMS Development in Bangalore | Dheeraj Kumar',
    description: 'Conversion-focused WordPress and Elementor websites built for speed, SEO, and effortless team editing.',
  },
  {
    route: '/services/website-management/',
    title: 'Website Maintenance & Management Services | Dheeraj Kumar',
    description: 'Ongoing content updates, plugin maintenance, scheduled backups, security checks, and speed monitoring.',
  },
  {
    route: '/freelance-web-developer-bangalore/',
    title: 'Hire a Freelance Web Developer in Bangalore | Dheeraj Kumar',
    description: 'Direct freelance web, WordPress, Shopify, and UI/UX collaboration in Bengaluru.',
  },
  {
    route: '/freelance-web-developer-india/',
    title: 'Hire a Freelance Web Developer in India | Dheeraj Kumar',
    description: 'Remote freelance web, WordPress, and Shopify engineering across India, Australia, and the UAE.',
  },
  {
    route: '/blog/',
    title: 'The Deep Space Journal — Web Engineering & UX Publications | Dheeraj Kumar',
    description: 'Discoveries, experiments, technical insights, and ideas from the frontier of web development.',
  },
  {
    route: '/faq/',
    title: 'Mission Support (FAQ) — Web, WordPress & Shopify Answers | Dheeraj Kumar',
    description: 'Answers to common questions about WordPress, Shopify, UI/UX design, timelines, and maintenance.',
  },
  {
    route: '/contact/',
    title: 'Deep Space Communications (Contact) — Hire Dheeraj Kumar | Bengaluru',
    description: 'Contact Dheeraj Kumar for WordPress, Shopify, UI/UX design, or custom frontend web development.',
  },
];

const PROJECT_SLUGS = [
  'oud-alfaisal',
  'house-of-favola',
  'fifth-designs',
  'sbl-corp',
  'the-estates',
  'maharshi',
  'firststage',
  'rs-dental-group',
  'rolys-mobiles',
  '1-heart-care',
  'beginnings-early-learners',
  'complete-care-support',
];

const BLOG_META = [
  {
    slug: 'wordpress-vs-custom-frontend-builds',
    title: 'WordPress with Elementor or a Custom HTML, CSS & JS Build? | The Deep Space Journal',
    description: 'Choosing between client self-service WordPress CMS editing and lean bespoke front-end engineering.',
    date: '2026-11-18',
  },
  {
    slug: 'bilingual-multi-currency-shopify-uae',
    title: 'Engineering Bilingual & Multi-Currency Shopify Stores for GCC Regions | The Deep Space Journal',
    description: 'Notes on English/Arabic RTL typography and AED/QAR/SAR/USD currency switching.',
    date: '2026-11-04',
  },
  {
    slug: 'speed-up-shopify-store-core-web-vitals',
    title: 'Reducing Payload Drag: Improving Shopify Core Web Vitals | The Deep Space Journal',
    description: 'Practical steps to eliminate layout shift and keep mobile product pages responsive.',
    date: '2026-10-21',
  },
  {
    slug: 'information-architecture-before-code',
    title: 'Information Architecture Before Code: Mapping Clear User Journeys | The Deep Space Journal',
    description: 'Why sitemaps and page hierarchy do more for conversion than decorative animations.',
    date: '2026-10-08',
  },
  {
    slug: 'on-page-seo-checklist-small-business-website',
    title: 'On-Page Technical SEO Checklist for Service & Business Websites | The Deep Space Journal',
    description: 'Canonical URLs, semantic headings, JSON-LD structured data, and XML sitemaps.',
    date: '2026-09-25',
  },
  {
    slug: 'responsive-ergonomics-real-devices',
    title: 'Responsive Ergonomics: Fluid Typography, Tap Targets & Accessible Forms | The Deep Space Journal',
    description: 'CSS clamp scales, 44px touch targets, and keyboard-accessible interactive patterns.',
    date: '2026-09-10',
  },
  {
    slug: 'accessible-interactive-components-react-js',
    title: 'Keyboard-First Navigation, Focus Traps & Escape Handling in Interactive Web Apps | The Deep Space Journal',
    description: 'Wiring Escape dismissal, focus restoration, and history synchronization cleanly.',
    date: '2026-08-29',
  },
];

for (const slug of PROJECT_SLUGS) {
  ROUTES.push({
    route: `/projects/${slug}/`,
    title: `${slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} — Mission Case Study | Dheeraj Kumar`,
    description: 'Detailed mission archive briefing from Dheeraj Kumar’s web engineering portfolio.',
  });
}

for (const post of BLOG_META) {
  ROUTES.push({
    route: `/blog/${post.slug}/`,
    title: post.title,
    description: post.description,
  });
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const entry of ROUTES) {
  const canonical = `${SITE_URL}${entry.route}`;
  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(entry.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeAttr(entry.description)}" />`
    )
    .replace(
      '</head>',
      `  <link rel="canonical" href="${canonical}" />\n  <meta property="og:title" content="${escapeAttr(
        entry.title
      )}" />\n  <meta property="og:description" content="${escapeAttr(
        entry.description
      )}" />\n  <meta property="og:url" content="${canonical}" />\n  <meta property="og:image" content="${SITE_URL}/images/og-cover.jpg" />\n</head>`
    );

  if (entry.route === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
  } else {
    const outDir = path.join(distDir, entry.route.replace(/^\/|\/$/g, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
}

// Generate sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${SITE_URL}${r.route}</loc>
    <lastmod>${today}</lastmod>
  </url>`
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

// Generate rss.xml for The Deep Space Journal
const rssXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>The Deep Space Journal — Dheeraj Kumar</title>
    <link>${SITE_URL}/blog/</link>
    <description>Discoveries, experiments, technical insights, and ideas from the frontier of web development.</description>
    <language>en</language>
${BLOG_META.map(
  (post) => `    <item>
      <title>${escapeAttr(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}/</link>
      <guid>${SITE_URL}/blog/${post.slug}/</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeAttr(post.description)}</description>
    </item>`
).join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');

console.log(`Prerendered ${ROUTES.length} routes, sitemap.xml, robots.txt, and rss.xml into dist/.`);
