import React, { useState } from 'react';
import { SKILLS_DATA } from '../data/portfolioData.js';
import { TechLogo } from './TechIcons.jsx';
import { useReveal } from '../hooks/useReveal.js';

function SkillCard({ skill, description, visible, delay }) {
  return (
    <div
      style={{ transitionDelay: `${delay}ms` }}
      className={`group rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-blue-500/50 dark:border-white/10 dark:bg-[#0c1324] dark:hover:border-blue-400/45 dark:hover:bg-[#101930] reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-white/10 dark:bg-[#060a14]">
            <TechLogo id={skill.id} className="h-7 w-7" />
          </div>
          <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {skill.name}
          </h4>
        </div>
        <span className="font-code text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
          {skill.level}%
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {description}
      </p>

      <div
        className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
        role="progressbar"
        aria-label={`${skill.name} proficiency`}
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full origin-left rounded-full bg-[#0f2b66] dark:bg-[#173d8c] transition-transform duration-500 ease-out"
          style={{
            transform: visible ? `scaleX(${skill.level / 100})` : 'scaleX(0)',
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection({ t }) {
  const [ref, visible] = useReveal(0.1);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const showFrontend = categoryFilter === 'all' || categoryFilter === 'frontend';
  const showBackend = categoryFilter === 'all' || categoryFilter === 'backend';

  return (
    <section
      id="skills"
      ref={ref}
      className="cv-section relative overflow-hidden border-t border-slate-200 bg-slate-50 py-24 dark:border-white/5 dark:bg-[#05070e] lg:py-32 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="glow-purple pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full opacity-50"
      />
      <div
        aria-hidden="true"
        className="glow-red pointer-events-none absolute left-0 bottom-1/4 h-[380px] w-[380px] rounded-full opacity-45"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-code text-xs font-semibold tracking-[0.14em] text-blue-700 dark:text-blue-400">
              {t.skills.kicker}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.skills.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-[#0b1120]"
          >
            {[
              { id: 'all', label: t.skills.filterAll },
              { id: 'frontend', label: t.skills.filterFrontend },
              { id: 'backend', label: t.skills.filterBackend },
            ].map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 ${
                    active
                      ? 'bg-[#0f2b66] text-white border border-blue-400/45 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white'
                      : 'text-slate-600 hover:bg-white hover:text-[#0f2b66] dark:text-slate-400 dark:hover:bg-white dark:hover:text-[#0f2b66] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {showFrontend && (
          <div className="mt-14">
            <div className="mb-6 flex items-baseline justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="font-display text-xl font-semibold tracking-[0.06em] text-slate-900 dark:text-white">
                {t.skills.frontendHeading}
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t.skills.frontendSub}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SKILLS_DATA.frontend.map((skill, idx) => (
                <SkillCard
                  key={skill.id}
                  skill={skill}
                  description={t.skills.items[skill.id] || skill.focus}
                  visible={visible}
                  delay={idx * 45}
                />
              ))}
            </div>
          </div>
        )}

        {showBackend && (
          <div className="mt-14">
            <div className="mb-6 flex items-baseline justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <h3 className="font-display text-xl font-semibold tracking-[0.06em] text-slate-900 dark:text-white">
                {t.skills.backendHeading}
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t.skills.backendSub}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SKILLS_DATA.backend.map((skill, idx) => (
                <SkillCard
                  key={skill.id}
                  skill={skill}
                  description={t.skills.items[skill.id] || skill.focus}
                  visible={visible}
                  delay={idx * 60}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
