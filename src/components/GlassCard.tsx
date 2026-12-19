import { type MouseEvent, type ReactNode, useState } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  spotlightTone?: 'violet' | 'sky';
  elevated?: boolean;
}

export function GlassCard({
  children,
  className = '',
  spotlightTone = 'violet',
  elevated = false,
}: GlassCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const glowColor =
    spotlightTone === 'sky' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(139, 92, 246, 0.15)';

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-xl transition-colors duration-200 ${
        elevated ? 'glass-panel-elevated' : 'glass-panel'
      } hover:border-white/[0.18] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
