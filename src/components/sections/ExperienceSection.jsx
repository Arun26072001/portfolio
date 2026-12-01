import { Briefcase, Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../config/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          description="Over 2 years of hands-on software engineering building production SaaS administration and HR platforms."
        />

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Timeline rail */}
          <div
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500 via-indigo-500/70 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {EXPERIENCE_DATA.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.1}>
                <article className="relative">
                  {/* Timeline Node */}
                  <div
                    className="absolute -left-[22px] sm:-left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-500 bg-slate-50 dark:bg-[#07090F] shadow-sm shadow-cyan-500/40"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan-500" />
                  </div>

                  <div className="glass-card rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:border-cyan-500/40">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200/80 dark:border-slate-800 pb-5">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                            <Building2 className="h-3.5 w-3.5" />
                            {item.company}
                          </span>
                          <span className="text-xs font-mono-code text-slate-500 dark:text-slate-400">
                            {item.projectTag}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          Project: {item.project}
                        </h3>

                        <p className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                          <Briefcase className="h-4 w-4 shrink-0" />
                          <span>{item.role}</span>
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 shrink-0">
                        <span className="inline-flex items-center gap-1.5 font-mono-code">
                          <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.summary}
                    </p>

                    <div className="mt-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                        Key Contributions
                      </h4>
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {item.contributions.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/70 px-2.5 py-1 text-xs font-mono-code font-medium text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
