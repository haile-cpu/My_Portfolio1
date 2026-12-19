export interface EditableStat {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  valueProposition: string;
  deliverables: string[];
  iconName: 'layout' | 'code' | 'layers' | 'chart';
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  focusPoints: string[];
}

export interface ContactChannel {
  id: 'email' | 'linkedin' | 'github' | 'whatsapp';
  label: string;
  displayValue: string;
  href: string | null;
  placeholderHint: string;
}

export const SITE_PROFILE = {
  name: 'Haile Mariam',
  monogram: 'HM',
  roleLine: 'Software Developer · AI-Assisted Engineer · Creative Technologist',
  positioning:
    'I build modern digital experiences, responsive websites, and intelligent web applications that turn ideas into practical solutions.',
  availabilityText: 'Available for freelance projects',
  heroHeadlineStart: 'Building',
  heroHeadlineHighlightOne: 'Digital Experiences',
  heroHeadlineMiddle: 'That',
  heroHeadlineHighlightTwo: 'Move Ideas Forward.',
  heroSupporting:
    "I'm Haile Mariam, a software developer passionate about building modern websites, intuitive interfaces, and intelligent web applications.",
  aboutHeading: 'Beyond the Code.',
  aboutParagraphs: [
    'I am a software developer focused on frontend engineering, modern web technologies, and AI-assisted software development. My work centers on translating concepts into responsive, thoughtfully structured interfaces that feel fast, clear, and dependable across every screen size.',
    'Rather than chasing visual noise, I care about strong layout hierarchy, clean component architecture, and practical engineering choices—combining modern JavaScript and React workflows with AI-assisted iteration to move smoothly from early prototypes to polished web applications.',
  ],
  coreInterests: [
    'Building practical software solutions',
    'UI/UX design & visual systems',
    'Frontend engineering',
    'Artificial intelligence workflows',
    'Continuous learning & craft',
  ],
  // EDITABLE PLACEHOLDER STATISTICS:
  // Replace these values in src/data/profile.ts with your own details whenever ready.
  editableStats: [
    {
      id: 'stat-focus',
      label: 'Primary Focus',
      value: 'Frontend & AI',
      note: 'Modern web interfaces',
    },
    {
      id: 'stat-availability',
      label: 'Availability',
      value: 'Open',
      note: 'Freelance & collaborations',
    },
    {
      id: 'stat-location',
      label: 'Base / Timezone',
      value: '[Your City]',
      note: 'Editable in profile.ts',
    },
    {
      id: 'stat-response',
      label: 'Engagement Type',
      value: 'Remote',
      note: 'Global client ready',
    },
  ] as EditableStat[],
  // EDITABLE CONTACT DETAILS:
  // Replace the email address and social profile URLs below with your real links.
  contactEmail: 'haile.mariam@example.com',
  contactChannels: [
    {
      id: 'email',
      label: 'Email',
      displayValue: 'haile.mariam@example.com',
      href: 'mailto:haile.mariam@example.com',
      placeholderHint: 'Replace with your active email address in src/data/profile.ts',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/your-profile',
      href: null,
      placeholderHint: 'Add your real LinkedIn profile URL in src/data/profile.ts',
    },
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/your-username',
      href: null,
      placeholderHint: 'Add your real GitHub profile URL in src/data/profile.ts',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      displayValue: 'WhatsApp Direct Link',
      href: null,
      placeholderHint: 'Add your real https://wa.me/... link in src/data/profile.ts',
    },
  ] as ContactChannel[],
  cvConfig: {
    // Optional: set pdfUrl to '/cv/Haile-Mariam-CV.pdf' once you place a PDF in public/cv/
    pdfUrl: null as string | null,
    lastUpdatedPlaceholder: 'Editable Resume Template',
    summary:
      'Software developer specializing in modern frontend interfaces, responsive React web applications, and AI-assisted development workflows.',
  },
} as const;

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'landing-pages',
    number: '01',
    title: 'Landing Page Development',
    description:
      'Modern, responsive, conversion-focused landing pages crafted with clear messaging hierarchy and fast load performance.',
    valueProposition: 'Turn visitor attention into clear next steps without template clutter.',
    deliverables: ['Responsive layout architecture', 'Motion & scroll choreography', 'SEO-ready semantic markup'],
    iconName: 'layout',
  },
  {
    id: 'frontend-web',
    number: '02',
    title: 'Frontend Web Development',
    description:
      'Responsive and interactive websites engineered with modern HTML5, CSS3, JavaScript, React, and Vite best practices.',
    valueProposition: 'Maintainable component systems built for long-term clarity and speed.',
    deliverables: ['Modular React components', 'Cross-device responsiveness', 'Accessible keyboard & focus states'],
    iconName: 'code',
  },
  {
    id: 'saas-interfaces',
    number: '03',
    title: 'SaaS Interface Development',
    description:
      'Clean, professional interfaces for software products designed to make complex user flows intuitive and calm.',
    valueProposition: 'Reduce user friction with cohesive design systems and crisp interaction states.',
    deliverables: ['Design-system UI primitives', 'Interactive onboarding & forms', 'Consistent empty & error states'],
    iconName: 'layers',
  },
  {
    id: 'dashboard-ui',
    number: '04',
    title: 'Dashboard & Web Application UI',
    description:
      'Interactive dashboards and management interfaces structured around readable data views, filters, and crisp navigation.',
    valueProposition: 'Surface essential information cleanly across desktop and mobile viewports.',
    deliverables: ['Structured navigation & views', 'Interactive tables & filters', 'Polished micro-interactions'],
    iconName: 'chart',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    summary: 'Understand the problem and requirements.',
    detail:
      'Clarify core objectives, audience needs, key user journeys, and technical scope before writing a single line of code.',
    focusPoints: ['Project goals & user needs', 'Scope alignment & priorities', 'Technical feasibility check'],
  },
  {
    id: 'design',
    number: '02',
    title: 'Design',
    summary: 'Plan the interface and user experience.',
    detail:
      'Establish visual hierarchy, responsive grid structures, component states, and purposeful motion choreography.',
    focusPoints: ['Information architecture', 'Visual direction & typography', 'Interactive state mapping'],
  },
  {
    id: 'develop',
    number: '03',
    title: 'Develop',
    summary: 'Build the application with modern technologies.',
    detail:
      'Translate the design system into clean, reusable React components with smooth interactions and AI-assisted iteration speed.',
    focusPoints: ['Modular component architecture', 'Responsive CSS & motion', 'Clean, readable code structure'],
  },
  {
    id: 'test',
    number: '04',
    title: 'Test',
    summary: 'Verify responsiveness, accessibility, and functionality.',
    detail:
      'Audit keyboard navigation, color contrast, mobile breakpoints, reduced-motion behavior, and edge cases across viewports.',
    focusPoints: ['Cross-viewport checks', 'Accessibility & contrast review', 'Interactive flow verification'],
  },
  {
    id: 'deliver',
    number: '05',
    title: 'Deliver',
    summary: 'Deploy and hand over the finished solution.',
    detail:
      'Prepare production builds, organize clean documentation, and hand over a maintainable codebase ready to grow.',
    focusPoints: ['Production build verification', 'Deployment configuration', 'Clean source handover'],
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;
