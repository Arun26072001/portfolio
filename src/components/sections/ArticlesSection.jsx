import { useEffect, useState } from 'react';
import { BookOpen, Calendar, Clock, ExternalLink, FileText, X } from 'lucide-react';
import { ARTICLES_DATA } from '../../config/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function ArticleOutlineModal({ article, onClose }) {
  useEffect(() => {
    if (!article) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-outline-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0B1120] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="rounded-full bg-cyan-500/10 px-3 py-0.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                {article.category}
              </span>
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                Draft Article Idea
              </span>
            </div>
            <h3
              id="article-outline-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              {article.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article preview"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {article.description}
        </p>

        <div className="mt-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Planned Article Outline
          </h4>
          <ol className="space-y-2.5 list-decimal list-inside text-sm text-slate-700 dark:text-slate-300">
            {article.outline.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </div>

        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          This topic is currently a draft outline. Once published on Medium, Dev.to, Hashnode, or LinkedIn, add its URL in{' '}
          <code className="font-mono-code text-cyan-600 dark:text-cyan-400">src/config/portfolio.js</code>{' '}
          to link directly.
        </p>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 dark:bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-600 transition-colors cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}

export function ArticlesSection() {
  const [previewArticle, setPreviewArticle] = useState(null);

  return (
    <section id="articles" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Articles"
          title="Technical Writing & Engineering Notes"
          description="Draft article outlines and upcoming deep dives ready to link to Medium, Dev.to, Hashnode, or LinkedIn once published."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES_DATA.map((article, idx) => {
            const isPublished = Boolean(article.externalUrl);
            return (
              <Reveal key={article.id} delay={idx * 0.06}>
                <article className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-500/40">
                  {/* Cover Visual */}
                  <div
                    className={`relative flex h-40 flex-col justify-between bg-gradient-to-br ${article.accent} p-5 border-b border-slate-200/70 dark:border-slate-800`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/80 dark:bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-slate-800 dark:text-slate-200 backdrop-blur">
                        {article.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono-code font-semibold ${
                          isPublished
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {isPublished ? article.platform : 'Draft'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                      <BookOpen className="h-5 w-5 text-cyan-500" />
                      <span className="text-xs font-mono-code opacity-80">
                        {isPublished ? 'Published Article' : 'Topic Outline'}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readingTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                      {article.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                      {article.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                      {isPublished ? (
                        <a
                          href={article.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                        >
                          <span>Read Article</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPreviewArticle(article)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 transition-colors cursor-pointer"
                        >
                          <FileText className="h-4 w-4" />
                          <span>Read Article Outline</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {previewArticle && (
        <ArticleOutlineModal
          article={previewArticle}
          onClose={() => setPreviewArticle(null)}
        />
      )}
    </section>
  );
}
