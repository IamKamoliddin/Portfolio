import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Journey from './sections/Journey.jsx';
import Education from './sections/Education.jsx';
import Certificates from './sections/Certificates.jsx';
import Contact from './sections/Contact.jsx';
import { useTheme } from './hooks/useTheme.js';
import { scrollToSection } from './lib/scrollToSection.js';

const CommandMenu = lazy(() => import('./components/CommandMenu.jsx'));
const ProjectDetails = lazy(() => import('./components/ProjectDetails.jsx'));

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpenProject(null);
        setMenuOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showProjectsUsing = useCallback((skill) => {
    setSkillFilter(skill);
    scrollToSection('projects');
  }, []);
  const openMenu = useCallback(() => setMenuOpen(true), []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="fixed left-4 top-3 z-[60] -translate-y-20 rounded bg-accent px-4 py-2 font-semibold text-on-accent focus:translate-y-0"
        >
          Skip to content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenMenu={openMenu} />

        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Skills onShowProjects={showProjectsUsing} />
          <Projects
            skillFilter={skillFilter}
            onClearFilter={() => setSkillFilter(null)}
            onOpenProject={setOpenProject}
          />
          <Journey />
          <Education />
          <Certificates />
          <Contact />
        </main>

        <Footer />

        <Suspense fallback={null}>
          <AnimatePresence>
            {openProject && (
              <ProjectDetails key="details" project={openProject} onClose={() => setOpenProject(null)} />
            )}
            {menuOpen && (
              <CommandMenu
                key="menu"
                theme={theme}
                onToggleTheme={toggleTheme}
                onOpenProject={setOpenProject}
                onClose={() => setMenuOpen(false)}
              />
            )}
          </AnimatePresence>
        </Suspense>
      </MotionConfig>
    </LazyMotion>
  );
}
