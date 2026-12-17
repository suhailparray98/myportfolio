import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const [domain, setDomain] = useState('All');
  const [query, setQuery] = useState('');

  const domains = ['All', 'Data', 'Cloud', 'Core', 'Ops'];

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolioData.skillGroups
      .filter((g) => domain === 'All' || g.domain === domain)
      .map((g) => ({
        ...g,
        skills: q
          ? g.skills.filter(
              (s) => s.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
            )
          : g.skills,
      }))
      .filter((g) => g.skills.length > 0);
  }, [domain, query]);

  return (
    <section id="skills" className="reveal py-24 px-6 max-w-6xl mx-auto">
      <div className="glass-panel p-6 md:p-10 rounded-3xl space-y-8">
        <div className="text-center">
          <div className="section-kicker justify-center mb-3">CAPABILITIES &amp; STACK</div>
          <h2 className="text-3xl font-bold" style={{ color: 'var(--text-heading)' }}>
            Technical Arsenal
          </h2>
          <p className="max-w-2xl mx-auto mt-2" style={{ color: 'var(--text-muted)' }}>
            Data Engineering • Cloud Data Platforms • Big Data • Analytics • API &amp; Automation
          </p>
        </div>

        {/* Dynamic Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            {domains.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDomain(d)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  domain === d
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'border-transparent hover:border-indigo-400/35'
                }`}
                style={
                  domain === d
                    ? undefined
                    : { background: 'var(--surface)', color: 'var(--text-soft)' }
                }
              >
                {d}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. Spark, Azure)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-sm border outline-none focus:border-indigo-400"
              style={{
                background: 'var(--input-bg)',
                borderColor: 'var(--contact-border)',
                color: 'var(--text-heading)',
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGroups.map((group) => (
            <div
              key={group.category}
              className="p-5 rounded-xl border hover:border-indigo-500/60 transition-colors"
              style={{ background: 'var(--surface)', borderColor: 'var(--border-soft)' }}
            >
              <span className="font-bold text-indigo-400 block mb-3">{group.category}</span>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
