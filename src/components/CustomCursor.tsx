import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const smoothX = useSpring(rawX, { stiffness: 420, damping: 36, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 420, damping: 36, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const syncMedia = () => setEnabled(mediaQuery.matches);
    syncMedia();
    mediaQuery.addEventListener('change', syncMedia);

    const onMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const isControl = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]'),
      );
      setInteractive(isControl);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      mediaQuery.removeEventListener('change', syncMedia);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  if (!enabled || prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: interactive ? 1.55 : 1,
      }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="pointer-events-none fixed top-0 left-0 z-50 -ml-4 -mt-4 h-8 w-8 rounded-full border border-[#38BDF8]/45 bg-[#8B5CF6]/[0.06] mix-blend-screen"
    />
  );
}
