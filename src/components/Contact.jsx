import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Send,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { profile, footerTags } = portfolioData;
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch (_) {}
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Interview Request — ${role || 'Senior Data Engineer'}${company ? ` @ ${company}` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Suhail,\n\nCompany: ${company || 'N/A'}\nTarget Role: ${role || 'Senior Data Engineer'}\n\nMessage:\n${message || 'Would love to schedule an intro call.'}\n\nBest regards,`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6 py-28">
        {/* Hero CTA */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-extrabold tracking-widest mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {profile.footerAvailability}
          </div>

          <h2
            className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95]"
            style={{ color: 'var(--text-heading)' }}
          >
            Let&apos;s Engineer
            <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              High-Impact
            </span>
            <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              Platforms Together.
            </span>
          </h2>

          <p
            className="max-w-2xl mx-auto mt-6 text-sm leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            Whether you&apos;re hiring for a critical data lakehouse initiative, looking for
            technical leadership, or discussing architectural patterns, I’d love to connect.
          </p>
        </div>

        {/* Workspace */}
        <div className="grid lg:grid-cols-[0.82fr_1.18fr] gap-8 max-w-5xl mx-auto mt-12">
          <div>
            <div className="glass-panel rounded-3xl p-7">
              <h3 className="text-lg font-bold mb-6" style={{ color: 'var(--text-heading)' }}>
                Direct Contact Channels
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl border transition-all hover:-translate-y-0.5 hover:border-indigo-400/40"
                  style={{ background: 'var(--contact-card)', borderColor: 'var(--contact-border)' }}
                >
                  <div className="w-11 h-11 rounded-xl grid place-items-center text-indigo-400 bg-indigo-500/10 border border-indigo-400/20 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className="text-[10px] font-mono font-bold uppercase tracking-widest"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Email Address
                    </p>
                    <p
                      className="text-xs md:text-sm font-semibold break-all mt-1"
                      style={{ color: 'var(--text-soft)' }}
                    >
                      {profile.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email"
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </a>

                <a
                  href={`tel:${profile.phoneHref}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl border transition-all hover:-translate-y-0.5 hover:border-indigo-400/40"
                  style={{ background: 'var(--contact-card)', borderColor: 'var(--contact-border)' }}
                >
                  <div className="w-11 h-11 rounded-xl grid place-items-center text-emerald-400 bg-emerald-500/10 border border-emerald-400/20 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className="text-[10px] font-mono font-bold uppercase tracking-widest"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Direct Mobile
                    </p>
                    <p className="text-sm font-semibold mt-1" style={{ color: 'var(--text-soft)' }}>
                      {profile.phone}
                    </p>
                  </div>
                  <PhoneCall className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                </a>

                <div
                  className="flex items-center gap-3.5 p-4 rounded-2xl border"
                  style={{ background: 'var(--contact-card)', borderColor: 'var(--contact-border)' }}
                >
                  <div className="w-11 h-11 rounded-xl grid place-items-center text-purple-400 bg-purple-500/10 border border-purple-400/20 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className="text-[10px] font-mono font-bold uppercase tracking-widest"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Location &amp; Availability
                    </p>
                    <p className="text-sm font-semibold mt-1" style={{ color: 'var(--text-soft)' }}>
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-4 rounded-2xl border font-bold text-sm transition-all hover:-translate-y-0.5 hover:border-indigo-400/40"
                style={{
                  background: 'var(--contact-card)',
                  borderColor: 'var(--contact-border)',
                  color: 'var(--text-soft)',
                }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 text-indigo-400" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-4 rounded-2xl border font-bold text-sm transition-all hover:-translate-y-0.5 hover:border-cyan-400/40"
                style={{
                  background: 'var(--contact-card)',
                  borderColor: 'var(--contact-border)',
                  color: 'var(--text-soft)',
                }}
              >
                <span>GitHub Repos</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-7 md:p-8">
            <div className="flex items-start gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl grid place-items-center text-cyan-400 bg-cyan-500/10 border border-cyan-400/20 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold" style={{ color: 'var(--text-heading)' }}>
                  Schedule Interview or Request Information
                </h3>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  Opens your mail client with pre-filled candidate interview context.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span
                    className="block mb-2 text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{ color: 'var(--text-soft)' }}
                  >
                    Company / Organization
                  </span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Google, Databricks, Stripe"
                    className="w-full h-11 px-4 rounded-xl border text-sm outline-none focus:border-indigo-400"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--contact-border)',
                      color: 'var(--text-heading)',
                    }}
                  />
                </label>

                <label className="block">
                  <span
                    className="block mb-2 text-[10px] font-mono font-bold uppercase tracking-widest"
                    style={{ color: 'var(--text-soft)' }}
                  >
                    Target Role / Title
                  </span>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Senior Data Engineer"
                    className="w-full h-11 px-4 rounded-xl border text-sm outline-none focus:border-indigo-400"
                    style={{
                      background: 'var(--input-bg)',
                      borderColor: 'var(--contact-border)',
                      color: 'var(--text-heading)',
                    }}
                  />
                </label>
              </div>

              <label className="block">
                <span
                  className="block mb-2 text-[10px] font-mono font-bold uppercase tracking-widest"
                  style={{ color: 'var(--text-soft)' }}
                >
                  Message / Scheduling Details
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell Suhail about the engineering challenge, team mission, or schedule a quick intro call..."
                  className="w-full p-4 rounded-xl border text-sm outline-none focus:border-indigo-400 resize-y"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--contact-border)',
                    color: 'var(--text-heading)',
                  }}
                />
              </label>

              <button
                type="submit"
                className="w-full h-12 rounded-xl flex items-center justify-center gap-2 text-white font-bold bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5 transition-all"
              >
                <Send className="w-4 h-4" />
                Dispatch Interview Request
              </button>
            </form>

            <div
              className="flex flex-col sm:flex-row justify-between gap-2 mt-6 font-mono text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>Avg Response Time: &lt; 2 Hours</span>
              <span>Encrypted &amp; Confidential</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-7 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'var(--contact-border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © 2026 {profile.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {footerTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-[11px] border"
                style={{
                  background: 'var(--contact-card)',
                  borderColor: 'var(--contact-border)',
                  color: 'var(--text-muted)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Senior Data Engineer · Azure Databricks &amp; Microsoft Fabric
          </p>
        </div>
      </div>
    </footer>
  );
}
