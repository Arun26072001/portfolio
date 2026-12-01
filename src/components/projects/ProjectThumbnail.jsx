import { Compass, Film, KanbanSquare, ShieldCheck, Users } from 'lucide-react';

const ICON_MAP = {
  shield: ShieldCheck,
  users: Users,
  compass: Compass,
  kanban: KanbanSquare,
  film: Film,
};

/**
 * Renders a crisp, custom architectural SVG/UI thumbnail per project
 * so cards never suffer from broken external image links.
 */
export function ProjectThumbnail({ project }) {
  const Icon = ICON_MAP[project.theme?.icon] || ShieldCheck;

  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-700/60 bg-gradient-to-br ${project.theme.gradient} p-4`}
    >
      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 bg-grid-pattern"
        aria-hidden="true"
      />

      {/* Simulated application window frame */}
      <div className="relative flex h-full w-full flex-col justify-between rounded-xl border border-white/30 dark:border-white/10 bg-white/75 dark:bg-slate-950/75 p-3.5 backdrop-blur-md shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-md bg-slate-900/5 dark:bg-white/10 px-2 py-0.5 text-[10px] font-mono-code text-slate-600 dark:text-slate-300">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-3 my-auto">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 shadow-inner"
            style={{ backgroundColor: `${project.theme.accentColor}22` }}
          >
            <Icon className="h-6 w-6" style={{ color: project.theme.accentColor }} />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="h-2.5 w-3/4 rounded-full bg-slate-900/15 dark:bg-white/15" />
            <div className="h-2 w-1/2 rounded-full bg-slate-900/10 dark:bg-white/10" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded bg-slate-900/5 dark:bg-white/10 px-1.5 py-0.5 text-[10px] font-mono-code text-slate-700 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
          {project.confidential && (
            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
              Enterprise
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
