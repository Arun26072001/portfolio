import { Code2, Database, Layers, Server, ShieldCheck, Wrench } from 'lucide-react';
import { SKILLS_CATEGORIES } from '../../config/portfolio';
import { TechIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const CATEGORY_ICON_MAP = {
  frontend: Layers,
  backend: Server,
  databases: Database,
  security: ShieldCheck,
  tools: Wrench,
  languages: Code2,
};

const LEVEL_STYLES = {
  Core: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  Proficient: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  Familiar: 'border-slate-400/30 bg-slate-500/10 text-slate-600 dark:text-slate-300',
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Frameworks & Engineering Stack"
          description="Categorized by architecture layer and practical production experience rather than arbitrary percentage bars."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS_CATEGORIES.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 0.06}>
                <div className="glass-card group flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                        <CategoryIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs font-mono-code text-slate-500 dark:text-slate-400">
                          {category.level}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-cyan-500/40"
                      >
                        <TechIcon techKey={skill.key} className="h-3.5 w-3.5" />
                        <span>{skill.name}</span>
                        <span
                          className={`rounded-md border px-1.5 py-0.5 text-[10px] font-mono-code ${
                            LEVEL_STYLES[skill.level] || LEVEL_STYLES.Proficient
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
