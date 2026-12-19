export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  extendedNotes: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  /**
   * Set to a full URL (e.g. 'https://your-project.vercel.app') when ready.
   * Leave as null to display an honest placeholder state instead of a fake link.
   */
  liveUrl: string | null;
  /**
   * Set to a full GitHub repository URL (e.g. 'https://github.com/user/repo') when ready.
   * Leave as null to display an honest placeholder state instead of a fake link.
   */
  sourceUrl: string | null;
  accentTone: 'violet' | 'sky';
}

/**
 * FEATURED PROJECTS — EXACTLY FOUR EDITABLE PLACEHOLDERS
 *
 * How to replace a project with your own work:
 * 1. Replace `title`, `category`, `description`, and `extendedNotes`.
 * 2. Update `technologies` with the exact stack used.
 * 3. Place your screenshot inside `public/images/` (or `src/assets/images/`) and update `image`.
 * 4. Replace `liveUrl: null` and `sourceUrl: null` with your real URLs.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-one',
    number: '01',
    title: 'Project One',
    category: 'SaaS / AI Platform',
    description: 'Placeholder description for an AI-powered SaaS project.',
    extendedNotes:
      'Editable case-study slot reserved for an AI-assisted SaaS web application. Replace this summary with your real problem statement, interface architecture, and key technical highlights once ready.',
    technologies: ['React', 'JavaScript', 'CSS'],
    image: '/src/assets/images/project_one_ai_saas_1797149217349.jpg',
    imageAlt: 'Concept interface preview for Project One — SaaS / AI Platform',
    liveUrl: null,
    sourceUrl: null,
    accentTone: 'violet',
  },
  {
    id: 'project-two',
    number: '02',
    title: 'Project Two',
    category: 'FinTech / Trading',
    description: 'Placeholder description for a trading analytics application.',
    extendedNotes:
      'Editable case-study slot reserved for a trading analytics interface. Update with your real data visualization structure, responsive views, and Firebase integration details once published.',
    technologies: ['React', 'JavaScript', 'Firebase'],
    image: '/src/assets/images/project_two_fintech_trading_1797149214075.jpg',
    imageAlt: 'Concept interface preview for Project Two — FinTech / Trading',
    liveUrl: null,
    sourceUrl: null,
    accentTone: 'sky',
  },
  {
    id: 'project-three',
    number: '03',
    title: 'Project Three',
    category: 'Productivity / Management',
    description: 'Placeholder description for a productivity and management application.',
    extendedNotes:
      'Editable case-study slot reserved for a workflow and productivity management workspace. Replace this text with your real feature breakdown, state architecture, and cloud workflow notes.',
    technologies: ['React', 'JavaScript', 'Cloud Integration'],
    image: '/src/assets/images/project_three_productivity_app_1797149218847.jpg',
    imageAlt: 'Concept interface preview for Project Three — Productivity / Management',
    liveUrl: null,
    sourceUrl: null,
    accentTone: 'violet',
  },
  {
    id: 'project-four',
    number: '04',
    title: 'Project Four',
    category: 'Networking / Technology',
    description: 'Placeholder description for a networking-related software project.',
    extendedNotes:
      'Editable case-study slot reserved for a networking or technical software interface. Swap in your real application overview, UI structure, and repository links when ready.',
    technologies: ['React', 'JavaScript', 'CSS'],
    image: '/src/assets/images/project_four_networking_tech_1797149217441.jpg',
    imageAlt: 'Concept interface preview for Project Four — Networking / Technology',
    liveUrl: null,
    sourceUrl: null,
    accentTone: 'sky',
  },
];
