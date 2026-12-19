import { type MouseEvent, type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit';
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  ariaLabel,
  target,
  rel,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(relX * 0.16);
    rawY.set(relY * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses: Record<'primary' | 'secondary' | 'ghost', string> = {
    primary:
      'bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-[#F5F5F7] border border-white/15 shadow-[0_10px_30px_-10px_rgba(139,92,246,0.55)] hover:shadow-[0_14px_36px_-8px_rgba(56,189,248,0.45)] hover:brightness-110',
    secondary:
      'bg-white/[0.045] text-[#F5F5F7] border border-white/[0.12] hover:border-white/[0.26] hover:bg-white/[0.08]',
    ghost:
      'bg-transparent text-[#9699A8] border border-transparent hover:text-[#F5F5F7] hover:bg-white/[0.05]',
  };

  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg px-5 py-3 text-sm font-medium transition-all duration-200 cursor-pointer active:scale-[0.98]';

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          target={target}
          rel={rel}
          className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
