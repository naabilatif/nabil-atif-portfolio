import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData.js';

export default function HeroSection({ t, lang }) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const roles = t.hero.roles;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#eef3fb] dark:bg-[#05070e] pt-20 pb-0 lg:pt-24 transition-colors duration-200"
    >
      {/* Desktop PC Coding Setup Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {!bgFailed && (
          <img
            src={PROFILE.heroWorkspaceBg}
            alt="Modern desktop PC workstation displaying colorful programming code"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-[52%_38%] opacity-20 dark:opacity-78"
          />
        )}

        {/* Dual-theme measured scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4f7fb]/95 via-[#f4f7fb]/82 to-[#e8eef9]/75 dark:from-[#05070e]/92 dark:via-[#05070e]/56 dark:to-[#05070e]/68" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f4f7fb] via-transparent to-[#f4f7fb]/75 dark:from-[#05070e] dark:via-transparent dark:to-[#05070e]/65" />

        {/* Zero-cost radial gradient lighting */}
        <div className="glow-blue absolute left-[42%] top-[10%] h-[500px] w-[540px] -translate-x-1/2 rounded-full" />
        <div className="glow-purple absolute right-[6%] top-[16%] h-[440px] w-[440px] rounded-full" />
        <div className="glow-red absolute left-[8%] bottom-[8%] h-[380px] w-[400px] rounded-full" />
      </div>

      {/* Crisp Static 3D-Angled Code Cards */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
      >
        <div
          className={`absolute top-[15%] z-10 w-[250px] -rotate-2 rounded-xl border border-blue-500/25 bg-white/90 p-4 shadow-md dark:border-blue-400/25 dark:bg-[#070d1c]/90 dark:shadow-none ${
            lang === 'ar' ? 'left-[29%]' : 'left-[43%]'
          }`}
        >
          <div className="mb-2.5 flex items-center gap-1.5 opacity-80">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="ml-2 font-code text-[10px] text-slate-500 dark:text-slate-400">
              App.jsx
            </span>
          </div>
          <pre className="font-code text-[11px] leading-[1.55] text-slate-800 dark:text-slate-200">
            <span className="text-violet-600 dark:text-violet-400">export default</span>{' '}
            <span className="text-blue-600 dark:text-blue-400">function</span>{' '}
            <span className="text-sky-700 dark:text-sky-300">Portfolio</span>() {'{\n'}
            {'  '}
            <span className="text-violet-600 dark:text-violet-400">return</span> (
            {'\n'}
            {'    '}&lt;<span className="text-blue-700 dark:text-blue-300">Hero3D</span>
            {'\n'}
            {'      '}name=<span className="text-emerald-700 dark:text-emerald-300">&quot;NABIL ATIF&quot;</span>
            {'\n'}
            {'      '}stack=<span className="text-emerald-700 dark:text-emerald-300">&quot;Full-Stack&quot;</span>
            {'\n'}
            {'    '}/&gt;
            {'\n'}
            {'  '});
            {'\n'}
            {'}'}
          </pre>
        </div>

        <div
          className={`absolute top-[20%] z-10 w-[215px] rotate-2 rounded-xl border border-violet-500/25 bg-white/90 p-3.5 shadow-md dark:border-violet-400/25 dark:bg-[#090c1e]/90 dark:shadow-none ${
            lang === 'ar' ? 'left-[4%]' : 'right-[4%]'
          }`}
        >
          <div className="mb-2 font-code text-[10px] text-violet-600 dark:text-violet-300/85">
            server.js
          </div>
          <pre className="font-code text-[10.5px] leading-[1.55] text-slate-800 dark:text-slate-200">
            <span className="text-blue-600 dark:text-blue-400">app</span>.
            <span className="text-sky-700 dark:text-sky-300">get</span>(
            <span className="text-emerald-700 dark:text-emerald-300">&apos;/api/build&apos;</span>,
            {'\n'}
            {'  '}(req, res) =&gt; {'{\n'}
            {'    '}res.<span className="text-sky-700 dark:text-sky-300">json</span>(
            {'{ ok: true }'});
            {'\n'}
            {'  }'}
            );
          </pre>
        </div>

        <div
          className={`absolute bottom-[13%] z-20 w-[230px] rotate-1 rounded-xl border border-red-500/25 bg-white/90 p-3.5 shadow-md dark:border-red-400/25 dark:bg-[#090b19]/90 dark:shadow-none ${
            lang === 'ar' ? 'left-[32%]' : 'left-[45%]'
          }`}
        >
          <pre className="font-code text-[10.5px] leading-[1.55] text-slate-800 dark:text-slate-200">
            <span className="text-violet-600 dark:text-violet-400">const</span> skills = [
            {'\n'}
            {'  '}
            <span className="text-sky-700 dark:text-sky-300">&apos;React.js&apos;</span>,{' '}
            <span className="text-sky-700 dark:text-sky-300">&apos;Next.js&apos;</span>,
            {'\n'}
            {'  '}
            <span className="text-emerald-700 dark:text-emerald-300">&apos;Node.js&apos;</span>,{' '}
            <span className="text-emerald-700 dark:text-emerald-300">&apos;Express.js&apos;</span>
            {'\n'}];
          </pre>
        </div>

        <span className="absolute left-[38%] top-[44%] font-code text-2xl font-semibold text-red-500/60 dark:text-red-400/65">
          &lt;/&gt;
        </span>
        <span className="absolute right-[35%] top-[13%] font-code text-xl font-semibold text-violet-600/55 dark:text-violet-400/60">
          {'{ }'}
        </span>
      </div>

      {/* Foreground Content Split */}
      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-6 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Typography Column */}
        <div className="flex flex-col justify-center pb-4 pt-10 lg:col-span-7 lg:self-center lg:pb-16 lg:pt-0">
          <div className="hero-name-depth" dir="ltr">
            <h1
              className="font-brand inline-block text-[clamp(4rem,9vw,7.9rem)] font-extrabold italic leading-[0.86] tracking-[0.04em]"
              style={{ textWrap: 'balance' }}
            >
              <span className="brand-gradient-text hero-gradient-animate block pr-3">
                NABIL ATIF
              </span>
            </h1>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 flex items-center gap-2"
          >
            <span className="h-[2.5px] w-20 bg-gradient-to-r from-blue-600 via-violet-500 to-purple-500 dark:from-blue-400 dark:via-violet-500 dark:to-purple-500" />
            <span className="h-[2.5px] w-7 bg-blue-400/80 dark:bg-blue-300/70" />
          </div>

          {/* Vertically Stacked Animated Developer Titles */}
          <div
            aria-label="Developer roles"
            className={`mt-6 flex flex-col items-start gap-2.5 ${
              lang === 'ar'
                ? 'border-r border-blue-500/35 pr-4'
                : 'border-l border-blue-500/35 pl-4'
            }`}
          >
            <span className="role-item role-delay-1 font-display text-base font-bold tracking-[0.16em] text-blue-700 dark:text-blue-300 sm:text-xl">
              {roles[0]}
            </span>
            <span className="role-item role-delay-2 role-outline font-display text-base font-extrabold tracking-[0.14em] sm:text-xl">
              {roles[1]}
            </span>
            <span className="role-item role-delay-3 font-brand text-xl font-extrabold italic tracking-[0.12em] text-violet-700 dark:text-violet-300 sm:text-2xl">
              {roles[2]}
            </span>
            <span className="role-item role-delay-4 font-code text-sm font-semibold tracking-[0.14em] text-sky-700 dark:text-sky-300 sm:text-base">
              {roles[3]}
            </span>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            {t.hero.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-blue-400/45 bg-[#0f2b66] px-7 py-3.5 text-sm font-semibold tracking-[0.04em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <span>{t.hero.viewProjects}</span>
              <ArrowRight
                className={`h-4 w-4 transition-transform duration-150 ${
                  lang === 'ar'
                    ? 'rotate-180 group-hover:-translate-x-1'
                    : 'group-hover:translate-x-1'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-blue-500/35 bg-[#0a1a3d] px-7 py-3.5 text-sm font-semibold tracking-[0.04em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <Mail className="h-4 w-4 text-blue-300 transition-colors duration-150 group-hover:text-[#0f2b66]" />
              <span>{t.hero.contactMe}</span>
            </button>
          </div>
        </div>

        {/* Portrait Column */}
        <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end">
          <div
            aria-hidden="true"
            className="glow-tri pointer-events-none absolute bottom-4 left-1/2 h-[420px] w-[380px] -translate-x-1/2 rounded-full lg:h-[520px] lg:w-[460px]"
          />

          <div className="relative z-20 flex w-full max-w-[360px] items-end justify-center sm:max-w-[420px] lg:max-w-[500px]">
            {!portraitFailed ? (
              <img
                src={PROFILE.portraitCutout}
                alt="Portrait of Nabil Atif, Full-Stack and Front-End Developer"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="portrait-bottom-fade block h-auto w-full select-none object-contain"
              />
            ) : (
              <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-white/10 dark:bg-[#0b1224]/85">
                <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {PROFILE.name}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
