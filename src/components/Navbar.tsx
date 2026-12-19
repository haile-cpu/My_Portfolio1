import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_PROFILE } from '../data/profile';
import { EASE_LUXURY } from '../utils/motion';

interface NavbarProps {
  activeSection: string;
  isScrolled: boolean;
  onOpenCv: () => void;
}

export function Navbar({ activeSection, isScrolled, onOpenCv }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        aria-hidden={mobileMenuOpen || undefined}
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_LUXURY }}
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-white/[0.10] bg-[#08090D]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Brand wordmark + personal monogram */}
          <a
            href="#home"
            className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0 font-display text-base font-semibold tracking-tight text-[#F5F5F7] transition-colors hover:text-white"
            aria-label={`${SITE_PROFILE.name} — Back to top`}
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.14] bg-white/[0.045] font-mono text-xs font-semibold tracking-wider text-[#F5F5F7] transition-colors group-hover:border-[#8B5CF6]/60 group-hover:text-[#A78BFA]">
              {SITE_PROFILE.monogram}
            </span>
            <span>{SITE_PROFILE.name}</span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F5F5F7]'
                      : 'text-[#9699A8] hover:text-[#F5F5F7]'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCv}
              className="hidden items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-white/[0.14] bg-white/[0.045] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-all duration-200 hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15 cursor-pointer sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Download CV</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.045] text-[#F5F5F7] transition-colors hover:border-white/25 cursor-pointer md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#08090D]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
              <span className="inline-flex items-center gap-3 font-display text-base font-semibold text-[#F5F5F7]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/[0.045] font-mono text-xs font-semibold">
                  {SITE_PROFILE.monogram}
                </span>
                <span>{SITE_PROFILE.name}</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.045] text-[#F5F5F7]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_LUXURY }}
              className="flex flex-col gap-2 px-6 pt-8"
            >
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between border-b border-white/[0.08] py-4 font-display text-2xl font-medium transition-colors ${
                      isActive ? 'text-[#F5F5F7]' : 'text-[#9699A8] hover:text-[#F5F5F7]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs tabular-nums text-[#8B5CF6]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCv();
                }}
                className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-5 py-3.5 text-sm font-medium text-[#F5F5F7]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </button>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
