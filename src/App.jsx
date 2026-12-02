import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ArticlesSection } from './components/sections/ArticlesSection';
import { CodingProfilesSection } from './components/sections/CodingProfilesSection';
import { ContactSection } from './components/sections/ContactSection';
import { CTASection } from './components/sections/CTASection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { NAV_LINKS } from './config/portfolio';
import { ThemeProvider } from './context/ThemeContext';

function PortfolioLayout() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveSection(elements[elements.length - 1].id);
        return;
      }

      // Use a viewport trigger line below the fixed navbar so tall sections
      // (such as Experience and Articles) remain active regardless of height.
      const triggerY = Math.min(200, Math.max(110, window.innerHeight * 0.28));
      let currentId = elements[0].id;

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= triggerY) {
          currentId = el.id;
        } else {
          break;
        }
      }

      setActiveSection(currentId);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07090F] dark:text-slate-100 transition-colors duration-300">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-cyan-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ArticlesSection />
        <CodingProfilesSection />
        <ContactSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioLayout />
    </ThemeProvider>
  );
}
