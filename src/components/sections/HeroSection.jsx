import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { ArrowRight, Briefcase, Download, Eye, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../config/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { downloadResume, viewResume } from '../../utils/resume';
import {
  GitHubIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '../icons/BrandIcons';

const HeroParticles = lazy(() => import('../hero/HeroParticles'));
const Hero3DScene = lazy(() => import('../hero/Hero3DScene'));

function Hero3DFallback() {
  return (
    <div className="mx-auto aspect-square w-full max-w-[440px] rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/50 animate-pulse flex items-center justify-center">
      <span className="text-xs font-mono-code text-slate-500 dark:text-slate-400">
        Loading 3D workspace...
      </span>
    </div>
  );
}

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.roleTitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const socialItems = [
    { name: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin, Icon: LinkedInIcon },
    { name: 'GitHub', href: PERSONAL_INFO.socials.github, Icon: GitHubIcon },
    { name: 'Instagram', href: PERSONAL_INFO.socials.instagram, Icon: InstagramIcon },
    { name: 'LeetCode', href: PERSONAL_INFO.socials.leetcode, Icon: LeetCodeIcon },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Background grid + ambient glow + interactive particles */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl"
        aria-hidden="true"
      />

      <Suspense fallback={null}>
        <HeroParticles />
      </Suspense>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Availability Pill */}
            {PERSONAL_INFO.availability.isAvailable && (
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span>{PERSONAL_INFO.availability.badgeText}</span>
              </div>
            )}

            {/* Intro & Name */}
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-mono-code font-medium text-cyan-600 dark:text-cyan-400">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {PERSONAL_INFO.name}
              </h1>

              {/* Animated Job Titles */}
              <div className="flex items-center gap-2 h-10 sm:h-12 overflow-hidden">
                <span className="text-lg sm:text-2xl font-semibold text-slate-500 dark:text-slate-400">
                  &gt;
                </span>
                {reducedMotion ? (
                  <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-xl sm:text-3xl font-bold text-transparent">
                    {PERSONAL_INFO.roleTitles[0]}
                  </span>
                ) : (
                  <AnimatePresence mode="wait">
                    <Motion.span
                      key={PERSONAL_INFO.roleTitles[titleIndex]}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-xl sm:text-3xl font-bold text-transparent"
                    >
                      {PERSONAL_INFO.roleTitles[titleIndex]}
                    </Motion.span>
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* Summary */}
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {PERSONAL_INFO.heroSummary}
            </p>

            {/* Primary & Secondary Call-to-Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <Briefcase className="h-4 w-4" />
                <span>Hire Me</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadResume(PERSONAL_INFO.resume.fileUrl, PERSONAL_INFO.resume.fileName)
                }
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => viewResume(PERSONAL_INFO.resume.fileUrl)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                title="Preview Resume PDF in new tab"
              >
                <Eye className="h-4 w-4" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                Connect:
              </span>
              {socialItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${item.name} profile`}
                  title={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  <item.Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Developer Scene */}
          <div className="lg:col-span-5">
            <Suspense fallback={<Hero3DFallback />}>
              <Hero3DScene />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
