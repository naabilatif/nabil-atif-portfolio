import React, { useState } from 'react';
import { Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';
import { downloadDeveloperCv } from '../utils/downloadCv.js';
import { useReveal } from '../hooks/useReveal.js';

export default function AboutSection({ t, onNotify }) {
  const [ref, visible] = useReveal();
  const [imgFailed, setImgFailed] = useState(false);

  const handleDownloadCv = () => {
    downloadDeveloperCv();
    if (onNotify) {
      onNotify(t.about.cvNotice);
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      ref={ref}
      className="cv-section relative overflow-hidden bg-[#f4f7fb] py-24 dark:bg-[#060913] lg:py-32 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16 reveal-base ${
            visible ? 'reveal-visible' : ''
          }`}
        >
          {/* Portrait Pedestal */}
          <div className="relative flex justify-center lg:col-span-5">
            <div className="relative flex w-full max-w-[380px] items-end justify-center overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-200/80 via-white to-[#f4f7fb] pt-8 dark:border-white/10 dark:from-[#0f172f] dark:via-[#090e1d] dark:to-[#060913]">
              <div
                aria-hidden="true"
                className="glow-tri pointer-events-none absolute top-6 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full"
              />
              {!imgFailed ? (
                <img
                  src={PROFILE.portraitCutout}
                  alt="Nabil Atif studio portrait"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="portrait-bottom-fade relative z-10 h-auto w-[90%] object-contain"
                />
              ) : (
                <div className="flex aspect-[3/4] w-full items-center justify-center p-10 text-center">
                  <span className="font-display text-xl font-bold text-slate-700 dark:text-slate-300">
                    {PROFILE.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* About Copy */}
          <div className="lg:col-span-7">
            <p className="font-code text-xs font-semibold tracking-[0.14em] text-blue-700 dark:text-blue-400">
              {t.about.kicker}
            </p>
            <h2
              dir="ltr"
              className="mt-3 font-brand brand-gradient-text inline-block pr-2 text-5xl font-extrabold italic tracking-[0.02em] sm:text-6xl"
            >
              NABIL ATIF
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.85] text-slate-700 dark:text-slate-300 sm:text-lg">
              {t.about.bio}
            </p>

            {/* Focus Areas */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-y border-slate-200 py-6 dark:border-white/10 sm:grid-cols-3">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {t.about.focusTitle1}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {t.about.focusDesc1}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {t.about.focusTitle2}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {t.about.focusDesc2}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {t.about.focusTitle3}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {t.about.focusDesc3}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleDownloadCv}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-blue-400/45 bg-[#0f2b66] px-6 py-3 text-sm font-semibold tracking-[0.03em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Download className="h-4 w-4" />
                <span>{t.about.downloadCv}</span>
              </button>
              <button
                type="button"
                onClick={scrollToContact}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-blue-500/35 bg-[#0a1a3d] px-6 py-3 text-sm font-semibold tracking-[0.03em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Mail className="h-4 w-4 text-blue-300 transition-colors duration-150 group-hover:text-[#0f2b66]" />
                <span>{t.about.contactMe}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
