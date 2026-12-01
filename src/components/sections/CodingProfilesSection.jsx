import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CODING_PROFILES } from '../../config/portfolio';
import { GitHubIcon, HackerRankIcon, LeetCodeIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const PLATFORM_LOGOS = {
  leetcode: {
    Icon: LeetCodeIcon,
    badgeClass: 'bg-amber-500/10 text-amber-500 border-amber-500/25',
  },
  github: {
    Icon: GitHubIcon,
    badgeClass: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/25',
  },
  hackerrank: {
    Icon: HackerRankIcon,
    badgeClass: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/25',
  },
};

export function CodingProfilesSection() {
  const [githubData, setGithubData] = useState(null);

  useEffect(() => {
    const githubProfile = CODING_PROFILES.find((p) => p.id === 'github');
    const username = githubProfile?.githubUsername?.trim();
    if (!username) return undefined;

    const controller = new AbortController();
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGithubData({
            publicRepos: data.public_repos,
            followers: data.followers,
          });
        }
      })
      .catch(() => {
        // Silently fall back to configured profile stats
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="coding-profiles" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Problem Solving & Open Source"
          description="Verified coding profiles and configurable statistics across competitive programming and code repositories."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {CODING_PROFILES.map((profile, idx) => {
            const logo = PLATFORM_LOGOS[profile.id] || PLATFORM_LOGOS.github;
            const LogoIcon = logo.Icon;

            const statsToRender =
              profile.id === 'github' && githubData
                ? [
                    { label: 'Public Repositories', value: String(githubData.publicRepos) },
                    { label: 'Followers', value: String(githubData.followers) },
                  ]
                : profile.stats;

            return (
              <Reveal key={profile.id} delay={idx * 0.08}>
                <div className="glass-card group flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${logo.badgeClass}`}
                      >
                        <LogoIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {profile.name}
                        </h3>
                        <p className="text-xs font-mono-code text-slate-500 dark:text-slate-400">
                          {profile.handle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                    {profile.description}
                  </p>

                  {/* Verified / Configurable Stats */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {statsToRender.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-3"
                      >
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {stat.label}
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white truncate">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    <span>Visit Profile</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
