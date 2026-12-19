import { type MouseEvent, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Code2, Eye, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { resolveExternalLink } from '../utils/portfolio';
import { EASE_LUXURY, VIEWPORT_CONFIG } from '../utils/motion';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem, intent?: 'preview' | 'demo' | 'source') => void;
}

export function ProjectCard({ project, index, onInspect }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4.5, -4.5]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 220,
    damping: 26,
  });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width;
    const yPct = (event.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, xPct)));
    mouseY.set(Math.max(0, Math.min(1, yPct)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const liveLink = resolveExternalLink(project.liveUrl, 'Live Demo');
  const sourceLink = resolveExternalLink(project.sourceUrl, 'Source Code');

  const isOffset = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: EASE_LUXURY }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              perspective: 1100,
            }
      }
      className={isOffset ? 'lg:mt-10' : ''}
      data-testid={`project-card-${project.id}`}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative rounded-xl p-[1px] transition-all duration-300"
      >
        {/* Subtle animated gradient border illumination on hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-xl opacity-35 transition-opacity duration-300 group-hover:opacity-100 ${
            project.accentTone === 'violet'
              ? 'bg-gradient-to-br from-[#8B5CF6]/55 via-white/10 to-[#38BDF8]/35'
              : 'bg-gradient-to-br from-[#38BDF8]/55 via-white/10 to-[#8B5CF6]/35'
          }`}
        />

        <div className="relative flex h-full flex-col overflow-hidden rounded-[11px] bg-[#10121A]/95 backdrop-blur-xl">
          {/* Interactive Project Screenshot Frame */}
          <button
            type="button"
            onClick={() => onInspect(project, 'preview')}
            aria-label={`Inspect ${project.title} preview`}
            className="group/media relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0D14] text-left cursor-pointer"
          >
            {!imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/media:scale-[1.045]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#131624] via-[#0B0D14] to-[#08090D] p-6 text-center">
                <Layers className="h-8 w-8 text-[#8B5CF6]" aria-hidden="true" />
                <span className="font-display text-lg font-medium text-[#F5F5F7]">
                  {project.title}
                </span>
                <span className="font-mono text-xs text-[#9699A8]">{project.category}</span>
              </div>
            )}

            {/* Measured bottom scrim for legibility and subtle hover affordance */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/80 via-[#08090D]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover/media:opacity-65"
            />

            <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#08090D]/80 px-3 py-1.5 font-mono text-[11px] text-[#F5F5F7] backdrop-blur-md transition-transform duration-200 group-hover/media:-translate-y-0.5">
              <Eye className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Preview</span>
            </span>
          </button>

          {/* Project Metadata & Actions */}
          <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="space-y-3">
              {/* Unboxed editorial metadata line */}
              <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#9699A8]">
                <div className="flex items-center gap-2.5">
                  <span className="tabular-nums text-[#8B5CF6]">{project.number}</span>
                  <span aria-hidden="true" className="text-white/25">/</span>
                  <span>{project.category}</span>
                </div>
                {liveLink.isPlaceholder ? (
                  <span className="text-[11px] text-[#9699A8]/80">Editable Slot</span>
                ) : null}
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] transition-colors group-hover:text-white">
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#9699A8] sm:text-[0.95rem]">
                {project.description}
              </p>

              {/* Clean unboxed technology line */}
              <div
                aria-label="Technologies used"
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-2 font-mono text-xs text-[#C7C9D6]"
              >
                {project.technologies.map((tech, techIndex) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    {techIndex > 0 ? (
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                    ) : null}
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Action Controls */}
            <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
              {!liveLink.isPlaceholder && liveLink.href ? (
                <a
                  href={liveLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-white/[0.07] border border-white/[0.14] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-all duration-200 hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/20"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onInspect(project, 'demo')}
                  aria-label={`Live Demo for ${project.title} (placeholder)`}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/[0.12] bg-white/[0.045] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-all duration-200 hover:border-[#8B5CF6]/55 hover:bg-[#8B5CF6]/15 cursor-pointer"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                </button>
              )}

              {!sourceLink.isPlaceholder && sourceLink.href ? (
                <a
                  href={sourceLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/[0.10] bg-transparent px-4 py-2.5 text-xs font-medium text-[#9699A8] transition-all duration-200 hover:border-white/25 hover:text-[#F5F5F7]"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onInspect(project, 'source')}
                  aria-label={`Source Code for ${project.title} (placeholder)`}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/[0.10] bg-transparent px-4 py-2.5 text-xs font-medium text-[#9699A8] transition-all duration-200 hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
                >
                  <Code2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>Source Code</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
