export type TechCategoryId =
  | 'all'
  | 'frontend'
  | 'tools'
  | 'backend-cloud'
  | 'ai-dev'
  | 'design';

export type ReadinessLevel = 'delivery-ready' | 'actively-learning';

export interface TechItem {
  id: string;
  name: string;
  category: Exclude<TechCategoryId, 'all'>;
  categoryLabel: string;
  readiness: ReadinessLevel;
  readinessLabel: string;
  summary: string;
  iconKey:
    | 'html5'
    | 'css3'
    | 'javascript'
    | 'react'
    | 'vite'
    | 'git'
    | 'github'
    | 'vscode'
    | 'firebase'
    | 'aistudio'
    | 'aiworkflow'
    | 'figma';
}

export const TECH_CATEGORIES: { id: TechCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'tools', label: 'Development Tools' },
  { id: 'backend-cloud', label: 'Backend & Cloud' },
  { id: 'ai-dev', label: 'AI Development' },
  { id: 'design', label: 'Design' },
];

export const TECHNOLOGIES: TechItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    categoryLabel: 'Frontend',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Semantic document structure, accessible landmarks, and clean markup foundations.',
    iconKey: 'html5',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    categoryLabel: 'Frontend',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Modern Grid, Flexbox, responsive systems, custom properties, and visual craft.',
    iconKey: 'css3',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    categoryLabel: 'Frontend',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Modern ES6+ application logic, asynchronous flows, and clean state architecture.',
    iconKey: 'javascript',
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Frontend',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Reusable component systems, custom hooks, and interactive single-page applications.',
    iconKey: 'react',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'frontend',
    categoryLabel: 'Frontend',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Fast modern build pipelines, clean module bundling, and production optimization.',
    iconKey: 'vite',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    categoryLabel: 'Development Tools',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Structured branching, commit hygiene, and dependable version control workflows.',
    iconKey: 'git',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    categoryLabel: 'Development Tools',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Repository collaboration, pull request workflows, and static deployment handoffs.',
    iconKey: 'github',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'tools',
    categoryLabel: 'Development Tools',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Capability',
    summary: 'Primary engineering environment configured for fast editing, linting, and debugging.',
    iconKey: 'vscode',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'backend-cloud',
    categoryLabel: 'Backend & Cloud',
    readiness: 'actively-learning',
    readinessLabel: 'Actively Learning',
    summary:
      'Currently expanding skills in authentication, Firestore data modeling, and cloud hosting integration.',
    iconKey: 'firebase',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    category: 'ai-dev',
    categoryLabel: 'AI Development',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Workflow',
    summary: 'Rapid prototyping, prompt design, and exploring intelligent web application concepts.',
    iconKey: 'aistudio',
  },
  {
    id: 'ai-assisted-dev',
    name: 'AI-Assisted Engineering',
    category: 'ai-dev',
    categoryLabel: 'AI Development',
    readiness: 'delivery-ready',
    readinessLabel: 'Core Workflow',
    summary: 'Using modern AI coding tools to accelerate scaffolding, debugging, and iteration with human code review.',
    iconKey: 'aiworkflow',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'design',
    categoryLabel: 'Design',
    readiness: 'actively-learning',
    readinessLabel: 'Working Knowledge',
    summary: 'Wireframing layouts, inspecting spacing tokens, and translating visual systems into code.',
    iconKey: 'figma',
  },
];
