import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, FileText, Mail, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function RecruiterPitchModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const { recruiterPitch, profile } = portfolioData;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(recruiterPitch.copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_) {}
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-pitch-title"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />

      <section className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto p-6 md:p-7 rounded-2xl bg-[#0a101f] border border-slate-700/60 shadow-2xl text-slate-200 z-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close recruiter pitch"
          className="absolute right-4 top-4 w-8 h-8 rounded-lg grid place-items-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 text-violet-400 font-mono font-extrabold text-[10px] tracking-[0.14em] mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          RECRUITER &amp; HIRING MANAGER FAST-TRACK
        </div>

        <h2
          id="recruiter-pitch-title"
          className="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight"
        >
          {profile.name} · 60-Second
          <br />
          Executive Pitch
        </h2>

        <p className="text-xs text-slate-400 mt-2">
          Tailored for Technical Recruiters, Engineering Managers, and FAANG Hiring Committees.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">
          {recruiterPitch.stats.map((s) => (
            <div key={s.label} className="p-3 rounded-lg bg-[#10192d] border border-[#22304b]">
              <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                {s.label}
              </span>
              <strong className={`block mt-1 text-xs leading-snug ${s.color}`}>{s.value}</strong>
            </div>
          ))}
        </div>

        <div className="mt-4 p-4 rounded-xl bg-indigo-500/10 border border-indigo-400/35">
          <span className="block font-mono text-[9px] uppercase tracking-wider text-indigo-300 font-bold">
            Executive Summary (Ready for Hiring Manager)
          </span>
          <p className="mt-2 text-xs leading-relaxed text-slate-200">
            {recruiterPitch.executiveSummary}
          </p>
        </div>

        <div className="mt-5 mb-2 font-mono text-[9px] uppercase tracking-wider text-slate-400 font-bold">
          Top 5 Proven Impact Highlights
        </div>

        <ul className="space-y-2">
          {recruiterPitch.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full h-10 mt-5 rounded-lg flex items-center justify-center gap-2 text-white text-xs font-extrabold bg-gradient-to-r from-indigo-600 to-violet-600 hover:-translate-y-0.5 transition-all"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied to Clipboard' : 'Copy Summary for Slack / Email / Hiring Manager'}</span>
        </button>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mt-4">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-violet-300"
          >
            <FileText className="w-3.5 h-3.5" />
            Open ATS-Optimized Clean Resume
          </a>
          <a
            href={`mailto:${profile.email}?subject=Senior%20Data%20Engineer%20Opportunity`}
            className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-violet-300"
          >
            <Mail className="w-3.5 h-3.5" />
            Email Directly to Schedule Chat
          </a>
        </div>
      </section>
    </div>
  );
}
