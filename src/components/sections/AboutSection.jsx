import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { CheckCircle2, Cpu, Database, Lock, Sparkles } from 'lucide-react';
import { ABOUT_INFO } from '../../config/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!inView || reducedMotion) return undefined;

    const duration = 900;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, reducedMotion]);

  const shownValue = reducedMotion ? value : displayValue;

  return (
    <span ref={ref} className="tabular-nums">
      {shownValue}
      {suffix}
    </span>
  );
}

const STAT_ICONS = [Sparkles, Cpu, Database, Lock];

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ABOUT_INFO.eyebrow}
          title={ABOUT_INFO.heading}
          description="Combining clean frontend craftsmanship with resilient backend engineering and database performance."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Column */}
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              {ABOUT_INFO.paragraphs.map((text, index) => (
                <p
                  key={index}
                  className="text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {text}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-3.5">
                  Core Engineering Focus
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {ABOUT_INFO.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Animated Configurable Statistics Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_INFO.stats.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <Reveal key={stat.id} delay={idx * 0.08}>
                  <div className="glass-card group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {stat.note}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
