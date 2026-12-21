import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Clock3, Medal, Sparkles, TrendingUp, Users } from 'lucide-react';
import SEO from '../components/SEO';
import { api } from '../utils/api';

const TABS = [
  { key: 'all', label: 'All Time' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'weekly', label: 'Weekly' },
];

function initials(name='') {
  return name.split(/\s+/).filter(Boolean).slice(0,2).map(p=>p[0].toUpperCase()).join('') || 'W';
}
function fmtDate(v){ if(!v) return null; const d=new Date(v); if(Number.isNaN(d.getTime())) return null; return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); }
function rankTone(rank){
  if(rank===1) return 'border-[#B8F36B]/40 bg-[#B8F36B]/[0.06]';
  if(rank===2) return 'border-white/15 bg-white/[0.03]';
  if(rank===3) return 'border-[#C89B6A]/30 bg-[#C89B6A]/[0.05]';
  return 'border-border bg-surface/40';
}
function badgeClass(tone){
  if(tone==='gold') return 'text-[#E7C96A] bg-[#E7C96A]/10 border-[#E7C96A]/20';
  if(tone==='green') return 'text-primary bg-primary/10 border-primary/20';
  if(tone==='blue') return 'text-[#8CC8FF] bg-[#8CC8FF]/10 border-[#8CC8FF]/20';
  return 'text-text-secondary bg-white/[0.03] border-border';
}

function Avatar({ name, src, size='md' }) {
  const cls = size==='lg' ? 'w-16 h-16 text-lg' : size==='sm' ? 'w-9 h-9 text-xs' : 'w-11 h-11 text-sm';
  if (src) return <img src={src} alt={name} className={`${cls} rounded-full object-cover border border-border bg-surface-elevated`} loading="lazy" referrerPolicy="no-referrer" />;
  return <div className={`${cls} rounded-full border border-border bg-surface-elevated flex items-center justify-center font-mono text-text-secondary`}>{initials(name)}</div>;
}

function PodiumCard({ item, place }) {
  if (!item) return <div className="hidden md:block" />;
  const isFirst = place === 1;
  return (
    <Link to={`/contributors/${encodeURIComponent(item.key)}`} className={`group relative rounded-2xl border p-6 md:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 ${rankTone(place)} ${isFirst ? 'md:min-h-[320px]' : 'md:min-h-[280px] md:mt-10'}`}>
      <div className="flex items-start justify-between gap-4">
        <span className={`font-mono text-xs tracking-[0.2em] uppercase ${isFirst ? 'text-primary' : 'text-text-secondary'}`}>#{place}</span>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] ${badgeClass(item.badge?.tone)}`}><Medal className="w-3 h-3" />{item.badge?.name}</span>
      </div>
      <div className={`mt-6 flex ${isFirst ? 'flex-col items-start' : 'flex-col items-start'}`}>
        <Avatar name={item.name} src={item.avatar} size={isFirst ? 'lg' : 'md'} />
        <h3 className={`mt-4 font-display tracking-tight text-on-surface ${isFirst ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>{item.name}</h3>
        <p className="mt-2 font-body text-sm text-text-secondary">Approved contributions</p>
        <div className="mt-1 flex items-end gap-2">
          <span className={`font-display ${isFirst ? 'text-4xl md:text-5xl text-primary' : 'text-3xl md:text-4xl text-on-surface'}`}>{item.contributions}</span>
          <span className="mb-1 font-mono text-xs text-text-secondary">resources</span>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2 font-mono text-xs text-text-secondary group-hover:text-primary transition-colors">
        <span>View contributor</span><ArrowUpRight className="w-3.5 h-3.5" />
      </div>
      {isFirst && <div className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />}
    </Link>
  );
}

export default function ContributorsPage() {
  const [period, setPeriod] = useState('all');
  const [stats, setStats] = useState(null);
  const [board, setBoard] = useState({ items: [], total: 0 });
  const [recent, setRecent] = useState({ recentContributors: [], latestContributions: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    Promise.all([
      api('/api/contributors/stats').catch(() => ({ stats: null })),
      api('/api/contributors/recent').catch(() => ({ recentContributors: [], latestContributions: [] })),
    ]).then(([s, r]) => { if (!alive) return; setStats(s.stats || null); setRecent(r || { recentContributors: [], latestContributions: [] }); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api(`/api/contributors/leaderboard?period=${encodeURIComponent(period)}&limit=50`)
      .then((d) => { if (alive) setBoard({ items: d.items || [], total: d.total || 0 }); })
      .catch(() => { if (alive) setBoard({ items: [], total: 0 }); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [period]);

  const top3 = board.items.slice(0, 3);
  const rest = board.items.slice(3);

  const statCards = [
    { label: 'Total contributors', value: stats?.totalContributors ?? 0, icon: Users, note: 'People with approved contributions' },
    { label: 'Approved contributions', value: stats?.totalApprovedContributions ?? 0, icon: Award, note: 'Approved submissions counted' },
    { label: 'Most active contributor', value: stats?.mostActiveContributor?.name || '—', icon: Sparkles, note: stats?.mostActiveContributor ? `${stats.mostActiveContributor.contributions} approved` : 'No contributions yet' },
    { label: 'Contributions this month', value: stats?.contributionsThisMonth ?? 0, icon: TrendingUp, note: 'Last 30 days' },
  ];

  return (
    <div className="w-full">
      <SEO
        title="Contributors"
        description="Meet the WebAtlas contributors discovering and sharing useful free resources. See rankings, approved contributions, and community impact."
        path="/contributors"
      />

      <section className="border-b border-border bg-[#0A0D0B]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="font-mono text-label-md text-primary tracking-widest uppercase mb-5">Community</p>
            <h1 className="font-display text-[2.2rem] leading-[1.05] md:text-6xl tracking-tight text-on-surface text-balance">
              People Making the
              <span className="text-primary"> Internet More Useful.</span>
            </h1>
            <p className="mt-6 font-body text-body-lg text-text-secondary max-w-2xl text-pretty">
              Meet the people discovering and sharing the internet's best free resources. Every contribution makes WebAtlas better.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {statCards.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-2xl border border-border bg-surface/30 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-text-secondary">{s.label}</span>
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="mt-4 font-display text-3xl text-on-surface break-words">{s.value}</div>
                  <p className="mt-2 font-body text-sm text-text-secondary">{s.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
          <div>
            <p className="font-mono text-label-md text-primary tracking-widest uppercase mb-3">Leaderboard</p>
            <h2 className="font-display text-3xl md:text-4xl text-on-surface tracking-tight">Top contributors</h2>
            <p className="mt-3 font-body text-body-md text-text-secondary max-w-2xl">Rankings are based on approved submissions. Weekly and monthly views use approval timestamps when available.</p>
          </div>
          <div className="inline-flex rounded-full border border-border bg-surface/30 p-1 w-fit">
            {TABS.map((t) => (
              <button key={t.key} type="button" onClick={() => setPeriod(t.key)} className={`px-4 py-2 rounded-full font-label text-label-md transition-colors ${period===t.key ? 'bg-primary text-on-primary' : 'text-text-secondary hover:text-on-surface'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-border bg-surface/20 p-10 text-center font-body text-text-secondary">Loading leaderboard...</div>
        ) : board.items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface/20 p-10 md:p-14 text-center">
            <div className="mx-auto w-12 h-12 rounded-full border border-border bg-surface-elevated flex items-center justify-center mb-4"><Users className="w-5 h-5 text-primary" /></div>
            <h3 className="font-display text-2xl text-on-surface">No contributors yet</h3>
            <p className="mt-3 font-body text-text-secondary max-w-md mx-auto">When submissions are approved, contributors will appear here automatically.</p>
            <Link to="/submit" className="mt-6 inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-6 py-3 rounded-full font-label text-label-md transition-colors">Submit a Resource <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 items-stretch">
              <div className="md:order-2"><PodiumCard item={top3[0]} place={1} /></div>
              <div className="md:order-1"><PodiumCard item={top3[1]} place={2} /></div>
              <div className="md:order-3"><PodiumCard item={top3[2]} place={3} /></div>
            </div>

            <div className="mt-8 rounded-2xl border border-border overflow-hidden bg-surface/20">
              <div className="hidden md:grid grid-cols-[80px_minmax(0,1.6fr)_140px_180px_140px] gap-4 px-6 py-4 border-b border-border bg-surface/30 font-mono text-[11px] tracking-[0.16em] uppercase text-text-secondary">
                <span>Rank</span><span>Contributor</span><span>Approved</span><span>Badge</span><span>Movement</span>
              </div>
              <div className="divide-y divide-border">
                {(rest.length ? rest : top3).map((item) => (
                  <Link key={item.key} to={`/contributors/${encodeURIComponent(item.key)}`} className="grid grid-cols-1 md:grid-cols-[80px_minmax(0,1.6fr)_140px_180px_140px] gap-3 md:gap-4 px-5 md:px-6 py-4 hover:bg-white/[0.02] transition-colors items-center">
                    <div className="font-mono text-sm text-text-secondary">#{item.rank}</div>
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={item.name} src={item.avatar} />
                      <div className="min-w-0">
                        <div className="font-label text-label-lg text-on-surface truncate">{item.name}</div>
                        <div className="font-mono text-[11px] text-text-secondary mt-0.5">Last contribution {fmtDate(item.last_contribution_at) || '—'}</div>
                      </div>
                    </div>
                    <div className="font-display text-2xl text-on-surface">{item.contributions}<span className="ml-2 font-mono text-xs text-text-secondary">approved</span></div>
                    <div><span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] ${badgeClass(item.badge?.tone)}`}>{item.badge?.name}</span></div>
                    <div className="font-mono text-xs text-text-secondary">
                      {period === 'all' ? 'All-time rank' : item.movement === null ? 'New / no prior data' : item.movement > 0 ? `Up ${item.movement}` : item.movement < 0 ? `Down ${Math.abs(item.movement)}` : 'No change'}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-surface/20 p-6 md:p-7">
            <div className="flex items-center gap-2 mb-5">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="font-display text-2xl text-on-surface">Recently active contributors</h3>
            </div>
            <div className="space-y-4">
              {(recent.recentContributors || []).length === 0 && <p className="font-body text-text-secondary">No contributor activity yet.</p>}
              {(recent.recentContributors || []).map((c) => (
                <Link key={c.key} to={`/contributors/${encodeURIComponent(c.key)}`} className="flex items-center justify-between gap-4 group">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={c.name} src={c.avatar} size="sm" />
                    <div className="min-w-0">
                      <div className="font-label text-label-md text-on-surface truncate group-hover:text-primary transition-colors">{c.name}</div>
                      <div className="font-mono text-[11px] text-text-secondary">Active {fmtDate(c.last_contribution_at) || '—'}</div>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-text-secondary">{c.contributions} approved</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface/20 p-6 md:p-7">
            <div className="flex items-center gap-2 mb-5">
              <Clock3 className="w-4 h-4 text-primary" />
              <h3 className="font-display text-2xl text-on-surface">Latest approved contributions</h3>
            </div>
            <div className="space-y-4">
              {(recent.latestContributions || []).length === 0 && <p className="font-body text-text-secondary">No approved contributions yet.</p>}
              {(recent.latestContributions || []).map((c) => (
                <div key={c.id} className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-on-surface hover:text-primary transition-colors block truncate">{c.name}</a>
                    <div className="font-mono text-[11px] text-text-secondary mt-0.5 truncate">
                      by <Link to={`/contributors/${encodeURIComponent(c.contributor_key)}`} className="hover:text-primary transition-colors">{c.contributor_name}</Link>
                      {c.category ? ` · ${c.category}` : ''}
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-text-secondary whitespace-nowrap">{fmtDate(c.approved_at || c.created_at) || '—'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-14 md:pb-20">
        <div className="rounded-2xl border border-border bg-surface/20 p-6 md:p-8">
          <div className="flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-primary" />
            <h3 className="font-display text-2xl text-on-surface">Achievement badges</h3>
          </div>
          <p className="font-body text-text-secondary mb-6 max-w-2xl">Badges are based on approved contributions. They update automatically as real submissions are approved.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Explorer', range: '1+ approved', tone: 'muted', desc: 'Made a first approved contribution.' },
              { name: 'Pathfinder', range: '5+ approved', tone: 'blue', desc: 'Consistently shares useful resources.' },
              { name: 'Trailblazer', range: '10+ approved', tone: 'green', desc: 'A strong contributor to the directory.' },
              { name: 'Legend', range: '25+ approved', tone: 'gold', desc: 'A major community contributor.' },
            ].map((b) => (
              <div key={b.name} className="rounded-xl border border-border bg-background/40 p-4">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] ${badgeClass(b.tone)}`}><Medal className="w-3 h-3" />{b.name}</span>
                <div className="mt-3 font-mono text-xs text-primary">{b.range}</div>
                <p className="mt-2 font-body text-sm text-text-secondary">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-20">
        <div className="rounded-3xl border border-primary/20 bg-primary/[0.05] p-8 md:p-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-label-md text-primary tracking-widest uppercase mb-4">Contribute</p>
            <h2 className="font-display text-3xl md:text-5xl text-on-surface tracking-tight text-balance">Your Discovery Could Help Thousands.</h2>
            <p className="mt-4 font-body text-body-lg text-text-secondary">Found a useful free resource? Share it with the WebAtlas community and get recognized for your contribution.</p>
          </div>
          <Link to="/submit" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-7 py-3.5 rounded-full font-label text-label-md transition-colors w-fit">
            Submit a Resource <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
