import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Code2, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { resolveExternalLink } from '../utils/portfolio';
import { EASE_LUXURY } from '../utils/motion';

interface ProjectModalProps {
  project: ProjectItem | null;
  intent: 'preview' | 'demo' | 'source';
  onClose: () => void;
}

export function ProjectModal({ project, intent, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const liveLink = project ? resolveExternalLink(project.liveUrl, 'Live Demo') : null;
  const sourceLink = project ? resolveExternalLink(project.sourceUrl, 'Source Code') : null;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090D]/85 p-4 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/[0.14] bg-[#10121A] shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#9699A8]">
                <span className="tabular-nums text-[#8B5CF6]">{project.number}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.045] text-[#F5F5F7] transition-colors hover:border-white/25 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Full preview artwork */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#08090D]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Details & honest placeholder status */}
            <div className="space-y-5 p-6 sm:p-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-semibold text-[#F5F5F7] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9699A8] sm:text-base">
                  {project.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#C7C9D6]">
                  {project.extendedNotes}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#C7C9D6]">
                <span className="text-[#9699A8]">Stack:</span>
                {project.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    {idx > 0 ? <span aria-hidden="true" className="text-white/25">·</span> : null}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              {/* Honest placeholder state notice when URLs are not yet configured */}
              {(liveLink?.isPlaceholder || sourceLink?.isPlaceholder) ? (
                <div className="flex items-start gap-3 rounded-lg border border-white/[0.10] bg-white/[0.035] p-4 text-xs leading-relaxed text-[#C7C9D6]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F5F5F7]">
                      {intent === 'demo'
                        ? 'Live Demo URL not configured yet'
                        : intent === 'source'
                          ? 'Source Code repository URL not configured yet'
                          : 'Editable Portfolio Project Slot'}
                    </p>
                    <p className="mt-1 text-[#9699A8]">
                      To publish a real link, replace{' '}
                      <code className="font-mono text-[#A78BFA]">liveUrl</code> and{' '}
                      <code className="font-mono text-[#38BDF8]">sourceUrl</code> for{' '}
                      <span className="text-[#F5F5F7]">{project.title}</span> inside{' '}
                      <code className="font-mono text-[#F5F5F7]">src/data/projects.ts</code>.
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  {liveLink && !liveLink.isPlaceholder && liveLink.href ? (
                    <a
                      href={liveLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-xs font-medium text-[#F5F5F7]"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {sourceLink && !sourceLink.isPlaceholder && sourceLink.href ? (
                    <a
                      href={sourceLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.045] px-4 py-2.5 text-xs font-medium text-[#F5F5F7]"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Repository</span>
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.045] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:bg-white/10 cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
