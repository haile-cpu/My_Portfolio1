import { motion } from 'motion/react';
import { fadeUpVariant, VIEWPORT_CONFIG } from '../utils/motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  headingId?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  headingId,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={`flex max-w-2xl flex-col gap-3 ${alignment}`}
    >
      <div className="flex items-center gap-3 font-mono text-xs tracking-wide text-[#9699A8]">
        <span className="tabular-nums text-[#8B5CF6]">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-white/20" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-base leading-relaxed text-[#9699A8] sm:text-[1.03rem]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
