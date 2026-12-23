export interface EducationRecord {
  id: string;
  code: string;
  type: 'DEGREE' | 'DISCIPLINE FOUNDATION';
  title: string;
  institution: string;
  period: string;
  summary: string;
  pillars: string[];
}

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: 'bsc-ux-design-dev',
    code: 'ACAD-01 · DEGREE',
    type: 'DEGREE',
    title: 'Bachelor of Science (BSc UX Design & Development)',
    institution: 'University Education',
    period: 'Undergraduate Degree',
    summary:
      'Formal foundation in user experience design, visual systems, interface prototyping, and web engineering.',
    pillars: [
      'User Experience Design & Research Principles',
      'Visual Systems & Typography Hierarchy',
      'Interface Prototyping & Wireframing',
      'Frontend Web Engineering Fundamentals',
    ],
  },
];

export const CONTINUOUS_DISCIPLINES = [
  {
    code: 'TRACK-01',
    title: 'UI/UX & Visual Systems',
    summary: 'Information architecture, wireframes, and visual hierarchy designed before code.',
    tools: ['UI/UX Design', 'Adobe XD', 'Adobe Photoshop', 'Responsive Grids'],
  },
  {
    code: 'TRACK-02',
    title: 'Shopify & CMS Engineering',
    summary: 'Shopify storefronts, custom themes, and intuitive content editing so teams can run their own sites.',
    tools: ['Shopify', 'WordPress', 'On-Page SEO', 'CMS Handoff'],
  },
  {
    code: 'TRACK-03',
    title: 'Frontend Engineering',
    summary: 'Semantic markup, fluid typography, interactive UI components, and cross-device QA.',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  },
];
