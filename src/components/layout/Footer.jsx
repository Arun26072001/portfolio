import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../config/portfolio';
import {
  GitHubIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from '../icons/BrandIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialItems = [
    { name: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin, Icon: LinkedInIcon },
    { name: 'GitHub', href: PERSONAL_INFO.socials.github, Icon: GitHubIcon },
    { name: 'Instagram', href: PERSONAL_INFO.socials.instagram, Icon: InstagramIcon },
    { name: 'LeetCode', href: PERSONAL_INFO.socials.leetcode, Icon: LeetCodeIcon },
  ];

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-[#06080D]/80 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand */}
          <div className="space-y-2">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-sm font-bold text-white">
                {PERSONAL_INFO.brandInitials}
              </span>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {PERSONAL_INFO.name}
              </span>
            </a>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              MERN Stack &amp; Full Stack Developer
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer Quick Navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials & Back to top */}
          <div className="flex flex-wrap items-center gap-2.5">
            {socialItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-cyan-500/50 hover:text-cyan-500 transition-colors"
              >
                <item.Icon className="h-4 w-4" />
              </a>
            ))}

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              title={PERSONAL_INFO.email}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-cyan-500/50 hover:text-cyan-500 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-500 transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 border-t border-slate-200/70 dark:border-slate-800/80 pt-6 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          {/* <p>Built with React, Tailwind CSS, Framer Motion &amp; Three.js</p> */}
        </div>
      </div>
    </footer>
  );
}
