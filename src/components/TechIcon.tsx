import type { TechItem } from '../data/technologies';
import {
  Atom,
  Code2,
  Cpu,
  Database,
  FileCode,
  Figma,
  GitBranch,
  Github,
  Palette,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

interface TechIconProps {
  iconKey: TechItem['iconKey'];
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-5 w-5' }: TechIconProps) {
  switch (iconKey) {
    case 'html5':
      return <FileCode className={className} aria-hidden="true" />;
    case 'css3':
      return <Palette className={className} aria-hidden="true" />;
    case 'javascript':
      return <Code2 className={className} aria-hidden="true" />;
    case 'react':
      return <Atom className={className} aria-hidden="true" />;
    case 'vite':
      return <Zap className={className} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'vscode':
      return <Terminal className={className} aria-hidden="true" />;
    case 'firebase':
      return <Database className={className} aria-hidden="true" />;
    case 'aistudio':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'aiworkflow':
      return <Cpu className={className} aria-hidden="true" />;
    case 'figma':
      return <Figma className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
