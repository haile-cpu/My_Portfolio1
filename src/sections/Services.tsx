import { motion } from 'motion/react';
import { BarChart3, Code2, Layers, LayoutTemplate } from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { fadeUpVariant, staggerContainer, VIEWPORT_CONFIG } from '../utils/motion';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-5 w-5 text-[#A78BFA] transition-transform duration-200 group-hover:scale-110';
  switch (name) {
    case 'layout':
      return <LayoutTemplate className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    default:
      return <Code2 className={cls} aria-hidden="true" />;
  }
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-16 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Capabilities"
            title="Services."
            description="Focused frontend and interface engineering designed for startups, founders, and businesses seeking clarity and craft."
            headingId="services-heading"
          />

          <p className="max-w-sm text-xs leading-relaxed text-[#9699A8] lg:text-right">
            Delivery is focused on modern frontend engineering and UI architecture. Backend &amp;
            cloud integration (such as Firebase) is transparently offered as a developing capability.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {SERVICES_LIST.map((service, idx) => (
            <motion.div key={service.id} variants={fadeUpVariant}>
              <GlassCard
                className="h-full p-7 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
                spotlightTone={idx % 2 === 0 ? 'violet' : 'sky'}
                elevated
              >
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.11] bg-white/[0.04]">
                        <ServiceIcon name={service.iconName} />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#9699A8]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#9699A8] sm:text-[0.95rem]">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-white/[0.08] pt-5">
                    <p className="text-xs font-medium text-[#C7C9D6]">
                      {service.valueProposition}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#9699A8]">
                      {service.deliverables.map((item, itemIdx) => (
                        <span key={item} className="inline-flex items-center gap-2.5">
                          {itemIdx > 0 ? (
                            <span aria-hidden="true" className="text-white/20">
                              ·
                            </span>
                          ) : null}
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
