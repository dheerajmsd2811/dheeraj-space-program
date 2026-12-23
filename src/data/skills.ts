export interface SkillSpec {
  id: string;
  name: string;
  subsystemId: string;
  status: 'OPERATIONAL' | 'CORE PRODUCTION' | 'VERIFIED WORKFLOW';
  summary: string;
  applications: string[];
}

export interface SkillSubsystem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  role: string;
  summary: string;
  diagramNode: { x: number; y: number };
  skills: SkillSpec[];
}

export const SKILL_SUBSYSTEMS: SkillSubsystem[] = [
  {
    id: 'frontend',
    code: 'SYS-01 · FE',
    title: 'Frontend Systems',
    shortTitle: 'Frontend',
    role: 'Structural Hull & Interface Propulsion',
    summary:
      'Semantic markup, fluid typography, interactive UI components, and cross-device QA tested across desktop, tablet, and mobile viewports.',
    diagramNode: { x: 180, y: 120 },
    skills: [
      {
        id: 'html5',
        name: 'HTML5',
        subsystemId: 'frontend',
        status: 'CORE PRODUCTION',
        summary: 'Semantic document landmarks, accessible form structure, and clean heading hierarchy for SEO and screen readers.',
        applications: ['Semantic Landmarks', 'ARIA & Accessibility', 'SEO Metadata'],
      },
      {
        id: 'css3',
        name: 'CSS3 & Fluid Grids',
        subsystemId: 'frontend',
        status: 'CORE PRODUCTION',
        summary: 'Responsive layout systems, fluid typography, custom motion transitions, and precision grid architecture.',
        applications: ['Responsive Grids', 'Fluid Typography', 'Custom Animations'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        subsystemId: 'frontend',
        status: 'CORE PRODUCTION',
        summary: 'Interactive tabs, live filtering, accessible modals, form workflows, and lightweight DOM architecture.',
        applications: ['Interactive Components', 'Form Workflows', 'Client Filtering'],
      },
      {
        id: 'bootstrap',
        name: 'Bootstrap',
        subsystemId: 'frontend',
        status: 'OPERATIONAL',
        summary: 'Rapid responsive grid scaffolding and consistent component implementation across client web builds.',
        applications: ['Responsive Scaffolding', 'Cross-Browser Layout'],
      },
      {
        id: 'react-ts',
        name: 'React & TypeScript',
        subsystemId: 'frontend',
        status: 'OPERATIONAL',
        summary: 'Component-driven UI architecture, typed state management, and modern SPA engineering.',
        applications: ['Component Systems', 'Type-Safe Data Models', 'Interactive UI'],
      },
      {
        id: 'responsive-qa',
        name: 'Cross-Device QA',
        subsystemId: 'frontend',
        status: 'VERIFIED WORKFLOW',
        summary: 'Touch ergonomics, mobile navigation ergonomics, and real-viewport verification before production launch.',
        applications: ['Mobile-First Layouts', 'Touch Targets', 'Viewport Testing'],
      },
    ],
  },
  {
    id: 'wordpress',
    code: 'SYS-02 · CMS',
    title: 'WordPress & CMS Engineering',
    shortTitle: 'WordPress & CMS',
    role: 'Modular Payload & Content Command',
    summary:
      'Tailored WordPress websites, custom Elementor layouts, and intuitive CMS handovers built so client teams can manage content independently.',
    diagramNode: { x: 460, y: 95 },
    skills: [
      {
        id: 'wordpress',
        name: 'WordPress',
        subsystemId: 'wordpress',
        status: 'CORE PRODUCTION',
        summary: 'End-to-end WordPress website architecture for real estate, healthcare, retail, and corporate platforms.',
        applications: ['Corporate Sites', 'Healthcare Portals', 'Real Estate Showcases'],
      },
      {
        id: 'elementor',
        name: 'Elementor',
        subsystemId: 'wordpress',
        status: 'CORE PRODUCTION',
        summary: 'Custom, conversion-focused Elementor page systems engineered for visual consistency and easy team editing.',
        applications: ['Custom Layouts', 'Reusable Sections', 'Responsive Breakpoints'],
      },
      {
        id: 'custom-themes',
        name: 'Custom Theme Builds & Customization',
        subsystemId: 'wordpress',
        status: 'OPERATIONAL',
        summary: 'Tailoring and structuring WordPress themes to match approved UI/UX designs without bloat.',
        applications: ['Theme Customization', 'Bespoke Page Templates', 'Design Fidelity'],
      },
      {
        id: 'cms-handover',
        name: 'CMS Handover & Maintenance',
        subsystemId: 'wordpress',
        status: 'VERIFIED WORKFLOW',
        summary: 'Clean content workflows, training guidance, plugin maintenance, and routine updates post-launch.',
        applications: ['Client Training', 'Content Updates', 'Plugin Maintenance'],
      },
    ],
  },
  {
    id: 'shopify',
    code: 'SYS-03 · COM',
    title: 'Shopify & E-Commerce',
    shortTitle: 'Shopify',
    role: 'Commercial Cargo & Global Checkout',
    summary:
      'End-to-end Shopify storefronts and custom themes built for product discovery, bilingual RTL support, and multi-currency conversion.',
    diagramNode: { x: 460, y: 245 },
    skills: [
      {
        id: 'shopify-core',
        name: 'Shopify Storefronts',
        subsystemId: 'shopify',
        status: 'CORE PRODUCTION',
        summary: 'Full Shopify store architecture from brand storytelling pages to streamlined product and cart flows.',
        applications: ['Store Setup & Launch', 'Product & Collection Pages', 'Brand Storytelling'],
      },
      {
        id: 'shopify-themes',
        name: 'Custom Shopify Themes',
        subsystemId: 'shopify',
        status: 'CORE PRODUCTION',
        summary: 'Translating bespoke brand designs into responsive, conversion-oriented Shopify themes.',
        applications: ['Theme Customization', 'Custom Sections', 'Editorial Merchandising'],
      },
      {
        id: 'multi-lang',
        name: 'Multi-Language & Multi-Currency',
        subsystemId: 'shopify',
        status: 'VERIFIED WORKFLOW',
        summary: 'Bilingual English and Arabic store experiences with regional currency pricing (AED, QAR, SAR, USD).',
        applications: ['EN / AR Localization', 'Multi-Currency Pricing', 'GCC E-Commerce'],
      },
    ],
  },
  {
    id: 'uiux',
    code: 'SYS-04 · UX',
    title: 'UI/UX & Visual Systems',
    shortTitle: 'UI/UX Design',
    role: 'Navigation Optics & Cabin Ergonomics',
    summary:
      'Information architecture, user flows, wireframes, and visual hierarchy designed intentionally before writing production code.',
    diagramNode: { x: 180, y: 265 },
    skills: [
      {
        id: 'ui-ux-design',
        name: 'UI/UX Design',
        subsystemId: 'uiux',
        status: 'CORE PRODUCTION',
        summary: 'Human-centered interface systems balancing clear visual hierarchy with intuitive navigation.',
        applications: ['User Flows', 'Information Architecture', 'Visual Hierarchy'],
      },
      {
        id: 'adobe-xd',
        name: 'Adobe XD',
        subsystemId: 'uiux',
        status: 'CORE PRODUCTION',
        summary: 'Clickable wireframes, interactive prototypes, and high-fidelity UI screens ready for review before build.',
        applications: ['Wireframes', 'Clickable Prototypes', 'Design Specs'],
      },
      {
        id: 'adobe-photoshop',
        name: 'Adobe Photoshop',
        subsystemId: 'uiux',
        status: 'OPERATIONAL',
        summary: 'Visual asset preparation, image optimization, and brand imagery refinement for web delivery.',
        applications: ['Asset Preparation', 'Visual Composing', 'Web Graphics'],
      },
      {
        id: 'accessibility',
        name: 'Accessible Interface Design',
        subsystemId: 'uiux',
        status: 'VERIFIED WORKFLOW',
        summary: 'Readable typography, high-contrast palettes, and clear contact pathways for healthcare and community services.',
        applications: ['Readable Hierarchy', 'Keyboard Focus', 'Inclusive Forms'],
      },
    ],
  },
  {
    id: 'workflow',
    code: 'SYS-05 · OPS',
    title: 'Engineering Workflow & Telemetry',
    shortTitle: 'Workflow & SEO',
    role: 'Mission Assurance, Speed & Security',
    summary:
      'Technical on-page SEO, structured data, speed optimization, security hardening, and dependable uptime management.',
    diagramNode: { x: 320, y: 185 },
    skills: [
      {
        id: 'on-page-seo',
        name: 'On-Page SEO & Structured Data',
        subsystemId: 'workflow',
        status: 'VERIFIED WORKFLOW',
        summary: 'Clean URLs, metadata, semantic headings, sitemaps, and Schema.org JSON-LD implementation.',
        applications: ['Meta & Canonical Tags', 'JSON-LD Schema', 'Sitemap & Robots'],
      },
      {
        id: 'speed-checks',
        name: 'Speed & Core Web Vitals Checks',
        subsystemId: 'workflow',
        status: 'VERIFIED WORKFLOW',
        summary: 'Lighter layouts, optimized image delivery, and performance audits for responsive loading.',
        applications: ['Asset Optimization', 'Layout Stability', 'Lighter Builds'],
      },
      {
        id: 'security-backups',
        name: 'Website Security & Backups',
        subsystemId: 'workflow',
        status: 'VERIFIED WORKFLOW',
        summary: 'Routine security checks, reliable backups, uptime monitoring, and ongoing site maintenance.',
        applications: ['Uptime & Backups', 'Security Hardening', 'Site Recovery'],
      },
    ],
  },
];
