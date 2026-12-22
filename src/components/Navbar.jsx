import React, { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData.js';

export default function Navbar({
  activeSection,
  theme,
  lang,
  t,
  onToggleTheme,
  onToggleLang,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/95 dark:bg-[#05070e]/95 border-b border-slate-200 dark:border-white/10 shadow-sm dark:shadow-lg dark:shadow-black/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:h-[72px] lg:gap-8 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          dir="ltr"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-brand brand-gradient-text inline-block pr-1 text-[26px] font-extrabold italic tracking-[0.06em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
        >
          NABIL ATIF
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const label = t.nav[link.id] || link.label;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`group relative py-1 text-xs font-semibold tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 ${
                  lang === 'ar' ? 'text-[13px] tracking-normal' : ''
                } ${
                  isActive
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-red-500 transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Toggle + Theme Toggle + Contact Button + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white/90 px-3 text-xs font-bold text-slate-800 whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:border-blue-500 hover:text-blue-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-blue-400/60 dark:hover:text-white"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t.toggles.switchLang}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? t.toggles.switchToLight : t.toggles.switchToDark
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/90 text-slate-800 shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:border-blue-500 hover:text-blue-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-blue-400/60 dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden lg:inline-flex items-center justify-center rounded-lg border border-blue-500/40 bg-[#0f2b66] px-4 py-2 text-xs font-semibold tracking-[0.06em] text-white whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-105 active:scale-95 hover:bg-white hover:text-[#0f2b66] hover:border-slate-300 dark:hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            {t.nav.contact}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/90 text-slate-900 transition-colors hover:bg-slate-100 lg:hidden dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`overflow-hidden transition-all duration-200 lg:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-7xl flex-col gap-1 border-t border-slate-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#05070e]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`flex h-11 items-center rounded-lg px-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-800 dark:bg-blue-600/15 dark:text-blue-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                {t.nav[link.id] || link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
