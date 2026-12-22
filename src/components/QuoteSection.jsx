import React from 'react';
import { INSPIRATIONAL_QUOTE } from '../data/portfolioData.js';
import { useReveal } from '../hooks/useReveal.js';

export default function QuoteSection() {
  const [ref, visible] = useReveal(0.15);

  return (
    <section
      aria-label="Personal quote"
      ref={ref}
      className="cv-section relative overflow-hidden border-t border-slate-200 bg-slate-50 py-24 dark:border-white/10 dark:bg-[#05070e] lg:py-28 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="glow-tri pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <div
          className={`rounded-3xl border border-red-500/20 bg-white px-6 py-12 dark:bg-gradient-to-b dark:from-[#0d1120] dark:via-[#090d19] dark:to-[#0c0a14] sm:px-12 sm:py-16 reveal-base ${
            visible ? 'reveal-visible' : ''
          }`}
        >
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-xl font-semibold leading-[1.95] text-slate-900 dark:text-white sm:text-2xl lg:text-[26px]"
          >
            &ldquo;{INSPIRATIONAL_QUOTE.arabic}&rdquo;
          </p>

          <div
            aria-hidden="true"
            className="mx-auto my-8 h-px w-32 bg-gradient-to-r from-transparent via-red-500/80 to-transparent"
          />

          <p
            dir="ltr"
            lang="en"
            className="mx-auto max-w-2xl text-sm leading-[1.85] text-slate-600 dark:text-slate-300 sm:text-base"
          >
            &ldquo;{INSPIRATIONAL_QUOTE.english}&rdquo;
          </p>

          <p
            dir="ltr"
            className="mt-8 font-brand brand-gradient-text inline-block pr-1 text-2xl font-extrabold italic tracking-[0.08em]"
          >
            NABIL ATIF
          </p>
        </div>
      </div>
    </section>
  );
}
