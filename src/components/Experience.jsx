import { Briefcase, CalendarDays, GraduationCap, MapPin, UsersRound } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience, education } = portfolioData;

  return (
    <section id="experience" className="reveal py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <div className="section-kicker justify-center mb-4">
          CAREER JOURNEY · DELIVERY · LEADERSHIP
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3"
          style={{ color: 'var(--text-heading)' }}
        >
          <Briefcase className="text-indigo-400" /> Work Experience &amp; Leadership
        </h2>
        <p className="max-w-2xl mx-auto mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          A progression from application development to data engineering, platform ownership, and
          technical leadership.
        </p>
      </div>

      <div className="space-y-7">
        {experience.map((job) => (
          <article key={job.id} className="experience-card glass-panel rounded-3xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="min-w-0">
                {job.current && (
                  <div className="mb-2">
                    <span className="experience-status current">CURRENT</span>
                  </div>
                )}
                <h3
                  className="text-2xl md:text-3xl font-black tracking-tight"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {job.role}
                </h3>
                <p className="text-base md:text-lg mt-1 font-medium" style={{ color: 'var(--text-soft)' }}>
                  {job.company} <span className={job.accentDot}>•</span> Client: {job.client}
                </p>
              </div>

              <div
                className="flex flex-col md:items-end gap-1.5 font-mono text-xs font-semibold shrink-0"
                style={{ color: 'var(--text-muted)' }}
              >
                <div className="flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4 text-indigo-400" />
                  <span>{job.period}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span>{job.location}</span>
                </div>
              </div>
            </div>

            <div className="h-px my-5" style={{ background: 'var(--line)' }} />

            {job.leadership && (
              <div className="flex items-center gap-2.5 px-4 py-3 mb-4 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-sm">
                <UsersRound className="w-4 h-4 text-cyan-400 shrink-0" />
                <span style={{ color: 'var(--text-soft)' }}>
                  <strong style={{ color: 'var(--text-heading)' }}>Leadership Responsibility:</strong>{' '}
                  {job.leadership}
                </span>
              </div>
            )}

            <div className="experience-highlights flex flex-wrap gap-2 mb-5">
              {job.highlights.map((h) => (
                <span key={h}>✓ {h}</span>
              ))}
            </div>

            <ul className="list-disc pl-5 space-y-2 text-[0.95rem] leading-relaxed" style={{ color: 'var(--text-soft)' }}>
              {job.bullets.map((bullet, idx) => (
                <li key={idx} className="marker:text-indigo-400">
                  {bullet}
                </li>
              ))}
            </ul>

            <div
              className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t font-mono text-xs font-semibold"
              style={{ borderColor: 'var(--line)', color: 'var(--text-soft)' }}
            >
              <span className="text-[11px] tracking-widest mr-1" style={{ color: 'var(--text-muted)' }}>
                TECH STACK:
              </span>
              {job.tech.map((t, i) => (
                <span key={t} className="flex items-center gap-2">
                  {i > 0 && <span style={{ color: 'var(--text-muted)' }}>/</span>}
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Education */}
      <div className="mt-16">
        <div className="section-kicker mb-5">EDUCATION</div>
        <article className="experience-card glass-panel rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h3
                className="text-2xl md:text-3xl font-black tracking-tight"
                style={{ color: 'var(--text-heading)' }}
              >
                {education.degree}
              </h3>
              <p className="text-base md:text-lg mt-1 font-medium" style={{ color: 'var(--text-soft)' }}>
                {education.institution}
              </p>
            </div>
            <div
              className="flex flex-col md:items-end gap-1.5 font-mono text-xs font-semibold shrink-0"
              style={{ color: 'var(--text-muted)' }}
            >
              <div className="flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4 text-indigo-400" />
                <span>{education.period}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span>{education.score}</span>
              </div>
            </div>
          </div>
          <div className="h-px my-5" style={{ background: 'var(--line)' }} />
          <div className="experience-highlights flex flex-wrap gap-2">
            {education.highlights.map((h) => (
              <span key={h}>✓ {h}</span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
