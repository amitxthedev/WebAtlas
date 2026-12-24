import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Award, Calendar, Compass, ExternalLink, Medal, Shield, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import { api } from '../utils/api';

function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('') || 'WA';
}
function fmtDate(v) {
  if (!v) return '?';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '?';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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
function Avatar({ name, src }) {
  if (src) return <img src={src} alt={name} className="w-20 h-20 rounded-full object-cover border border-[#292F29] bg-[#171C18]" loading="lazy" referrerPolicy="no-referrer" />;
  return <div className="w-20 h-20 rounded-full border border-[#292F29] bg-[#171C18] flex items-center justify-center font-['IBM_Plex_Mono'] text-xl text-[#A3AAA3] tracking-wide">{initials(name)}</div>;
}

export default function ContributorProfilePage() {
  const { key } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    api(`/api/contributors/${encodeURIComponent(key)}`)
      .then((d) => { if (alive) setData(d); })
      .catch((e) => { if (alive) setError(e.message || 'Contributor not found'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [key]);

  const item = data?.item;
  const resources = data?.resources || [];
  const categories = data?.categories || [];
  const Icon = badgeIcon(item?.badge?.tone);
  const milestones = [
    { name: 'Explorer', min: 1, icon: Compass },
    { name: 'Pathfinder', min: 5, icon: Medal },
    { name: 'Trailblazer', min: 10, icon: Shield },
    { name: 'Legend', min: 25, icon: Sparkles },
  ];
  const earned = milestones.filter((m) => (item?.contributions || 0) >= m.min);

  return (
    <div className="w-full bg-[#080A09] text-[#F5F7F3] min-h-screen">
      <SEO
        title={item ? `${item.name} ? Contributor` : 'Contributor Profile'}
        description={item ? `${item.name} has ${item.contributions} approved contributions on WebAtlas.` : 'View a WebAtlas contributor profile.'}
        path={`/contributors/${encodeURIComponent(key || '')}`}
        noindex={!item}
      />
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 md:py-14">
        <Link to="/contributors" className="inline-flex items-center gap-2 font-['IBM_Plex_Mono'] text-[11px] tracking-[0.08em] uppercase text-[#A3AAA3] hover:text-[#B8F36B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36B]">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to contributors
        </Link>

        {loading && (
          <div className="mt-8 space-y-4">
            <div className="h-44 border border-dashed border-[#292F29] bg-[#101310] animate-pulse" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 h-72 border border-dashed border-[#292F29] bg-[#101310] animate-pulse" />
              <div className="lg:col-span-4 h-72 border border-dashed border-[#292F29] bg-[#101310] animate-pulse" />
            </div>
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 border border-dashed border-[#292F29] bg-[#101310] p-10 md:p-14 text-center">
            <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-3">Contributor not found</p>
            <h1 className="font-['Space_Grotesk'] text-3xl text-[#F5F7F3] tracking-tight">This profile isn't available.</h1>
            <p className="mt-3 font-['Inter'] text-sm text-[#A3AAA3] max-w-md mx-auto">The link may be incorrect, or this contributor has no approved contributions yet.</p>
            <Link to="/contributors" className="mt-6 inline-flex items-center gap-2 font-['Inter'] text-sm text-[#B8F36B] hover:underline underline-offset-4">View all contributors <ArrowUpRight className="w-4 h-4" /></Link>
          </div>
        )}

        {!loading && item && (
          <div className="mt-8 space-y-6">
            <div className="border border-dashed border-[#292F29] bg-[#101310] p-6 md:p-8">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                <div className="flex items-start gap-5">
                  <Avatar name={item.name} src={item.avatar} />
                  <div>
                    <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#B8F36B] mb-3">Contributor</p>
                    <h1 className="font-['Space_Grotesk'] text-3xl md:text-5xl text-[#F5F7F3] tracking-tight">{item.name}</h1>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 border border-dashed font-['IBM_Plex_Mono'] text-[10px] tracking-[0.08em] uppercase ${badgeTone(item.badge?.tone)}`}>
                        <Icon className="w-3 h-3" />{item.badge?.name || 'Explorer'}
                      </span>
                      {item.joined_at && (
                        <span className="inline-flex items-center gap-1.5 font-['IBM_Plex_Mono'] text-[11px] text-[#A3AAA3] tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-[#747D75]" />Joined {fmtDate(item.joined_at)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 border border-dashed border-[#292F29] bg-[#0B0E0C] min-w-0 lg:min-w-[360px]">
                  {[
                    { label: 'Rank', value: item.rank ? `#${String(item.rank).padStart(2, '0')}` : '?' },
                    { label: 'Approved', value: item.contributions },
                    { label: 'Joined', value: item.joined_at ? fmtDate(item.joined_at) : '?' },
                  ].map((s) => (
                    <div key={s.label} className="p-4 md:p-5 border-r border-dashed border-[#292F29] last:border-r-0">
                      <div className="font-['IBM_Plex_Mono'] text-[10px] tracking-[0.16em] uppercase text-[#747D75]">{s.label}</div>
                      <div className={`mt-2 font-['Space_Grotesk'] text-2xl md:text-3xl tabular-nums ${s.label === 'Approved' ? 'text-[#B8F36B]' : 'text-[#F5F7F3]'}`}>{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 border border-dashed border-[#292F29] bg-[#0B0E0C]">
                <div className="p-5 md:p-6 border-b border-dashed border-[#292F29]">
                  <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">Contributions</p>
                  <h2 className="font-['Space_Grotesk'] text-2xl text-[#F5F7F3] tracking-tight">Approved resources</h2>
                </div>
                {resources.length === 0 ? (
                  <div className="p-8">
                    <p className="font-['Inter'] text-sm text-[#A3AAA3]">No approved contributions to show yet.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-dashed divide-[#292F29]">
                    {resources.map((r) => (
                      <div key={r.id} className="p-5 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-['Inter'] text-sm md:text-base text-[#F5F7F3] hover:text-[#B8F36B] transition-colors inline-flex items-center gap-2 max-w-full">
                            <span className="truncate">{r.name}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#747D75]" />
                          </a>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className="inline-flex px-2 py-0.5 border border-dashed border-[#292F29] bg-[#101310] font-['IBM_Plex_Mono'] text-[10px] text-[#A3AAA3]">{r.category || 'Uncategorized'}</span>
                            {r.domain && <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] tabular-nums">{r.domain}</span>}
                          </div>
                        </div>
                        <div className="font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] whitespace-nowrap tabular-nums pt-1">{fmtDate(r.approved_at || r.created_at)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="border border-dashed border-[#292F29] bg-[#101310] p-5 md:p-6">
                  <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">Breakdown</p>
                  <h3 className="font-['Space_Grotesk'] text-xl text-[#F5F7F3] tracking-tight mb-4">Categories</h3>
                  {categories.length === 0 ? (
                    <p className="font-['Inter'] text-sm text-[#A3AAA3]">No category data yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {categories.map((c) => (
                        <div key={c.category} className="flex items-center justify-between gap-4 border-b border-dashed border-[#292F29] pb-3 last:border-b-0 last:pb-0">
                          <span className="font-['Inter'] text-sm text-[#A3AAA3] truncate">{c.category}</span>
                          <span className="font-['IBM_Plex_Mono'] text-xs text-[#F5F7F3] tabular-nums">{c.count}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border border-dashed border-[#292F29] bg-[#101310] p-5 md:p-6">
                  <p className="font-['IBM_Plex_Mono'] text-[11px] tracking-[0.2em] uppercase text-[#747D75] mb-2">Milestones</p>
                  <h3 className="font-['Space_Grotesk'] text-xl text-[#F5F7F3] tracking-tight mb-4">Earned</h3>
                  <div className="space-y-2">
                    {milestones.map((m) => {
                      const MIcon = m.icon;
                      const has = (item.contributions || 0) >= m.min;
                      return (
                        <div key={m.name} className={`flex items-center justify-between gap-3 px-3 py-2 border border-dashed ${has ? 'border-[#B8F36B]/25 bg-[#B8F36B]/[0.04]' : 'border-[#292F29] bg-[#0B0E0C] opacity-60'}`}>
                          <span className={`inline-flex items-center gap-2 font-['Inter'] text-sm ${has ? 'text-[#F5F7F3]' : 'text-[#A3AAA3]'}`}>
                            <MIcon className={`w-4 h-4 ${has ? 'text-[#B8F36B]' : 'text-[#747D75]'}`} />{m.name}
                          </span>
                          <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#747D75] tabular-nums">{m.min}+</span>
                        </div>
                      );
                    })}
                  </div>
                  {earned.length === 0 && <p className="mt-3 font-['Inter'] text-xs text-[#747D75]">Milestones appear after the first approved contribution.</p>}
                </div>

                <div className="border border-dashed border-[#B8F36B]/25 bg-[#1B2617] p-5 md:p-6">
                  <h3 className="font-['Space_Grotesk'] text-xl text-[#F5F7F3] tracking-tight">Share a useful resource</h3>
                  <p className="mt-2 font-['Inter'] text-sm text-[#A3AAA3]">Found something worth bookmarking? Submit it to WebAtlas.</p>
                  <Link to="/submit" className="mt-5 inline-flex items-center gap-2 bg-[#B8F36B] text-[#080A09] hover:bg-[#C8FF7A] px-5 py-2.5 font-['Inter'] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8F36B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B2617]">
                    Submit a resource <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
