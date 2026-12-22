import React, { useEffect, useState } from 'react';
import { Code2, ExternalLink, FolderClock, Mail, X } from 'lucide-react';
import { PROFILE, PROJECTS_DATA } from '../data/portfolioData.js';
import { SocialIcon } from './TechIcons.jsx';
import { useReveal } from '../hooks/useReveal.js';

function ProjectVisual({ project, large = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview screenshot`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
          large ? '' : 'group-hover:scale-105'
        }`}
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-center bg-gradient-to-br from-[#0d152a] via-[#090e1d] to-[#1a0d16] p-6">
      <div className="mb-3 flex items-center gap-2 text-xs text-red-300">
        <Code2 className="h-4 w-4" />
        <span className="font-code">{project.title}</span>
      </div>
      <pre className="overflow-hidden font-code text-[11px] leading-[1.65] text-slate-300 sm:text-xs">
        {project.codePreview || `// ${project.title}`}
      </pre>
    </div>
  );
}

export default function ProjectsSection({ t, onNotify }) {
  const [ref, visible] = useReveal(0.08);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleGitHubClick = (project) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (onNotify) {
      onNotify(
        `Placeholder link — add the GitHub URL for "${project.title}" in src/data/portfolioData.js.`
      );
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const hasProjects = PROJECTS_DATA.length > 0;
  const githubHref = PROFILE.socials.find((s) => s.id === 'github')?.href;

  return (
    <section
      id="projects"
      ref={ref}
      className="cv-section relative overflow-hidden border-t border-slate-200 bg-[#f4f7fb] py-24 dark:border-white/5 dark:bg-[#060913] lg:py-32 transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="glow-tri pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-code text-xs font-semibold tracking-[0.14em] text-red-600 dark:text-red-400">
              {t.projects.kicker}
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.projects.title}
            </h2>
          </div>
          {hasProjects && (
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.projects.subtitle}
            </p>
          )}
        </div>

        {!hasProjects ? (
          <div
            className={`mt-14 flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-20 text-center dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0c1122] dark:via-[#080c17] dark:to-[#110a14] sm:px-12 sm:py-24 reveal-base ${
              visible ? 'reveal-visible' : ''
            }`}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-50 text-red-600 dark:bg-red-600/10 dark:text-red-400">
              <FolderClock className="h-8 w-8" />
            </div>

            <h3 className="mt-7 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.projects.emptyTitle}
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {t.projects.emptyDesc}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {githubHref && (
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-blue-500/35 bg-[#0a1a3d] px-6 py-3 text-xs font-semibold tracking-[0.05em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white"
                >
                  <SocialIcon id="github" className="h-4 w-4" />
                  <span>{t.projects.viewGithub}</span>
                </a>
              )}
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-blue-400/45 bg-[#0f2b66] px-6 py-3 text-xs font-semibold tracking-[0.05em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Mail className="h-4 w-4" />
                <span>{t.projects.getInTouch}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PROJECTS_DATA.map((project, idx) => (
              <article
                key={project.id}
                style={{ transitionDelay: `${idx * 60}ms` }}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-150 hover:border-blue-400/50 dark:border-white/10 dark:bg-[#0b1120] reveal-base ${
                  visible ? 'reveal-visible' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100 text-left dark:border-white/10 dark:bg-[#070b15]"
                >
                  <ProjectVisual project={project} />
                </button>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-medium text-red-600 dark:text-red-300">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.summary}
                  </p>
                  <p className="mt-5 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {project.tech.join('  ·  ')}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-blue-400/45 bg-[#0f2b66] px-5 py-2.5 text-xs font-semibold tracking-[0.05em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{t.projects.liveDemo}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGitHubClick(project)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-5 py-2.5 text-xs font-semibold tracking-[0.05em] text-slate-900 whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-slate-200 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                    >
                      <SocialIcon id="github" className="h-4 w-4" />
                      <span>{t.projects.github}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/15 dark:bg-[#0a1020]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={t.projects.closePreview}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#05070e]/85 text-white transition-colors hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-900 dark:border-white/10 dark:bg-[#05070e]">
              <ProjectVisual project={selectedProject} large />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-red-600 dark:text-red-300">
                {selectedProject.category}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {selectedProject.details}
              </p>
              <p className="mt-5 text-xs font-medium text-slate-500 dark:text-slate-400">
                {selectedProject.tech.join('  ·  ')}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleGitHubClick(selectedProject)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 px-5 py-2.5 text-xs font-semibold text-slate-900 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-slate-200 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  <SocialIcon id="github" className="h-4 w-4" />
                  <span>{t.projects.viewRepo}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-blue-400/45 bg-[#0f2b66] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white"
                >
                  {t.projects.closePreview}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
