import { PROJECTS, type ProjectItem } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

interface ProjectsProps {
  onInspectProject: (project: ProjectItem, intent?: 'preview' | 'demo' | 'source') => void;
}

export function Projects({ onInspectProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-16 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Featured Projects."
            description="Four curated project slots structured for real case studies. Each title, description, screenshot, and link is cleanly editable from a single data file."
            headingId="projects-heading"
          />

          <p className="font-mono text-xs text-[#9699A8] md:text-right">
            04 Editable Showcase Slots · <span className="text-[#C7C9D6]">src/data/projects.ts</span>
          </p>
        </div>

        {/* Asymmetric 2-column editorial grid for exactly 4 featured projects */}
        <div
          className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10"
          data-testid="projects-grid"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={onInspectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
