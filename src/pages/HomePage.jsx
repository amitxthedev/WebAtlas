import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, Clock, Flame, FolderOpen, LayoutGrid, TrendingUp, Trophy } from 'lucide-react';
import SEO, { SITE_URL } from '../components/SEO';
import { useData } from '../context/DataContext';
import { useSaved } from '../context/SavedContext';
import { resourceLogo, resourcePreview } from '../utils/image';

const feedTabs = [
  { id: 'today', label: "Today's Featured", icon: Flame },
  { id: 'week', label: 'Popular This Week', icon: Trophy },
  { id: 'new', label: 'Recently Submitted', icon: Clock },
  { id: 'trending', label: 'Trending', icon: TrendingUp },
];

const leftCategories = [
  { label: 'AI Applications', to: '/categories/ai-ml' },
  { label: 'Developer Tools', to: '/categories/developer-tools' },
  { label: 'SaaS & Dashboards', to: '/categories/productivity' },
  { label: 'Portfolios', to: '/categories/design-ui' },
  { label: 'E-commerce', to: '/categories/marketing-growth' },
];

function timeLabel(dateStr) {
  if (!dateStr) return 'Recently';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return 'Recently';
  const diff = Math.max(0, Date.now() - d.getTime());
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function ProjectCard({ item, index, saved, onToggleSave }) {
  const logo = resourceLogo(item);
  const upvoteBase = 120 + ((index * 37) % 260);
  const [localUpvoted, setLocalUpvoted] = useState(false);
  const count = upvoteBase + (localUpvoted ? 1 : 0);

  return (
    <article className="group p-gutter-lg rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 hover:border-border-strong hover:bg-surface-elevated/60 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
      <div className="flex items-start gap-gutter-md sm:gap-gutter-lg min-w-0 flex-1">
        <Link to={`/resource/${item.id}`} aria-label={item.name} className="shrink-0 w-14 h-14 rounded-full bg-surface-elevated/85 border border-border-strong/60 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 overflow-hidden">
          {logo ? (
            <img src={logo} alt="" className="w-8 h-8 object-contain" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'flex'; }} />
          ) : null}
          <span className={`w-8 h-8 items-center justify-center font-headline text-headline-sm text-electric-blue ${logo ? 'hidden' : 'flex'}`}>{item.name.charAt(0)}</span>
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-mono-sm text-electric-blue tabular-nums">{String(index + 1).padStart(2, '0')}</span>
            <Link to={`/resource/${item.id}`} className="font-headline text-headline-sm text-on-surface hover:text-neon-cyan transition-colors truncate">{item.name}</Link>
            <span className="font-mono text-mono-sm text-on-surface-secondary hidden sm:inline">· {timeLabel(item.date)}</span>
          </div>
          <p className="text-body-sm text-on-surface-secondary mt-0.5 truncate">{item.description || item.tagline || 'A useful resource worth exploring.'}</p>
          <div className="flex flex-wrap items-center gap-2 mt-gutter-sm">
            <span className="inline-flex items-center gap-1.5 text-body-sm text-on-surface-secondary mr-1 min-w-0">
              <span className="w-4 h-4 rounded-full bg-surface-elevated border border-border/70 inline-flex items-center justify-center font-mono text-[9px] text-on-surface-secondary shrink-0">W</span>
              <span className="text-on-surface font-medium truncate">{item.domain || 'webatlas'}</span>
              <span className="font-mono text-mono-sm text-on-surface-secondary truncate">· {item.categoryLabel || item.type || 'Resource'}</span>
            </span>
            {(item.pricing || item.type) && (
              <span className="h-7 px-2.5 rounded-full bg-surface-elevated/65 border border-border/60 inline-flex items-center font-mono text-mono-sm text-on-surface-secondary">
                {item.pricing || item.type}
              </span>
            )}
            {item.featured && (
              <span className="h-7 px-2.5 rounded-full bg-electric-blue/10 border border-electric-blue/30 inline-flex items-center font-mono text-mono-sm text-electric-blue">
                Featured
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-gutter-sm shrink-0">
        <button type="button" aria-label={`Save ${item.name}`} aria-pressed={saved} onClick={() => onToggleSave(item.id)} className={`group/btn w-9 h-12 rounded-lg border inline-flex items-center justify-center transition-all duration-200 active:scale-95 ${saved ? 'bg-electric-blue/10 border-electric-blue/50 text-electric-blue' : 'bg-surface-elevated/50 border-border/70 hover:border-border-strong text-on-surface-secondary hover:text-on-surface'}`}>
          <Bookmark className="w-4 h-4 transition-transform duration-200 group-hover/btn:scale-110" strokeWidth={1.8} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
        </button>
        <Link to={`/resource/${item.id}`} aria-label={`Open ${item.name}`} className="group/btn w-12 h-12 rounded-lg bg-surface-elevated/50 border border-border/70 hover:border-border-strong flex flex-col items-center justify-center gap-0.5 text-on-surface-secondary hover:text-on-surface transition-all duration-200 active:scale-95">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={1.8} aria-hidden="true" />
          <span className="font-mono text-mono-sm tabular-nums">Open</span>
        </Link>
        <button type="button" aria-label={`Upvote ${item.name}`} aria-pressed={localUpvoted} onClick={() => setLocalUpvoted((v) => !v)} className={`group/btn w-12 h-12 rounded-lg border flex flex-col items-center justify-center gap-0.5 transition-all duration-200 active:scale-95 ${localUpvoted ? 'bg-electric-blue/15 border-electric-blue text-electric-blue' : 'bg-surface-elevated/50 border-border/70 hover:border-border-strong text-on-surface'}`}>
          <svg className={`w-4 h-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 ${localUpvoted ? '' : 'text-on-surface-secondary'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 6.5 5.5 14.5h13L12 6.5Z" fill="currentColor" fillOpacity={localUpvoted ? '0.22' : '0.14'}></path>
          </svg>
          <span className="font-mono text-mono-sm tabular-nums">{count}</span>
        </button>
      </div>
    </article>
  );
}

export default function HomePage() {
  const { resources, collections, loading } = useData();
  const { isSaved, toggleSaved, savedIds } = useSaved();
  const [activeTab, setActiveTab] = useState('today');
  const [buildFilter, setBuildFilter] = useState('all');

  const featured = useMemo(() => resources.filter((r) => r.featured), [resources]);
  const recent = useMemo(() => [...resources].sort((a, b) => (b.date || '').localeCompare(a.date || '')), [resources]);

  const feedItems = useMemo(() => {
    let base;
    if (activeTab === 'new') base = recent;
    else if (activeTab === 'week' || activeTab === 'trending') base = featured.length ? featured : recent;
    else base = featured.length ? featured : resources;
    const filtered = buildFilter === 'all' ? base : base.filter((r) => (r.pricing || '').toLowerCase().includes(buildFilter) || (r.type || '').toLowerCase().includes(buildFilter));
    return (filtered.length ? filtered : base).slice(0, 8);
  }, [activeTab, buildFilter, resources, featured, recent]);

  const todaysPick = featured[0] || resources[0];
  const topSites = (featured.length ? featured : resources).slice(0, 3);
  const curatedLists = collections.slice(0, 3);
  const recentNotes = recent.slice(0, 2);

  return (
    <main className="relative">
      <SEO
        title="Discover Useful Websites & Free Tools"
        description="Discover useful websites, free online tools, AI resources, digital communities, and hidden corners of the internet worth knowing."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'WebAtlas',
          url: SITE_URL + '/',
          description: 'A curated directory of useful websites, free tools, and digital resources.',
        }}
      />

      <div className="w-full max-w-[1344px] mx-auto px-page-mobile lg:px-page-desktop py-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">

          <aside className="hidden lg:flex lg:col-span-2 flex-col gap-gutter-xl sticky top-24" aria-label="Discovery navigation">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-on-surface-secondary uppercase px-gutter-md mb-gutter-xs">DISCOVERY</span>
              <Link to="/" aria-current="page" className="px-gutter-md py-gutter-sm rounded-lg bg-surface-elevated/70 backdrop-blur-md border border-border/70 text-on-surface font-label text-label-md flex items-center justify-between">
                <span className="inline-flex items-center gap-gutter-sm"><Flame className="w-4 h-4 text-electric-blue" strokeWidth={1.8} aria-hidden="true" /> Feed</span>
                <span className="font-mono text-mono-sm text-on-surface-secondary">{resources.length || 0}</span>
              </Link>
              <Link to="/trending" className="px-gutter-md py-gutter-sm rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40 font-label text-label-md flex items-center gap-gutter-sm transition-colors">
                <TrendingUp className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" /> Trending
              </Link>
              <Link to="/lists" className="px-gutter-md py-gutter-sm rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40 font-label text-label-md flex items-center gap-gutter-sm transition-colors">
                <LayoutGrid className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" /> Categories
              </Link>
              <Link to="/collections" className="px-gutter-md py-gutter-sm rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40 font-label text-label-md flex items-center gap-gutter-sm transition-colors">
                <FolderOpen className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" /> Collections
              </Link>
              <Link to="/trending" className="px-gutter-md py-gutter-sm rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40 font-label text-label-md flex items-center justify-between transition-colors">
                <span className="inline-flex items-center gap-gutter-sm"><Trophy className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" /> Challenges</span>
                <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
              </Link>
              <Link to="/saved" className="px-gutter-md py-gutter-sm rounded-lg text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40 font-label text-label-md flex items-center justify-between transition-colors">
                <span className="inline-flex items-center gap-gutter-sm"><Bookmark className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" /> Saved</span>
                <span className="font-mono text-mono-sm text-on-surface-secondary">{savedIds.length}</span>
              </Link>
            </div>

            <div className="pt-gutter-lg flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-on-surface-secondary uppercase px-gutter-md mb-gutter-xs">CATEGORIES</span>
              {leftCategories.map((c) => (
                <Link key={c.to} to={c.to} className="px-gutter-md py-1.5 rounded-md text-body-sm text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/30 transition-colors">
                  {c.label}
                </Link>
              ))}
            </div>
          </aside>

          <section className="md:col-span-8 lg:col-span-7 flex flex-col gap-gutter-xl min-w-0">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <div>
                  <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">Today&#39;s Featured Websites</h1>
                  <p className="text-body-sm text-on-surface-secondary mt-0.5">Community-ranked launches built with AI tools and traditional engineering.</p>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <select aria-label="Build method filter" value={buildFilter} onChange={(e) => setBuildFilter(e.target.value)} className="h-9 rounded-lg bg-surface-elevated/60 backdrop-blur-md border border-border/70 text-on-surface font-mono text-mono-sm px-gutter-md focus:border-electric-blue focus:ring-0">
                    <option value="all">All Builds</option>
                    <option value="free">Free</option>
                    <option value="freemium">Freemium</option>
                  </select>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-elevated/55 backdrop-blur-xl border border-border/70 overflow-x-auto max-w-full self-start" role="tablist" aria-label="Feed sorting">
                {feedTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button key={tab.id} type="button" role="tab" aria-selected={active} onClick={() => setActiveTab(tab.id)} className={`group px-3.5 py-1.5 rounded-full font-label text-label-sm inline-flex items-center gap-1.5 transition-all duration-200 whitespace-nowrap active:scale-[0.97] ${active ? 'bg-ink-primary text-on-ink-primary shadow-sm' : 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/60'}`}>
                      <Icon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.8} aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div aria-label="Today's featured projects" className="flex flex-col gap-gutter-md">
              {loading ? (
                <div className="p-gutter-xl rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 text-body-sm text-on-surface-secondary">Loading resources...</div>
              ) : feedItems.length === 0 ? (
                <div className="p-gutter-xl rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 text-body-sm text-on-surface-secondary">No resources found.</div>
              ) : (
                feedItems.map((item, idx) => (
                  <ProjectCard key={item.id} item={item} index={idx} saved={isSaved(item.id)} onToggleSave={toggleSaved} />
                ))
              )}
            </div>
          </section>


          <aside className="md:col-span-4 lg:col-span-3 flex flex-col gap-gutter-lg" aria-label="Community highlights">
            <section className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-surface-elevated border border-border/80 inline-flex items-center justify-center font-mono text-[9px] text-on-surface-secondary">W</span>
                  <span className="font-label text-label-sm text-on-surface-secondary">WebAtlas pick today</span>
                </div>
                <span className="font-mono text-mono-sm text-neon-cyan">#01</span>
              </div>
              {todaysPick ? (
                <>
                  <Link to={`/resource/${todaysPick.id}`} className="block overflow-hidden rounded-lg border border-border/80 group">
                    <img src={resourcePreview(todaysPick)} alt={`${todaysPick.name} preview`} className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-105 bg-surface-elevated" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = resourceLogo(todaysPick); e.currentTarget.className = 'w-full aspect-[16/10] object-contain p-8 bg-surface-elevated'; }} />
                  </Link>
                  <div>
                    <h2 className="font-headline text-headline-sm text-on-surface">{todaysPick.name}</h2>
                    <p className="text-body-sm text-on-surface-secondary mt-1">{todaysPick.description}</p>
                  </div>
                  <a href={todaysPick.url} target="_blank" rel="noopener noreferrer" className="group w-full py-gutter-sm rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md inline-flex items-center justify-center gap-1.5 hover:bg-on-surface/90 active:scale-[0.98] transition-all duration-200 shadow-sm">
                    <span>Open live site</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} aria-hidden="true" />
                  </a>
                </>
              ) : (
                <p className="text-body-sm text-on-surface-secondary">Loading today&apos;s pick...</p>
              )}
            </section>

            <section className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between text-label-sm font-label">
                <span className="text-emerald-accent">Week 51 Prompt</span>
                <span className="text-on-surface-secondary">This week</span>
              </div>
              <h2 className="font-headline text-headline-sm text-on-surface">AI-Native Dev Tools</h2>
              <p className="text-body-sm text-on-surface-secondary">Makers are shipping fast, keyboard-first developer interfaces this week.</p>
              <div className="flex items-center justify-between pt-gutter-xs">
                <div className="flex items-center">
                  {topSites.slice(0,3).map((s, i) => (
                    <img key={s.id} src={resourceLogo(s)} alt="" className={`w-6 h-6 rounded-full object-contain bg-surface-elevated border border-surface-card ${i > 0 ? '-ml-2' : ''}`} loading="lazy" />
                  ))}
                  <span className="font-label text-label-sm text-on-surface-secondary ml-2">{Math.max(resources.length, 12)} listed</span>
                </div>
                <Link to="/trending" className="font-label text-label-md text-electric-blue hover:text-neon-cyan inline-flex items-center gap-1 transition-colors group">
                  Join in
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-on-surface">Top Sites to Explore</h2>
                <Link to="/lists" className="font-label text-label-sm text-on-surface-secondary hover:text-on-surface transition-colors">See all</Link>
              </div>
              <div className="flex flex-col gap-gutter-md">
                {topSites.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-gutter-sm">
                    <Link to={`/resource/${item.id}`} className="flex items-center gap-gutter-sm min-w-0">
                      <img src={resourceLogo(item)} alt="" className="w-8 h-8 rounded-full object-contain bg-surface-elevated border border-border p-1" loading="lazy" />
                      <div className="min-w-0">
                        <p className="font-label text-label-md text-on-surface truncate">{item.name}</p>
                        <p className="text-body-sm text-on-surface-secondary truncate">{item.categoryLabel || item.type} · {item.domain}</p>
                      </div>
                    </Link>
                    <button type="button" aria-pressed={isSaved(item.id)} onClick={() => toggleSaved(item.id)} className={`px-gutter-md py-1 rounded-full border font-label text-label-sm transition-colors shrink-0 ${isSaved(item.id) ? 'bg-ink-primary text-on-ink-primary border-ink-primary' : 'bg-surface-elevated/60 border-border/70 hover:border-border-strong text-on-surface'}`}>
                      {isSaved(item.id) ? 'Saved' : 'Save'}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-on-surface">Curated Lists</h2>
                <Link to="/collections" className="font-label text-label-sm text-on-surface-secondary hover:text-on-surface transition-colors">Browse</Link>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                {(curatedLists.length ? curatedLists : [{ id: 'all', title: 'All resources', resourceIds: resources }]).map((c) => (
                  <Link key={c.id} to={c.id === 'all' ? '/lists' : `/collections/${c.id}`} className="group flex items-center justify-between text-body-sm text-on-surface-secondary hover:text-on-surface transition-colors">
                    <span className="truncate">{c.title}</span>
                    <span className="font-mono text-mono-sm text-on-surface-secondary group-hover:text-on-surface shrink-0">{Array.isArray(c.resourceIds) ? c.resourceIds.length : 0}</span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-on-surface">Recent Notes</h2>
              <div className="flex flex-col gap-gutter-md">
                {recentNotes.map((item) => (
                  <div key={item.id} className="flex items-start gap-2.5">
                    <img src={resourceLogo(item)} alt="" className="w-6 h-6 rounded-full object-contain bg-surface-elevated border border-border/80 mt-0.5 shrink-0 p-0.5" loading="lazy" />
                    <p className="text-body-sm text-on-surface-secondary leading-snug">
                      <span className="text-on-surface font-medium">WebAtlas</span> added <Link to={`/resource/${item.id}`} className="text-neon-cyan hover:underline">{item.name}</Link>{item.description ? `: “${item.description.slice(0, 70)}${item.description.length > 70 ? '…' : ''}”` : ''} <span className="text-on-surface-secondary">· {timeLabel(item.date)}</span>
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}



