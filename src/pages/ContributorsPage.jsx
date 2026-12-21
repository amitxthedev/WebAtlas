import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Medal, Shield, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import { api } from '../utils/api';

const TABS = [
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'all', label: 'All Time' },
];

function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('') || 'WA';
}
function fmtDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function shortDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function badgeIcon(tone) {
  if (tone === 'gold') return Sparkles;
  if (tone === 'green') return Shield;
  if (tone === 'blue') return Compass;
  return Medal;
}
function badgeTone(tone) {
  if (tone === 'gold') return 'text-[#B8F36B] border-[#B8F36B]/25 bg-[#B8F36B]/[0.06]';
  if (tone === 'green') return 'text-[#B8F36B] border-[#B8F36B]/20 bg-[#B8F36B]/[0.04]';
  if (tone === 'blue') return 'text-[#D7DDD3] border-[#292F29] bg-[#101310]';
  return 'text-[#A3AAA3] border-[#292F29] bg-[#101310]';
}

function Avatar({ name, src, size = 'md' }) {
  const cls = size === 'lg' ? 'w-14 h-14 text-base' : size === 'sm' ? 'w-8 h-8 text-[11px]' : 'w-10 h-10 text-xs';
  if (src) return <img src={src} alt={name} className={`${cls} rounded-full object-cover border border-[#292F29] bg-[#171C18]`} loading="lazy" referrerPolicy="no-referrer" />;
  return <div className={`${cls} rounded-full border border-[#292F29] bg-[#171C18] flex items-center justify-center font-['IBM_Plex_Mono'] text-[#A3AAA3] tracking-wide`}>{initials(name)}</div>;
}

function StatPill({ label, value }) {
  return (
    <div className="px-4 py-3 border-r border-dashed border-[#292F29] last:border-r-0 min-w-[120px]">
      <div className="font-['IBM_Plex_Mono'] text-[10px] tracking-[0.18em] uppercase text-[#747D75] tabular-nums">{label}</div>
      <div className="mt-1 font-['Space_Grotesk'] text-xl text-[#F5F7F3] tabular-nums">{value}</div>
    </div>
  );
}

function PodiumCard({ item, place }) {
  if (!item) {
    return (
      <div className="border border-dashed border-[#292F29] bg-[#101310]/40 p-6 min-h-[220px] flex items-center justify-center">
        <p className="font-['IBM_Plex_Mono'] text-xs text-[#747D75]">No contributor yet</p>
      </div>
    );
  }
  const isFirst = place === 1;
  const Icon = badgeIcon(item.badge?.tone);
  return (
    <Link
      to={`/contributors/${encodeURIComponent(item.key)}`}
      className={`group border border-dashed bg-[#101310] p-6 transition-colors duration-200 hover:bg-[#141814] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36B] ${isFirst ? 'border-[#B8F36B]/60 md:-translate-y-2' : 'border-[#292F29]'} ${place === 1 ? 'order-1 md:order-2' : place === 2 ? 'order-2 md:order-1' : 'order-3'}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#A3AAA3] tabular-nums">Rank #{String(place).padStart(2, '0')}</span>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 border border-dashed font-['IBM_Plex_Mono'] text-[10px] tracking-[0.08em] uppercase ${badgeTone(item.badge?.tone)}`}>
          <Icon className="w-3 h-3" />{item.badge?.name || 'Explorer'}
        </span>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <Avatar name={item.name} src={item.avatar} size="lg" />
        <div className="min-w-0">
          <h3 className="font-['Space_Grotesk'] text-2xl text-[#F5F7F3] tracking-tight truncate">{item.name}</h3>
          <p className="mt-1 font-['IBM_Plex_Mono'] text-[11px] text-[#747D75] tabular-nums">Last active {shortDate(item.last_contribution_at)}</p>
        </div>
      </div>
      <div className="mt-8 flex items-end justify-between gap-4 border-t border-dashed border-[#292F29] pt-5">
        <div>
          <div className="font-['IBM_Plex_Mono'] text-[10px] tracking-[0.18em] uppercase text-[#747D75]">Approved</div>
          <div className="mt-1 font-['Space_Grotesk'] text-3xl text-[#B8F36B] tabular-nums">{item.contributions}</div>
        </div>
        <span className="inline-flex items-center gap-2 font-['Inter'] text-sm text-[#A3AAA3] group-hover:text-[#B8F36B] transition-colors">
          View <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}

function RowSkeleton() {
  return <div className="h-14 border-b border-dashed border-[#292F29] bg-[#101310]/40 animate-pulse" />;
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
    ]).then(([s, r]) => {
      if (!alive) return;
      setStats(s.stats || null);
      setRecent(r || { recentContributors: [], latestContributions: [] });
    });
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

  const top3 = [board.items[0], board.items[1], board.items[2]];

  return (
    <div className="w-full bg-[#080A09] text-[#F5F7F3]">
      <SEO
        title="Contributors"
        description="Meet the people discovering and sharing useful free resources on WebAtlas. See approved contributions and community rankings."
        path="/contributors"
      />

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-10 md:pt-14 pb-8 border-b border-dashed border-[#292F29]">
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.22em] uppercase text-[#B8F36B] mb-4">Community / Contributors</p>
            <h1 className="font-['Space_Grotesk'] text-4xl md:text-6xl tracking-tight text-[#F5F7F3]">Contributors</h1>
            <p className="mt-4 font-['Inter'] text-base md:text-lg text-[#A3AAA3] max-w-xl leading-relaxed">
              People discovering and sharing the internet's best free resources.
            </p>
          </div>
          <div className="border border-dashed border-[#292F29] bg-[#101310] flex flex-wrap">
            <StatPill label="Contributors" value={stats?.totalContributors ?? 0} />
            <StatPill label="Approved" value={stats?.totalApprovedContributions ?? 0} />
            <StatPill label="This month" value={stats?.contributionsThisMonth ?? 0} />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 md:py-14 border-b border-dashed border-[#292F29]">
        <div className="flex items-end justify-between gap-6 mb-6">
          <div>
            <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">Leading curators</p>
            <h2 className="font-['Space_Grotesk'] text-2xl md:text-3xl text-[#F5F7F3] tracking-tight">Top contributors</h2>
          </div>
          <p className="hidden md:block font-['Inter'] text-sm text-[#A3AAA3]">Based on approved contributions.</p>
        </div>
        <div className="border border-dashed border-[#292F29] p-3 md:p-4 bg-[#0B0E0C]">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {[1,2,3].map((i) => <div key={i} className="h-[260px] border border-dashed border-[#292F29] bg-[#101310] animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 items-stretch">
              <PodiumCard item={top3[1]} place={2} />
              <PodiumCard item={top3[0]} place={1} />
              <PodiumCard item={top3[2]} place={3} />
            </div>
          )}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <div className="border border-dashed border-[#292F29] bg-[#0B0E0C]">
              <div className="p-5 md:p-6 border-b border-dashed border-[#292F29] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">Leaderboard</p>
                  <h2 className="font-['Space_Grotesk'] text-2xl text-[#F5F7F3] tracking-tight">Directory rankings</h2>
                </div>
                <div className="inline-flex border border-dashed border-[#292F29] bg-[#101310] p-1 w-fit">
                  {TABS.map((t) => (
                    <button key={t.key} type="button" onClick={() => setPeriod(t.key)}
                      className={`px-3 py-2 font-['IBM_Plex_Mono'] text-[11px] tracking-[0.08em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36B] ${period === t.key ? 'bg-[#B8F36B] text-[#080A09]' : 'text-[#A3AAA3] hover:text-[#F5F7F3]'}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hidden md:grid grid-cols-[72px_minmax(0,1fr)_110px_120px] gap-4 px-5 py-3 border-b border-dashed border-[#292F29] font-['IBM_Plex_Mono'] text-[10px] tracking-[0.16em] uppercase text-[#747D75]">
                <span>Rank</span><span>Contributor</span><span>Approved</span><span>Trend</span>
              </div>

              <div className="divide-y divide-dashed divide-[#292F29]">
                {loading && [1,2,3,4,5].map((i) => <RowSkeleton key={i} />)}
                {!loading && board.items.length === 0 && (
                  <div className="p-10 text-center">
                    <p className="font-['Space_Grotesk'] text-xl text-[#F5F7F3]">No contributors yet</p>
                    <p className="mt-2 font-['Inter'] text-sm text-[#A3AAA3]">Approved submissions will appear here.</p>
                    <Link to="/submit" className="mt-5 inline-flex items-center gap-2 font-['Inter'] text-sm text-[#B8F36B] hover:underline underline-offset-4">Submit a resource <ArrowUpRight className="w-4 h-4" /></Link>
                  </div>
                )}
                {!loading && board.items.map((item) => (
                  <Link key={item.key} to={`/contributors/${encodeURIComponent(item.key)}`} className="grid grid-cols-1 md:grid-cols-[72px_minmax(0,1fr)_110px_120px] gap-2 md:gap-4 px-5 py-4 hover:bg-[#101310] transition-colors items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8F36B]">
                    <div className="font-['IBM_Plex_Mono'] text-sm text-[#A3AAA3] tabular-nums">#{String(item.rank).padStart(2, '0')}</div>
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={item.name} src={item.avatar} size="sm" />
                      <div className="min-w-0">
                        <div className="font-['Inter'] text-sm text-[#F5F7F3] truncate">{item.name}</div>
                        <div className="font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] mt-0.5 tabular-nums">{item.badge?.name || 'Explorer'}</div>
                      </div>
                    </div>
                    <div className="font-['IBM_Plex_Mono'] text-sm text-[#F5F7F3] tabular-nums">{item.contributions}</div>
                    <div className="font-['IBM_Plex_Mono'] text-[11px] text-[#747D75] tabular-nums">
                      {period === 'all' ? '—' : item.movement === null ? 'New' : item.movement > 0 ? `↑ ${item.movement}` : item.movement < 0 ? `↓ ${Math.abs(item.movement)}` : 'No change'}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="border border-dashed border-[#292F29] bg-[#0B0E0C]">
              <div className="p-5 md:p-6 border-b border-dashed border-[#292F29]">
                <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">Recent activity</p>
                <h2 className="font-['Space_Grotesk'] text-2xl text-[#F5F7F3] tracking-tight">Latest approved contributions</h2>
              </div>
              <div className="divide-y divide-dashed divide-[#292F29]">
                {(recent.latestContributions || []).length === 0 && !loading && (
                  <div className="p-6 font-['Inter'] text-sm text-[#A3AAA3]">No approved contributions yet.</div>
                )}
                {(recent.latestContributions || []).map((c) => (
                  <div key={c.id} className="p-5 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-['Inter'] text-sm text-[#F5F7F3] hover:text-[#B8F36B] transition-colors block truncate">{c.name}</a>
                      <div className="mt-1 font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] truncate">
                        by <Link to={`/contributors/${encodeURIComponent(c.contributor_key)}`} className="text-[#A3AAA3] hover:text-[#B8F36B] transition-colors">{c.contributor_name}</Link>
                        {c.category ? <span> · {c.category}</span> : null}
                      </div>
                    </div>
                    <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] whitespace-nowrap tabular-nums">{fmtDate(c.approved_at || c.created_at)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-dashed border-[#292F29] bg-[#0B0E0C]">
              <div className="p-5 md:p-6 border-b border-dashed border-[#292F29]">
                <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">All contributors</p>
                <h2 className="font-['Space_Grotesk'] text-2xl text-[#F5F7F3] tracking-tight">Community directory</h2>
                <p className="mt-2 font-['Inter'] text-sm text-[#A3AAA3]">People who have approved contributions on WebAtlas.</p>
              </div>
              <div className="max-h-[640px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#292F29_#0B0E0C]">
                <div className="divide-y divide-dashed divide-[#292F29]">
                  {loading && [1,2,3,4,5,6].map((i) => <div key={i} className="h-20 bg-[#101310]/40 animate-pulse" />)}
                  {!loading && board.items.length === 0 && <div className="p-6 font-['Inter'] text-sm text-[#A3AAA3]">No contributors yet.</div>}
                  {!loading && board.items.map((item) => {
                    const Icon = badgeIcon(item.badge?.tone);
                    return (
                      <div key={item.key} className="p-4 flex items-center gap-3">
                        <div className="font-['IBM_Plex_Mono'] text-[11px] text-[#747D75] w-8 tabular-nums">#{String(item.rank).padStart(2, '0')}</div>
                        <Avatar name={item.name} src={item.avatar} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-['Inter'] text-sm text-[#F5F7F3] truncate">{item.name}</span>
                            <Icon className="w-3.5 h-3.5 text-[#B8F36B] shrink-0" />
                          </div>
                          <div className="font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] mt-0.5 tabular-nums">Joined {shortDate(item.joined_at)} · Active {shortDate(item.last_contribution_at)}</div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-['IBM_Plex_Mono'] text-sm text-[#F5F7F3] tabular-nums">{item.contributions}</div>
                          <Link to={`/contributors/${encodeURIComponent(item.key)}`} className="font-['Inter'] text-[11px] text-[#A3AAA3] hover:text-[#B8F36B] transition-colors">View</Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border border-dashed border-[#292F29] bg-[#101310] p-6">
              <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">Contributor milestones</p>
              <h3 className="font-['Space_Grotesk'] text-xl text-[#F5F7F3] tracking-tight mb-5">Progression</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: 'Explorer', range: '1+ approved', icon: Compass, desc: 'First approved contribution on WebAtlas.' },
                  { name: 'Pathfinder', range: '5+ approved', icon: Medal, desc: 'A steady record of useful submissions.' },
                  { name: 'Trailblazer', range: '10+ approved', icon: Shield, desc: 'A reliable contributor to the directory.' },
                  { name: 'Legend', range: '25+ approved', icon: Sparkles, desc: 'A lasting presence in the community.' },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.name} className="border border-dashed border-[#292F29] bg-[#0B0E0C] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 font-['Inter'] text-sm text-[#F5F7F3]"><Icon className="w-4 h-4 text-[#B8F36B]" />{m.name}</span>
                        <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] tabular-nums">{m.range}</span>
                      </div>
                      <p className="mt-3 font-['Inter'] text-xs leading-relaxed text-[#A3AAA3]">{m.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-16 md:pb-20">
        <div className="border border-dashed border-[#292F29] bg-[#101310] p-7 md:p-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#B8F36B] mb-3">Contribute</p>
            <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl tracking-tight text-[#F5F7F3]">Your discovery could help thousands.</h2>
            <p className="mt-4 font-['Inter'] text-base text-[#A3AAA3] max-w-xl">Found a useful free resource? Share it with WebAtlas and get credited when it’s approved.</p>
          </div>
          <Link to="/submit" className="inline-flex items-center gap-2 bg-[#B8F36B] text-[#080A09] hover:bg-[#C8FF7A] px-6 py-3 font-['Inter'] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A09]">
            Submit a resource <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
