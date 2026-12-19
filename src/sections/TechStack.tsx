import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  TECH_CATEGORIES,
  TECHNOLOGIES,
  type TechCategoryId,
} from '../data/technologies';
import { filterTechnologies } from '../utils/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { TechIcon } from '../components/TechIcon';
import { EASE_LUXURY } from '../utils/motion';

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategoryId>('all');
  const visibleTechs = filterTechnologies(TECHNOLOGIES, selectedCategory);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative scroll-mt-16 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technology Stack"
            title="Tools & Craft."
            description="A transparent view of the frontend stack and AI-assisted tools I deliver with today, alongside cloud technologies I am actively expanding."
            headingId="stack-heading"
          />

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.10] bg-[#10121A]/85 p-1.5"
          >
            {TECH_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#F5F5F7]'
                      : 'text-[#9699A8] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="tech-filter-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg border border-white/[0.14] bg-white/[0.09]"
                    />
                  ) : null}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="tech-grid"
        >
          <AnimatePresence mode="popLayout">
            {visibleTechs.map((tech) => {
              const isLearning = tech.readiness === 'actively-learning';
              return (
                <motion.div
                  key={tech.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: EASE_LUXURY }}
                >
                  <GlassCard
                    className="h-full p-6 transition-transform duration-200 hover:-translate-y-0.5"
                    spotlightTone={isLearning ? 'sky' : 'violet'}
                  >
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.11] bg-white/[0.04] text-[#F5F5F7] transition-colors group-hover:border-[#8B5CF6]/45">
                          <TechIcon
                            iconKey={tech.iconKey}
                            className={`h-5 w-5 ${isLearning ? 'text-[#38BDF8]' : 'text-[#A78BFA]'}`}
                          />
                        </div>

                        <span
                          className={`font-mono text-[11px] ${
                            isLearning ? 'text-[#38BDF8]' : 'text-[#9699A8]'
                          }`}
                        >
                          {tech.readinessLabel}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-baseline gap-2.5">
                          <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                            {tech.name}
                          </h3>
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                          <span className="font-mono text-xs text-[#9699A8]">
                            {tech.categoryLabel}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#9699A8]">
                          {tech.summary}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
