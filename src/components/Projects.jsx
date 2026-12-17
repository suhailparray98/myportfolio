import { useState } from 'react';
import { ArrowUpRight, Bot, CheckCircle2, Database, HeartPulse, Layers, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICONS = { Database, HeartPulse, Bot };

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', ...new Set(portfolioData.projects.map((p) => p.category))];
  const visibleProjects =
    filter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  const handleMouseMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="projects" className="reveal py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <div className="section-kicker justify-center mb-4">SELECTED ARCHITECTURE &amp; BUILDS</div>
        <h2
          className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3"
          style={{ color: 'var(--text-heading)' }}
        >
          <Layers className="text-indigo-400" /> Featured Projects
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                filter === cat
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20'
                  : 'glass-panel hover:border-indigo-400/40'
              }`}
              style={filter === cat ? undefined : { color: 'var(--text-soft)' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {visibleProjects.map((project) => {
          const Icon = ICONS[project.icon] || Database;
          return (
            <article
              key={project.id}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="glass-panel spotlight p-6 rounded-3xl flex flex-col justify-between group transition-transform duration-200"
            >
              <div>
                <div
                  className={`h-44 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-6 overflow-hidden border transition-all`}
                >
                  <Icon
                    className={`w-16 h-16 ${project.iconColor} group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="text-xl font-bold" style={{ color: 'var(--text-heading)' }}>
                  {project.title}
                </h3>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {project.summary}
                </p>
              </div>

              <div
                className="mt-6 pt-4 border-t flex items-center justify-between gap-2"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className={`flex flex-wrap gap-1.5 text-xs font-mono ${project.tagColor}`}>
                  {project.tags.join(' • ')}
                </div>

                {project.badge ? (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs text-amber-400 font-semibold hover:underline shrink-0"
                  >
                    {project.badge}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm flex items-center gap-1 shrink-0"
                  >
                    Details <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Project Architecture Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          />
          <div className="relative w-full max-w-xl glass-panel rounded-3xl p-7 z-10 border border-indigo-400/25">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-9 h-9 rounded-lg grid place-items-center hover:bg-white/10 transition-colors"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-indigo-400">
              {selectedProject.category} Case Study
            </span>
            <h3 className="text-2xl font-black mt-1" style={{ color: 'var(--text-heading)' }}>
              {selectedProject.title}
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-indigo-400 mb-1">
                  Problem
                </p>
                <p>{selectedProject.details.problem}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-400 mb-1">
                  Architecture &amp; Stack
                </p>
                <p>{selectedProject.details.architecture}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 mb-2">
                  Measurable Impact
                </p>
                <ul className="space-y-1.5">
                  {selectedProject.details.impact.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
