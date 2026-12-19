import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { PROCESS_STEPS } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { EASE_LUXURY, fadeUpVariant, VIEWPORT_CONFIG } from '../utils/motion';

export function Process() {
  const [activeStepId, setActiveStepId] = useState<string>(PROCESS_STEPS[0].id);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.55'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const activeStep =
    PROCESS_STEPS.find((step) => step.id === activeStepId) ?? PROCESS_STEPS[0];

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative scroll-mt-16 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Workflow"
          title="Development Process."
          description="A clear five-stage workflow from initial discovery to production handover. Select any stage to inspect its focus."
          headingId="process-heading"
        />

        {/* Desktop Horizontal Connected Timeline */}
        <div className="relative mt-16">
          {/* Background horizontal connecting rail (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-8 left-8 hidden h-px bg-white/[0.10] lg:block"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleX: 1, transformOrigin: '0% 50%' }
                  : { scaleX: lineScaleX, transformOrigin: '0% 50%' }
              }
              className="h-full w-full bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#38BDF8]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Development process stages"
            className="grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-5"
          >
            {PROCESS_STEPS.map((step, index) => {
              const isSelected = step.id === activeStepId;
              return (
                <motion.button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStepId(step.id)}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  transition={{ delay: index * 0.06 }}
                  className={`group relative flex flex-col items-start rounded-xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#8B5CF6]/55 bg-[#10121A] shadow-[0_14px_40px_-20px_rgba(139,92,246,0.5)]'
                      : 'border-white/[0.09] bg-white/[0.025] hover:border-white/[0.18] hover:bg-white/[0.045]'
                  }`}
                >
                  {/* Node indicator on timeline */}
                  <div className="mb-4 flex w-full items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isSelected
                          ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/15 text-[#F5F5F7]'
                          : 'border-white/[0.12] bg-[#08090D] text-[#9699A8] group-hover:text-[#F5F5F7]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isSelected ? 'text-[#38BDF8]' : 'text-transparent group-hover:text-[#9699A8]'
                      }`}
                    >
                      {isSelected ? 'Active' : 'Inspect'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9699A8] sm:text-sm">
                    {step.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Stage Detail Panel */}
          <div
            role="tabpanel"
            aria-live="polite"
            className="mt-6 overflow-hidden rounded-xl border border-white/[0.10] bg-[#10121A]/85 p-6 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: EASE_LUXURY }}
              className="grid gap-6 md:grid-cols-12 md:items-center"
            >
                <div className="space-y-2 md:col-span-7">
                  <div className="font-mono text-xs text-[#8B5CF6]">
                    Stage {activeStep.number} · {activeStep.title}
                  </div>
                  <p className="text-sm leading-relaxed text-[#C7C9D6] sm:text-base">
                    {activeStep.detail}
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-4 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                  <div className="font-mono text-xs text-[#9699A8]">Key Checkpoints</div>
                  <ul className="mt-3 space-y-2">
                    {activeStep.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-sm text-[#F5F5F7]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-px w-3 bg-[#38BDF8]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
