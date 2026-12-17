import { useEffect, useState } from 'react';
import { FileText, Moon, Sparkles, Sun } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isLight, onToggleTheme, onOpenPitch }) {
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4">
      <nav className="max-w-6xl mx-auto flex items-center justify-between gap-3 glass-panel px-4 md:px-6 py-3 rounded-2xl">
        <a
          href="#hero"
          aria-label={`${portfolioData.profile.name} — Home`}
          className="group flex items-center gap-3 text-sm font-bold tracking-wide shrink-0"
          style={{ color: 'var(--text-heading)' }}
        >
          <span className="w-8 h-8 rounded-lg grid place-items-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <span className="text-xs font-black">{portfolioData.profile.initials}</span>
          </span>
          <span className="hidden sm:inline uppercase">{portfolioData.profile.name}</span>
        </a>

        <div className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link transition-colors ${activeId === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            className="w-9 h-9 grid place-items-center rounded-xl border transition-all hover:-translate-y-0.5 hover:text-indigo-500"
            style={{
              borderColor: 'var(--line)',
              background: 'var(--surface)',
              color: 'var(--text-soft)',
            }}
          >
            {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenPitch}
            className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 rounded-lg text-[11px] font-extrabold text-violet-300 bg-indigo-500/10 border border-indigo-400/35 hover:bg-indigo-500/20 hover:text-white transition-all hover:-translate-y-0.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Recruiter Pitch</span>
          </button>

          <a
            href={portfolioData.profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 rounded-lg text-[11px] font-extrabold text-white bg-gradient-to-r from-indigo-600 to-violet-600 border border-violet-500/50 shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ATS Resume</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
