import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, Clock, Flame, Search, TrendingUp } from 'lucide-react';
import SEO, { SITE_URL } from '../components/SEO';
import { useData } from '../context/DataContext';
import { useSaved } from '../context/SavedContext';
import { resourceLogo, resourcePreview } from '../utils/image';
import ShowcaseShell from '../components/layout/ShowcaseShell';
import { ResourceCardSkeleton, SideCardSkeleton, Skeleton } from '../components/common/Skeleton';

const feedTabs = [
  { id: 'featured', label: 'Featured', icon: Flame },
  { id: 'new', label: 'Recently added', icon: Clock },
  { id: 'trending', label: 'Trending', icon: TrendingUp },
];

function timeLabel(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '';
  const diff = Math.max(0, Date.now() - d.getTime());
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'Today';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function ProjectCard({ item, index, saved, onToggleSave }) {
  const logo = resourceLogo(item);
  const when = timeLabel(item.date);
  const meta = [item.categoryLabel || item.type, item.pricing].filter(Boolean);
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
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="font-mono text-mono-sm text-electric-blue tabular-nums shrink-0">{String(index + 1).padStart(2, '0')}</span>
            <Link to={`/resource/${item.id}`} className="font-headline text-headline-sm text-on-surface hover:text-neon-cyan transition-colors truncate">{item.name}</Link>
            {when ? <span className="font-mono text-mono-sm text-on-surface-secondary hidden sm:inline shrink-0">· {when}</span> : null}
          </div>
          <p className="text-body-sm text-on-surface-secondary mt-0.5 line-clamp-2">{item.description || 'A useful website worth exploring.'}</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-gutter-sm text-body-sm text-on-surface-secondary">
            <span className="text-on-surface/90 truncate">{item.domain || item.name}</span>
            {meta.map((m, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                <span className="text-on-surface-secondary/60" aria-hidden="true">·</span>
                <span className="font-mono text-mono-sm text-on-surface-secondary">{m}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-gutter-sm shrink-0">
        <button type="button" aria-label={saved ? `Remove ${item.name} from saved` : `Save ${item.name}`} aria-pressed={saved} onClick={() => onToggleSave(item.id)} className={`group/btn w-10 h-10 rounded-lg border inline-flex items-center justify-center transition-all duration-200 active:scale-95 ${saved ? 'bg-electric-blue/10 border-electric-blue/50 text-electric-blue' : 'bg-surface-elevated/50 border-border/70 hover:border-border-strong text-on-surface-secondary hover:text-on-surface'}`}>
          <Bookmark className="w-4 h-4 transition-transform duration-200 group-hover/btn:scale-110" strokeWidth={1.8} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
        </button>
        <Link to={`/resource/${item.id}`} className="group/btn h-10 px-3 rounded-lg bg-surface-elevated/50 border border-border/70 hover:border-border-strong inline-flex items-center gap-2 text-on-surface-secondary hover:text-on-surface transition-all duration-200 active:scale-95">
          <span className="font-label text-label-sm">View</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function SideCard({ title, action, children }) {
  return (
    <section className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-headline text-headline-sm text-on-surface">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export default function HomePage() {
  const { resources, collections, loading, error, refresh, categories } = useData();
  const { isSaved, toggleSaved } = useSaved();
  const [activeTab, setActiveTab] = useState('featured');
  const [query, setQuery] = useState('');

  const featured = useMemo(() => resources.filter((r) => r.featured), [resources]);
  const recent = useMemo(() => [...resources].sort((a, b) => (b.date || '').localeCompare(a.date || '')), [resources]);

  const feedItems = useMemo(() => {
    const base = activeTab === 'new' ? recent : featured.length ? featured : resources;
    const q = query.trim().toLowerCase();
    if (!q) return base.slice(0, 12);
    return resources.filter((r) => [r.name, r.description, r.domain, r.categoryLabel, r.type].filter(Boolean).some((v) => String(v).toLowerCase().includes(q))).slice(0, 12);
  }, [activeTab, featured, recent, resources, query]);

  const todaysPick = featured[0] || resources[0];
  const topCategories = (categories || []).filter((c) => c.id !== 'all').slice(0, 5);
  const curated = collections.slice(0, 4);

  return (
    <main className="relative">
      <SEO
        title="Discover Useful Websites & Free Tools"
        description="Find useful websites, free AI tools, developer resources, design tools, and curated online resources. WebAtlas helps you discover the best free tools and websites by category."
        path="/"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'WebAtlas',
            url: SITE_URL + '/',
            description: 'A curated directory of useful websites, free tools, AI resources, and digital communities.',
            potentialAction: { '@type': 'SearchAction', target: SITE_URL + '/search?q={search_term_string}', 'query-input': 'required name=search_term_string' }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'WebAtlas',
            url: SITE_URL + '/',
            logo: SITE_URL + '/favicon.svg'
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'What is WebAtlas?', acceptedAnswer: { '@type': 'Answer', text: 'WebAtlas is a curated directory of useful websites, free tools, AI resources, developer tools, design resources, and online communities.' } },
              { '@type': 'Question', name: 'Are the tools on WebAtlas free?', acceptedAnswer: { '@type': 'Answer', text: 'Many listings are free or freemium. Each resource page shows pricing information when available so you can check before visiting.' } },
              { '@type': 'Question', name: 'How can I find the right resource?', acceptedAnswer: { '@type': 'Answer', text: 'Browse by category, open a curated collection, or use search to find tools by name, use case, or domain.' } },
              { '@type': 'Question', name: 'Can I submit a website to WebAtlas?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can submit a useful website or tool from the Submit page. Submissions are stored as real listings.' } }
            ]
          }
        ]}
      />

      <ShowcaseShell
        right={
          loading ? (
            <>
              <div className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg space-y-gutter-md">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="w-full aspect-[16/10] rounded-lg" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-5/6" />
                <Skeleton className="h-10 w-full rounded-full" />
              </div>
              <SideCardSkeleton lines={5} />
              <SideCardSkeleton lines={4} />
            </>
          ) : (
            <>
              <SideCard title="Today's pick">
                {todaysPick ? (
                  <>
                    <Link to={`/resource/${todaysPick.id}`} className="block overflow-hidden rounded-lg border border-border/70 group">
                      <img src={resourcePreview(todaysPick)} alt={`${todaysPick.name} preview`} className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-105 bg-surface-elevated" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = resourceLogo(todaysPick); e.currentTarget.className = 'w-full aspect-[16/10] object-contain p-8 bg-surface-elevated'; }} />
                    </Link>
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-surface">{todaysPick.name}</h3>
                      <p className="text-body-sm text-on-surface-secondary mt-1 line-clamp-3">{todaysPick.description}</p>
                    </div>
                    <a href={todaysPick.url} target="_blank" rel="noopener noreferrer" className="group w-full py-gutter-sm rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md inline-flex items-center justify-center gap-1.5 hover:bg-on-surface/90 active:scale-[0.98] transition-all duration-200 shadow-sm">
                      <span>Visit website</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </>
                ) : (
                  <p className="text-body-sm text-on-surface-secondary">No resources available yet.</p>
                )}
              </SideCard>

              <SideCard title="Categories" action={<Link to="/lists" className="font-label text-label-sm text-on-surface-secondary hover:text-on-surface transition-colors">View all</Link>}>
                <div className="flex flex-col gap-1">
                  {topCategories.map((c) => (
                    <Link key={c.id} to={`/categories/${c.id}`} className="group flex items-center justify-between text-body-sm text-on-surface-secondary hover:text-on-surface transition-colors py-1">
                      <span className="truncate">{c.name}</span>
                      <span className="font-mono text-mono-sm text-on-surface-secondary group-hover:text-on-surface shrink-0">{c.count ?? ''}</span>
                    </Link>
                  ))}
                  {!topCategories.length && <p className="text-body-sm text-on-surface-secondary">No categories yet.</p>}
                </div>
              </SideCard>

              <SideCard title="Collections" action={<Link to="/collections" className="font-label text-label-sm text-on-surface-secondary hover:text-on-surface transition-colors">Browse</Link>}>
                <div className="flex flex-col gap-gutter-sm">
                  {curated.map((c) => (
                    <Link key={c.id} to={`/collections/${c.id}`} className="group flex items-center justify-between text-body-sm text-on-surface-secondary hover:text-on-surface transition-colors">
                      <span className="truncate">{c.title}</span>
                      <span className="font-mono text-mono-sm text-on-surface-secondary group-hover:text-on-surface shrink-0">{Array.isArray(c.resourceIds) ? c.resourceIds.length : 0}</span>
                    </Link>
                  ))}
                  {!curated.length && <p className="text-body-sm text-on-surface-secondary">No collections yet.</p>}
                </div>
              </SideCard>
            </>
          )
        }
      >
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md">
              <div>
                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Discover products worth using</h1>
                <p className="text-body-sm text-on-surface-secondary mt-1.5">Explore useful websites, tools, and digital products.</p>
              </div>
              <div className="flex items-center h-9 w-full sm:w-72 px-gutter-md rounded-lg bg-surface-elevated/60 backdrop-blur-md border border-border/70 text-on-surface-secondary gap-gutter-sm focus-within:border-electric-blue">
                <Search className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter resources..."
                  aria-label="Filter resources"
                  className="w-full bg-transparent border-0 p-0 text-body-sm text-on-surface placeholder-on-surface-secondary focus:ring-0"
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-elevated/55 backdrop-blur-xl border border-border/70 overflow-x-auto max-w-full self-start" role="tablist" aria-label="Feed filter">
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

          <div aria-label="Resources" className="flex flex-col gap-gutter-md">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => <div key={i} className="rounded-xl bg-surface-card/65 border border-border/70 overflow-hidden"><div className="aspect-[16/10] bg-white/[0.06] animate-pulse" /><div className="p-gutter-lg space-y-3"><div className="h-4 w-2/3 bg-white/[0.06] rounded animate-pulse" /><div className="h-3.5 w-full bg-white/[0.06] rounded animate-pulse" /><div className="h-3.5 w-4/5 bg-white/[0.06] rounded animate-pulse" /></div></div>)
            ) : error ? (
              <div className="p-gutter-xl rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 text-center space-y-md">
                <p className="font-headline text-headline-sm text-on-surface">Couldn't load resources</p>
                <p className="text-body-sm text-on-surface-secondary">There was a problem loading the feed. Please try again.</p>
                <button type="button" onClick={refresh} className="inline-flex items-center px-md py-2 rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md">Retry</button>
              </div>
            ) : feedItems.length === 0 ? (
              <div className="p-gutter-xl rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70">
                <p className="font-headline text-headline-sm text-on-surface">No resources found</p>
                <p className="text-body-sm text-on-surface-secondary mt-1">Try a different filter or search term.</p>
              </div>
            ) : (
              feedItems.map((item, index) => (
                <ProjectCard
                  key={item.id}
                  item={item}
                  index={index}
                  saved={isSaved(item.id)}
                  onToggleSave={toggleSaved}
                />
              ))
            )}
          </div>

          <section className="rounded-xl border border-border/70 bg-surface-card/55 backdrop-blur-xl p-gutter-xl space-y-gutter-md">
            <div>
              <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Browse by intent</p>
              <h2 className="font-headline text-headline-sm text-on-surface tracking-tight">Find the right free tools and websites</h2>
              <p className="text-body-md text-on-surface-secondary mt-2 max-w-3xl">WebAtlas organizes useful websites and online resources by category so people can quickly find free AI tools, developer tools, design resources, learning platforms, and productivity software.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
              {[
                { title: 'Free AI tools', to: '/categories/ai-tools', desc: 'Discover AI websites for writing, coding, design, and everyday work.' },
                { title: 'Developer tools', to: '/categories/developer-tools', desc: 'Find developer tools, APIs, and websites for building software.' },
                { title: 'Design & UI resources', to: '/categories/design-ui', desc: 'Explore design tools, UI inspiration, and creative resources.' },
                { title: 'Student resources', to: '/categories/student-resources', desc: 'Find free websites and tools for studying, learning, and projects.' },
              ].map((card) => (
                <Link key={card.title} to={card.to} className="rounded-lg border border-border/60 bg-surface-elevated/35 p-gutter-lg hover:border-border-strong hover:bg-surface-elevated/55 transition-colors">
                  <h3 className="font-label text-label-lg text-on-surface">{card.title}</h3>
                  <p className="text-body-sm text-on-surface-secondary mt-1.5">{card.desc}</p>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                ['AI Tools','/categories/ai-tools'],['Developer Tools','/categories/developer-tools'],['Design & UI','/categories/design-ui'],['Productivity','/categories/productivity'],['Learning & Courses','/categories/learning-courses'],['Marketing & SEO','/categories/marketing-seo'],['Open Source','/categories/open-source'],['Free Assets','/categories/free-assets'],['Startup & Business','/categories/startup-business'],['Student Resources','/categories/student-resources'],
              ].map(([name,to]) => (
                <Link key={to} to={to} className="inline-flex items-center h-9 px-4 rounded-full border border-border/70 bg-surface-elevated/40 text-body-sm text-on-surface-secondary hover:text-on-surface hover:border-border-strong transition-colors">{name}</Link>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-border/70 bg-surface-card/55 backdrop-blur-xl p-gutter-xl">
            <h2 className="font-headline text-headline-sm text-on-surface tracking-tight mb-gutter-md">Frequently asked questions</h2>
            <div className="space-y-sm">
              {[
                { q: 'What is WebAtlas?', a: 'WebAtlas is a curated directory of useful websites, free tools, AI resources, developer tools, design resources, and online communities.' },
                { q: 'Are the tools on WebAtlas free?', a: 'Many listings are free or freemium. Each resource page shows pricing information when available so you can check before visiting.' },
                { q: 'How can I find the right resource?', a: 'Browse by category, open a curated collection, or use search to find tools by name, use case, or domain.' },
                { q: 'Can I submit a website to WebAtlas?', a: 'Yes. You can submit a useful website or tool from the Submit page. Submissions are stored as real listings.' },
              ].map((f) => (
                <details key={f.q} className="border border-border/70 rounded-xl bg-surface-elevated/25 p-md">
                  <summary className="font-body text-body-md text-on-surface cursor-pointer">{f.q}</summary>
                  <p className="mt-sm font-body text-body-sm text-on-surface-secondary">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </ShowcaseShell>
    </main>
  );
}
