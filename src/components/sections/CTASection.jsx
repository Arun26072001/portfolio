import { Briefcase, Download, Eye, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../config/portfolio';
import { downloadResume, viewResume } from '../../utils/resume';
import { Reveal } from '../ui/Reveal';

export function CTASection() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-8 sm:p-12 lg:p-14 text-white shadow-2xl">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300 mb-5">
                Open to New Challenges
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Let&apos;s Build Something Amazing Together
              </h2>

              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                I&apos;m actively interested in full-stack development opportunities, meaningful engineering collaborations, and innovative products where clean architecture and great UX matter.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all cursor-pointer"
                >
                  <Briefcase className="h-4 w-4" />
                  <span>Hire Me</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact Me</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    downloadResume(PERSONAL_INFO.resume.fileUrl, PERSONAL_INFO.resume.fileName)
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/25 transition-all cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => viewResume(PERSONAL_INFO.resume.fileUrl)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Resume</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
