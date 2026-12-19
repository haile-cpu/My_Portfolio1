import { type MouseEvent, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, Code2, Layers, Sparkles } from 'lucide-react';
import { SITE_PROFILE } from '../data/profile';
import { MagneticButton } from '../components/MagneticButton';
import { EASE_LUXURY, fadeUpVariant, heroStagger } from '../utils/motion';

type InstallationMode = 'architecture' | 'interface' | 'motion';

const INSTALLATION_MODES: {
  id: InstallationMode;
  label: string;
  fileLabel: string;
  snippet: string[];
  caption: string;
}[] = [
  {
    id: 'architecture',
    label: 'Architecture',
    fileLabel: 'Experience.tsx',
    snippet: [
      'export function Experience({ idea }) {',
      '  const system = designTokens(idea);',
      '  return <Surface layout={system} />;',
      '}',
    ],
    caption: 'Modular React systems built for clarity and maintainability.',
  },
  {
    id: 'interface',
    label: 'Interface',
    fileLabel: 'GlassSurface.css',
    snippet: [
      '.surface-obsidian {',
      '  background: rgba(255, 255, 255, 0.045);',
      '  border: 1px solid rgba(255, 255, 255, 0.10);',
      '}',
    ],
    caption: 'Intentional dark-luxury hierarchy, spacing, and contrast.',
  },
  {
    id: 'motion',
    label: 'Motion',
    fileLabel: 'choreography.ts',
    snippet: [
      'export const transition = {',
      '  duration: 0.65,',
      '  ease: [0.16, 1, 0.3, 1],',
      '};',
    ],
    caption: 'Compositor-only motion that feels calm, fluid, and purposeful.',
  },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<InstallationMode>('architecture');
  const [sculptureError, setSculptureError] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const tiltX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 180,
    damping: 26,
  });
  const tiltY = useSpring(useTransform(mouseX, [0, 1], [-7, 7]), {
    stiffness: 180,
    damping: 26,
  });
  const panelShiftX = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), {
    stiffness: 180,
    damping: 26,
  });
  const panelShiftY = useSpring(useTransform(mouseY, [0, 1], [-8, 8]), {
    stiffness: 180,
    damping: 26,
  });

  const handleVisualMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  };

  const handleVisualLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const activeMode =
    INSTALLATION_MODES.find((item) => item.id === mode) ?? INSTALLATION_MODES[0];

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-1rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Narrative & CTAs */}
          <motion.div
            variants={heroStagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center lg:col-span-7"
          >
            {/* Refined Availability Line (zero pulsing dot, zero pill capsule) */}
            <motion.div
              variants={fadeUpVariant}
              className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-[#C7C9D6]"
            >
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
              />
              <span className="uppercase">{SITE_PROFILE.availabilityText}</span>
            </motion.div>

            {/* Primary Editorial Headline */}
            <motion.h1
              variants={fadeUpVariant}
              className="font-display text-[2.45rem] leading-[1.06] font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-[3.85rem]"
            >
              {SITE_PROFILE.heroHeadlineStart}{' '}
              <span className="text-gradient-signature animate-gradient-text">
                {SITE_PROFILE.heroHeadlineHighlightOne}
              </span>{' '}
              {SITE_PROFILE.heroHeadlineMiddle}{' '}
              <span className="text-gradient-signature animate-gradient-text">
                {SITE_PROFILE.heroHeadlineHighlightTwo}
              </span>
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p
              variants={fadeUpVariant}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#9699A8] sm:text-lg"
            >
              {SITE_PROFILE.heroSupporting}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticButton href="#projects" variant="primary" className="px-4 sm:px-5">
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton href="#contact" variant="secondary" className="px-4 sm:px-5">
                <span>Let&apos;s Work Together</span>
              </MagneticButton>
            </motion.div>

            {/* Subtle Scroll Indicator */}
            <motion.div
              variants={fadeUpVariant}
              className="mt-12 flex items-center gap-3 lg:mt-16"
            >
              <a
                href="#about"
                className="group inline-flex items-center gap-2.5 font-mono text-xs text-[#9699A8] transition-colors hover:text-[#F5F5F7]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] transition-colors group-hover:border-[#38BDF8]/50">
                  <motion.span
                    animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowDown className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  </motion.span>
                </span>
                <span>Scroll to explore</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Futuristic Digital Art Installation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: EASE_LUXURY }}
            onMouseMove={handleVisualMove}
            onMouseLeave={handleVisualLeave}
            style={prefersReducedMotion ? undefined : { perspective: 1200 }}
            className="relative flex flex-col justify-center lg:col-span-5"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateX: tiltX,
                      rotateY: tiltY,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.12] bg-[#10121A]/90 p-5 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] sm:min-h-[480px] sm:p-6 lg:h-full"
            >
              {/* Atmospheric obsidian sculpture backdrop */}
              <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
                {!sculptureError ? (
                  <img
                    src="/src/assets/images/hero_obsidian_sculpture_1797149214146.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => setSculptureError(true)}
                    className="h-full w-full object-cover object-center opacity-85 transition-transform duration-700"
                  />
                ) : (
                  <div className="h-full w-full bg-[radial-gradient(circle_at_60%_40%,rgba(139,92,246,0.22),transparent_55%),radial-gradient(circle_at_30%_70%,rgba(56,189,248,0.16),transparent_60%)]" />
                )}

                {/* Subtle orbital geometry vector lines */}
                <svg
                  viewBox="0 0 480 480"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                >
                  <circle
                    cx="240"
                    cy="220"
                    r="158"
                    stroke="url(#heroOrbRing)"
                    strokeWidth="0.75"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="240"
                    cy="220"
                    r="110"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="0.75"
                  />
                  <line
                    x1="40"
                    y1="220"
                    x2="440"
                    y2="220"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.75"
                  />
                  <line
                    x1="240"
                    y1="30"
                    x2="240"
                    y2="410"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.75"
                  />
                  <defs>
                    <linearGradient id="heroOrbRing" x1="80" y1="60" x2="400" y2="380" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#8B5CF6" stopOpacity="0.65" />
                      <stop offset="1" stopColor="#38BDF8" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Contrast scrim for legible glass overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#08090D]/55 via-transparent to-[#08090D]/92" />
              </div>

              {/* Top Interactive Mode Switcher Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Inspect engineering layers"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] bg-[#08090D]/75 p-1 backdrop-blur-md"
                >
                  {INSTALLATION_MODES.map((item) => {
                    const selected = item.id === mode;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setMode(item.id)}
                        className={`relative rounded-md px-2.5 py-1.5 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          selected ? 'text-[#F5F5F7]' : 'text-[#9699A8] hover:text-[#F5F5F7]'
                        }`}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="hero-visual-tab"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-white/[0.11] border border-white/[0.12]"
                          />
                        ) : null}
                        <span className="relative z-10">{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[#9699A8] sm:inline-flex">
                  {mode === 'architecture' ? (
                    <Code2 className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  ) : mode === 'interface' ? (
                    <Layers className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  )}
                  <span>{activeMode.fileLabel}</span>
                </span>
              </div>

              {/* Floating Interactive Code & Engineering Glass Panel */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: panelShiftX,
                        y: panelShiftY,
                      }
                }
                className="relative z-10 mt-auto rounded-xl border border-white/[0.14] bg-[#08090D]/80 p-4 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.55)]"
              >
                <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-2.5 font-mono text-[11px] text-[#9699A8]">
                  <span>{activeMode.fileLabel}</span>
                  <span className="text-[#38BDF8]">{activeMode.label}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_LUXURY }}
                  >
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#E2E4EE]">
                      <code>
                        {activeMode.snippet.map((line, lineIdx) => (
                          <span key={lineIdx} className="block">
                            <span className="mr-3 inline-block w-4 select-none text-right tabular-nums text-white/25">
                              {lineIdx + 1}
                            </span>
                            <span>{line}</span>
                          </span>
                        ))}
                      </code>
                    </pre>
                    <p className="mt-3 border-t border-white/[0.07] pt-2.5 text-xs text-[#9699A8]">
                      {activeMode.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
