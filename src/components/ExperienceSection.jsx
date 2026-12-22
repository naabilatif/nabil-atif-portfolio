import React from 'react';
import { useReveal } from '../hooks/useReveal.js';

export default function ExperienceSection({ t }) {
  const [ref, visible] = useReveal(0.1);

  return (
    <section
      id="experience"
      ref={ref}
      className="cv-section relative overflow-hidden border-t border-slate-200 bg-slate-50 py-24 dark:border-white/5 dark:bg-[#05070e] lg:py-32 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="glow-blue pointer-events-none absolute left-1/2 top-16 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-45"
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <div className="text-center">
          <p className="font-code text-xs font-semibold tracking-[0.14em] text-blue-700 dark:text-blue-400">
            {t.experience.kicker}
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.experience.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {t.experience.subtitle}
          </p>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute start-5 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-violet-500/50 to-red-500/55 sm:start-8"
          />

          <div className="space-y-8">
            {t.experience.items.map((item, idx) => (
              <div
                key={item.index}
                style={{ transitionDelay: `${idx * 65}ms` }}
                className={`relative flex gap-6 ps-14 sm:gap-8 sm:ps-20 reveal-base ${
                  visible ? 'reveal-visible' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute start-[11px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-red-500/60 bg-slate-50 dark:bg-[#05070e] sm:start-[23px]"
                >
                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-red-500" />
                </div>

                <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-400/50 dark:border-white/10 dark:bg-[#0b1120] dark:hover:border-blue-400/35 dark:hover:bg-[#0f172a] sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {item.index}. {item.title}
                    </h3>
                    <span className="font-code text-xs font-medium text-blue-700 dark:text-blue-300">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
                    {item.description}
                  </p>
                  <p className="mt-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {item.topics.join('  ·  ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
