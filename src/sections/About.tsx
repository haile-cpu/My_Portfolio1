import { motion } from 'motion/react';
import { SITE_PROFILE } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { fadeUpVariant, staggerContainer, VIEWPORT_CONFIG } from '../utils/motion';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <div className="space-y-8 lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="About"
              title={SITE_PROFILE.aboutHeading}
              headingId="about-heading"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="space-y-5 text-base leading-[1.75] text-[#C7C9D6]"
            >
              {SITE_PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <motion.p key={idx} variants={fadeUpVariant}>
                  {paragraph}
                </motion.p>
              ))}
            </motion.div>
          </div>

          {/* Right Interests & Focus Panel */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5 lg:pt-4"
          >
            <GlassCard className="p-6 sm:p-8" spotlightTone="violet" elevated>
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono text-xs text-[#9699A8]">Core Focus &amp; Interests</span>
                <span className="font-mono text-xs tabular-nums text-[#8B5CF6]">05 Areas</span>
              </div>

              <ul className="divide-y divide-white/[0.07]">
                {SITE_PROFILE.coreInterests.map((interest, idx) => (
                  <li
                    key={interest}
                    className="flex items-baseline gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#38BDF8]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#F5F5F7] sm:text-[0.95rem]">
                      {interest}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>

        {/* Full-Width Editable Personal Statistics Row (no fabricated claims) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.10] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4"
        >
          {SITE_PROFILE.editableStats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={fadeUpVariant}
              className="flex flex-col justify-between gap-2 bg-[#0D0F16] p-6"
            >
              <span className="font-mono text-xs text-[#9699A8]">{stat.label}</span>
              <span className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] tabular-nums">
                {stat.value}
              </span>
              <span className="text-xs text-[#9699A8]">{stat.note}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
