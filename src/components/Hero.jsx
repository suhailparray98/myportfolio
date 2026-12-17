import { Activity, ArrowDownRight, BriefcaseBusiness } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { profile } = portfolioData;

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 pt-28 pb-16 relative"
    >
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.25fr_.75fr] gap-10 items-center">
        <div className="reveal text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-[11px] font-bold tracking-[0.14em] text-emerald-400 border border-emerald-500/25 mb-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {profile.availability}
          </div>

          <div className="section-kicker mb-5">{profile.kicker}</div>

          <h1
            className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.98]"
            style={{ color: 'var(--text-heading)' }}
          >
            Building data systems
            <span className="block mt-2 bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent glow-text">
              that scale with the business.
            </span>
          </h1>

          <p
            className="mt-7 text-lg md:text-xl max-w-2xl leading-relaxed lg:mx-0 mx-auto"
            style={{ color: 'var(--text-muted)' }}
          >
            {profile.summaryShort}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold hover:opacity-90 transition-all hover:-translate-y-1 shadow-xl shadow-indigo-900/20"
            >
              Explore Engineering Work
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel font-semibold hover:border-indigo-400/40 transition-all"
              style={{ color: 'var(--text-soft)' }}
            >
              View Experience <BriefcaseBusiness className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap justify-center lg:justify-start gap-2">
            {profile.heroChips.map((chip) => (
              <span key={chip} className="tech-chip rounded-full px-3 py-1.5 text-xs font-medium">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div
          className="reveal hero-grid spotlight rounded-3xl p-6 md:p-7 shadow-2xl shadow-indigo-950/20"
          style={{ transitionDelay: '0.12s' }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-400">
                Engineering Snapshot
              </p>
              <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                What I bring to a data platform team
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-400/20 grid place-items-center text-indigo-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {profile.snapshotMetrics.map((m) => (
              <div key={m.label} className="metric rounded-2xl p-4">
                <div className="text-2xl font-black" style={{ color: 'var(--text-heading)' }}>
                  {m.value}
                  {m.suffix && <span className={m.color}>{m.suffix}</span>}
                </div>
                <div className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-5 p-4 rounded-2xl border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border-soft)' }}
          >
            <div
              className="flex items-center gap-2 text-xs mb-3"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Production mindset
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.productionMindset.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-2.5 py-1 rounded-lg border"
                  style={{
                    background: 'var(--panel)',
                    borderColor: 'var(--border-soft)',
                    color: 'var(--text-soft)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
