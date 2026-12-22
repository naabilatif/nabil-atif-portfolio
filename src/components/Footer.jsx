import React from 'react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData.js';
import { SocialIcon } from './TechIcons.jsx';

export default function Footer({ t, onNotify }) {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSocialClick = () => {
    if (onNotify) onNotify(t.contact.socialPlaceholder);
  };

  return (
    <footer className="border-t border-slate-200 bg-[#e8eef7] py-14 dark:border-white/10 dark:bg-[#04060c] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div>
            <a
              href="#home"
              dir="ltr"
              onClick={(e) => handleNavClick(e, '#home')}
              className="font-brand brand-gradient-text inline-block pr-1 text-3xl font-extrabold italic tracking-[0.06em]"
            >
              NABIL ATIF
            </a>
            <div className="mt-4 flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={`mailto:${PROFILE.email}`}
                dir="ltr"
                className="w-fit transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                dir="ltr"
                className="w-fit font-code tabular-nums transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-semibold tracking-[0.08em] text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                {t.nav[link.id] || link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {PROFILE.socials.map((social) =>
              social.href ? (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-white"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              ) : (
                <button
                  key={social.id}
                  type="button"
                  onClick={handleSocialClick}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-white"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </button>
              )
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-slate-300/70 pt-6 text-center text-xs text-slate-600 dark:border-white/10 dark:text-slate-500 sm:text-start">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
