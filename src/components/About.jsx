import {
  BarChart3,
  Cloud,
  Database,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  User,
  Workflow,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICONS = {
  Cloud,
  Database,
  Layers,
  Workflow,
  RefreshCw,
  ShieldCheck,
  BarChart3,
  Sparkles,
};

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="reveal py-24 px-6 max-w-6xl mx-auto mt-8 md:mt-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="glass-panel p-8 rounded-3xl space-y-6">
          <h2
            className="text-3xl font-bold flex items-center gap-3"
            style={{ color: 'var(--text-heading)' }}
          >
            <User className="text-indigo-400" /> About Me
          </h2>

          <div className="space-y-4 leading-relaxed" style={{ color: 'var(--text-soft)' }}>
            {about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel p-4 rounded-xl"
                style={{ borderColor: 'var(--border-soft)' }}
              >
                <div className={`text-xl md:text-2xl font-bold ${stat.accent}`}>{stat.value}</div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {about.pillars.map((pillar) => {
            const Icon = ICONS[pillar.icon] || Cloud;
            return (
              <div key={pillar.title} className="glass-panel p-5 rounded-2xl flex items-start gap-4">
                <div className={`p-3 rounded-xl shrink-0 ${pillar.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold" style={{ color: 'var(--text-heading)' }}>
                    {pillar.title}
                  </h3>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
