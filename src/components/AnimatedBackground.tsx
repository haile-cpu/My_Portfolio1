import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const secondaryOrbY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08090D]"
    >
      {/* Subtle animated architectural grid */}
      <div className="absolute -inset-16 opacity-60 architectural-grid animate-grid-drift [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_30%,transparent_100%)]" />

      {/* Top-left atmospheric violet radial light */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbY }}
        className="absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-[#8B5CF6]/[0.11] blur-[130px] animate-orb-primary"
      />

      {/* Mid-right cool sky-blue radial light */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: secondaryOrbY }}
        className="absolute top-[22%] -right-40 h-[30rem] w-[30rem] rounded-full bg-[#38BDF8]/[0.085] blur-[130px] animate-orb-secondary"
      />

      {/* Deep bottom ambient horizon wash */}
      <div className="absolute -bottom-52 left-1/2 h-[28rem] w-[54rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.08)_0%,rgba(56,189,248,0.04)_45%,transparent_75%)] blur-[110px]" />

      {/* Ultra-fine film noise overlay */}
      <div className="absolute inset-0 opacity-[0.032] mix-blend-overlay noise-overlay" />
    </div>
  );
}
