import type { Transition, Variants } from 'motion/react';

export const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 30,
  mass: 0.7,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.16 as const,
};

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: EASE_LUXURY,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const heroStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const scaleRevealVariant: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 16,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_LUXURY,
    },
  },
};
