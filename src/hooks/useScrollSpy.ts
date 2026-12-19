import { useEffect, useState } from 'react';
import { getActiveSectionId } from '../utils/portfolio';

export function useScrollSpy(sectionIds: readonly string[]) {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? 'home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      const positions = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          return {
            id,
            top: el.offsetTop,
            height: el.offsetHeight,
          };
        })
        .filter((item): item is { id: string; top: number; height: number } => item !== null);

      if (positions.length > 0) {
        const nextActive = getActiveSectionId(positions, scrollY, 200);
        setActiveSection(nextActive);
      }
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return { activeSection, isScrolled };
}
