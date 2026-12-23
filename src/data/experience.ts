export interface ExperiencePhase {
  id: string;
  phaseCode: string;
  period: string;
  status: 'ACTIVE MISSION' | 'COMPLETED MISSION';
  role: string;
  company: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const EXPERIENCE_PHASES: ExperiencePhase[] = [
  {
    id: 'bova-technologies',
    phaseCode: 'PHASE 04 · CURRENT',
    period: '2026 – Present',
    status: 'ACTIVE MISSION',
    role: 'Web Developer',
    company: 'Bova Technologies (KlipIt)',
    location: 'Bengaluru, India',
    summary:
      'Building and shipping web experiences for KlipIt, with a focus on clean, responsive interfaces and reliable performance.',
    responsibilities: [
      'Architecting and shipping responsive web interfaces for KlipIt.',
      'Focusing on front-end reliability, clean layout systems, and production performance.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Frontend Engineering'],
  },
  {
    id: 'shopamarketing',
    phaseCode: 'PHASE 03 · 2023–2025',
    period: '2023 – 2025',
    status: 'COMPLETED MISSION',
    role: 'WordPress Developer',
    company: 'Shopamarketing',
    location: 'Remote / Agency Team',
    summary:
      'Built and maintained conversion-focused WordPress websites, custom Elementor layouts, and responsive client experiences.',
    responsibilities: [
      'Developed and maintained conversion-oriented WordPress websites for diverse client verticals.',
      'Engineered custom Elementor layout systems and reusable page structures.',
      'Delivered responsive QA, speed improvements, and intuitive CMS handovers.',
    ],
    technologies: ['WordPress', 'Elementor', 'Responsive Design', 'On-Page SEO', 'CMS Maintenance'],
  },
  {
    id: 'buzzzcraft',
    phaseCode: 'PHASE 02 · 2022–2023',
    period: '2022 – 2023',
    status: 'COMPLETED MISSION',
    role: 'Web Developer',
    company: 'Buzzzcraft',
    location: 'Agency Team',
    summary:
      'Designed and developed user-friendly, visually engaging brand platforms aligned with client business goals.',
    responsibilities: [
      'Transformed brand concepts into user-friendly, visually engaging websites.',
      'Balanced visual storytelling with practical cross-device usability and timely delivery.',
    ],
    technologies: ['UI/UX Design', 'HTML5', 'CSS3', 'JavaScript', 'WordPress'],
  },
  {
    id: 'brandshark',
    phaseCode: 'PHASE 01 · 2021–2022',
    period: '2021 – 2022',
    status: 'COMPLETED MISSION',
    role: 'Web Developer',
    company: 'Brandshark',
    location: 'Agency Team',
    summary:
      'Delivered front-end web interfaces, UI/UX enhancements, and responsive layouts across client projects.',
    responsibilities: [
      'Implemented front-end web interfaces across multi-industry client engagements.',
      'Applied UI/UX enhancements and responsive layout refinements across screen sizes.',
    ],
    technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'UI/UX Enhancements'],
  },
];
