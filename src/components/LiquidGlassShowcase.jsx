import React, { useState } from 'react';
import LiquidGlassDemo from './liquid-glass-demo.tsx';

export default function LiquidGlassShowcase({ t }) {
  const [shape, setShape] = useState('circle');

  return (
    <section
      id="lab"
      className="cv-section relative overflow-hidden border-t border-slate-200 bg-slate-50 py-24 dark:border-white/5 dark:bg-[#05070e] lg:py-28 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-code text-xs font-semibold tracking-[0.14em] text-blue-700 dark:text-blue-400">
              {t.liquidGlass.kicker}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.liquidGlass.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {t.liquidGlass.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Liquid glass lens shape"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-[#0b1120]"
          >
            {[
              { id: 'circle', label: t.liquidGlass.circle },
              { id: 'pill', label: t.liquidGlass.pill },
            ].map((item) => {
              const active = shape === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setShape(item.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 ${
                    active
                      ? 'bg-[#0f2b66] text-white border border-blue-400/45 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white'
                      : 'text-slate-600 hover:bg-white hover:text-[#0f2b66] dark:text-slate-400 dark:hover:bg-white dark:hover:text-[#0f2b66] border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 shadow-lg dark:border-white/10 dark:shadow-2xl dark:shadow-black/50">
          <LiquidGlassDemo shape={shape} />
        </div>
      </div>
    </section>
  );
}
