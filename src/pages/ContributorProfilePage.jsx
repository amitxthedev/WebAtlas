import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Award, Calendar, ExternalLink, Medal } from 'lucide-react';
import SEO from '../components/SEO';
import { api } from '../utils/api';

function initials(name='') { return name.split(/\s+/).filter(Boolean).slice(0,2).map(p=>p[0].toUpperCase()).join('') || 'W'; }
function fmtDate(v){ if(!v) return null; const d=new Date(v); if(Number.isNaN(d.getTime())) return null; return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); }
function badgeClass(tone){
  if(tone==='gold') return 'text-[#E7C96A] bg-[#E7C96A]/10 border-[#E7C96A]/20';
  if(tone==='green') return 'text-primary bg-primary/10 border-primary/20';
  if(tone==='blue') return 'text-[#8CC8FF] bg-[#8CC8FF]/10 border-[#8CC8FF]/20';
  return 'text-text-secondary bg-white/[0.03] border-border';
}
function Avatar({ name, src }) {
  if (src) return <img src={src} alt={name} className="w-20 h-20 rounded-full object-cover border border-border bg-surface-elevated" loading="lazy" referrerPolicy="no-referrer" />;
  return <div className="w-20 h-20 rounded-full border border-border bg-surface-elevated flex items-center justify-center font-mono text-xl text-text-secondary">{initials(name)}</div>;
}

export default function ContributorProfilePage() {
  const { key } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true); setError('');
    api(`/api/contributors/${encodeURIComponent(key)}`)
      .then((d) => { if (alive) setData(d); })
      .catch((e) => { if (alive) setError(e.message || 'Failed to load contributor'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [key]);

  const item = data?.item;
  const resources = data?.resources || [];
  const categories = data?.categories || [];

  return (
    <div className="w-full">
      <SEO
        title={item ? `${item.name} — Contributor` : 'Contributor Profile'}
        description={item ? `${item.name} has ${item.contributions} approved contributions on WebAtlas.` : 'View a WebAtlas contributor profile.'}
        path={`/contributors/${encodeURIComponent(key || '')}`}
        noindex={!item}
      />
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 md:py-16">
        <Link to="/contributors" className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to contributors
        </Link>

        {loading && <div className="rounded-2xl border border-border bg-surface/20 p-10 text-center font-body text-text-secondary">Loading profile...</div>}
        {!loading && error && <div className="rounded-2xl border border-border bg-surface/20 p-10 text-center font-body text-text-secondary">{error}</div>}

        {!loading && item && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-border bg-surface/20 p-7 md:p-10">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                <div className="flex items-start gap-5">
                  <Avatar name={item.name} src={item.avatar} />
                  <div>
                    <p className="font-mono text-label-md text-primary tracking-widest uppercase mb-3">Contributor</p>
                    <h1 className="font-display text-3xl md:text-5xl text-on-surface tracking-tight">{item.name}</h1>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] ${badgeClass(item.badge?.tone)}`}><Medal className="w-3 h-3" />{item.badge?.name}</span>
                      {item.joined_at && <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-secondary"><Calendar className="w-3.5 h-3.5" />Joined {fmtDate(item.joined_at)}</span>}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 min-w-[240px]">
                  <div className="rounded-2xl border border-border bg-background/40 p-5">
                    <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-text-secondary">Rank</div>
                    <div className="mt-2 font-display text-3xl text-on-surface">{item.rank ? `#${item.rank}` : '—'}</div>
                  </div>
                  <div className="rounded-2xl border border-border bg-background/40 p-5">
                    <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-text-secondary">Approved</div>
                    <div className="mt-2 font-display text-3xl text-primary">{item.contributions}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 rounded-2xl border border-border bg-surface/20 p-6 md:p-7">
                <div className="flex items-center gap-2 mb-5">
                  <Award className="w-4 h-4 text-primary" />
                  <h2 className="font-display text-2xl text-on-surface">Approved contributions</h2>
                </div>
                {resources.length === 0 ? (
                  <p className="font-body text-text-secondary">No approved contributions to show.</p>
                ) : (
                  <div className="divide-y divide-border">
                    {resources.map((r) => (
                      <div key={r.id} className="py-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-label text-label-lg text-on-surface hover:text-primary transition-colors inline-flex items-center gap-2">
                            <span className="truncate">{r.name}</span><ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                          <div className="mt-1 font-mono text-[11px] text-text-secondary truncate">
                            {r.category || 'Uncategorized'}{r.domain ? ` · ${r.domain}` : ''}
                          </div>
                        </div>
                        <div className="font-mono text-[11px] text-text-secondary whitespace-nowrap">{fmtDate(r.approved_at || r.created_at) || '—'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl border border-border bg-surface/20 p-6">
                  <h3 className="font-display text-xl text-on-surface mb-4">Category breakdown</h3>
                  {categories.length === 0 ? <p className="font-body text-sm text-text-secondary">No category data.</p> : (
                    <div className="space-y-3">
                      {categories.map((c) => (
                        <div key={c.category} className="flex items-center justify-between gap-4">
                          <span className="font-body text-sm text-text-secondary truncate">{c.category}</span>
                          <span className="font-mono text-xs text-on-surface">{c.count}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="rounded-2xl border border-primary/20 bg-primary/[0.05] p-6">
                  <h3 className="font-display text-xl text-on-surface">Share a useful resource</h3>
                  <p className="mt-2 font-body text-sm text-text-secondary">Your discovery could help thousands.</p>
                  <Link to="/submit" className="mt-5 inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-5 py-2.5 rounded-full font-label text-label-md transition-colors">
                    Submit a Resource <ArrowUpRight className="w-4 h-4" />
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
