import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { NAV_LINKS } from './data/profile';
import type { ProjectItem } from './data/projects';
import { useScrollSpy } from './hooks/useScrollSpy';
import { AnimatedBackground } from './components/AnimatedBackground';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { TechStack } from './sections/TechStack';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Process } from './sections/Process';
import { Contact } from './sections/Contact';

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export default function App() {
  const { activeSection, isScrolled } = useScrollSpy(SECTION_IDS);
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectItem;
    intent: 'preview' | 'demo' | 'source';
  } | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleInspectProject = (
    project: ProjectItem,
    intent: 'preview' | 'demo' | 'source' = 'preview',
  ) => {
    setSelectedProject({ project, intent });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F5F5F7]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        {/* Subtle top scroll reading-progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed top-0 right-0 left-0 z-50 h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
        />

        <AnimatedBackground />
        <CustomCursor />

        <Navbar
          activeSection={activeSection}
          isScrolled={isScrolled}
          onOpenCv={() => setCvModalOpen(true)}
        />

        <main id="main-content">
          <Hero />
          <About />
          <TechStack />
          <Projects onInspectProject={handleInspectProject} />
          <Services />
          <Process />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject?.project ?? null}
          intent={selectedProject?.intent ?? 'preview'}
          onClose={() => setSelectedProject(null)}
        />

        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
