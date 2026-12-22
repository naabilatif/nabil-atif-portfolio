import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import TechMarquee from './components/TechMarquee.jsx';
import AboutSection from './components/AboutSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import LiquidGlassShowcase from './components/LiquidGlassShowcase.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import QuoteSection from './components/QuoteSection.jsx';
import Footer from './components/Footer.jsx';
import { NAV_LINKS } from './data/portfolioData.js';
import { TRANSLATIONS } from './data/translations.js';

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [notice, setNotice] = useState('');
  const [theme, setTheme] = useState(getInitialTheme);
  const [lang, setLang] = useState(getInitialLang);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (typeof IntersectionObserver === 'undefined' || sections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const showNotice = (message) => setNotice(message);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 3400);
    return () => clearTimeout(timer);
  }, [notice]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900 dark:bg-[#05070e] dark:text-[#f8fafc] transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        lang={lang}
        t={t}
        onToggleTheme={toggleTheme}
        onToggleLang={toggleLang}
      />

      <main>
        <HeroSection t={t} lang={lang} />
        <TechMarquee />
        <AboutSection t={t} onNotify={showNotice} />
        <SkillsSection t={t} />
        <LiquidGlassShowcase t={t} />
        <ProjectsSection t={t} onNotify={showNotice} />
        <ExperienceSection t={t} />
        <ContactSection t={t} onNotify={showNotice} />
        <QuoteSection lang={lang} />
      </main>

      <Footer t={t} onNotify={showNotice} />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[120] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-xl border border-blue-500/35 bg-white px-5 py-3.5 text-center text-xs font-medium text-slate-900 shadow-lg dark:border-blue-400/35 dark:bg-[#0b1224] dark:text-slate-100 sm:text-sm"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
