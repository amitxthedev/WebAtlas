import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useSaved } from '../context/SavedContext';
import { resourceLogo } from '../utils/image';
import { ResourceGridCardSkeleton } from '../components/common/Skeleton';
import SEO from '../components/SEO';

const pricingFilters = ['All', 'Free', 'Freemium', 'Paid'];

export default function AllListsPage() {
  const { resources, categories, loading, error, refresh } = useData();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [pricing, setPricing] = useState(params.get('pricing') || 'All');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isSaved, toggleSaved } = useSaved();

  useEffect(() => {
    setQuery(params.get('q') || '');
    setCategory(params.get('category') || 'all');
    setPricing(params.get('pricing') || 'All');
  }, [params]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query) next.set('q', query);
    if (category && category !== 'all') next.set('category', category);
    if (pricing && pricing !== 'All') next.set('pricing', pricing);
    setParams(next, { replace: true });
  }, [query, category, pricing, setParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((r) => {
      const matchCategory = category === 'all' ? true : r.category === category;
      const matchPricing = pricing === 'All' ? true : r.pricing === pricing;
      const hay = `${r.name} ${r.domain} ${r.description} ${r.categoryLabel} ${r.pricing} ${(r.tags || []).join(' ')}`.toLowerCase();
      const matchQuery = q ? hay.includes(q) : true;
      return matchCategory && matchPricing && matchQuery;
    });
  }, [query, category, pricing, resources]);

  const counts = useMemo(() => {
    const map = { all: resources.length };
    for (const c of categories) {
      if (c.id === 'all') continue;
      map[c.id] = resources.filter((r) => r.category === c.id).length;
    }
    return map;
  }, [resources, categories]);

  const clearFilters = () => { setQuery(''); setCategory('all'); setPricing('All'); };

  const SidebarContent = ({ mobile = false }) => (
    <div className="space-y-lg">
      <div className="space-y-sm">
        <h2 className="font-label text-label-md text-on-surface">Categories</h2>
        <div className="flex flex-col border-l border-border/60" role="group" aria-label="Filter by category">
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button key={cat.id} type="button" onClick={() => { setCategory(cat.id); if (mobile) setSidebarOpen(false); }} className={`group flex items-center justify-between -ml-px pl-md pr-xs py-1.5 border-l-2 font-body text-body-sm transition-colors text-left ${active ? 'border-electric-blue text-on-surface' : 'border-transparent text-on-surface-secondary hover:text-on-surface hover:border-border'}`} aria-pressed={active}>
                <span>{cat.name}</span>
                <span className={`font-mono text-mono-sm tabular-nums ${active ? 'text-electric-blue' : 'text-on-surface-secondary'}`}>{counts[cat.id] ?? 0}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-sm pt-lg border-t border-border/60">
        <h2 className="font-label text-label-md text-on-surface">License</h2>
        <div className="flex flex-col gap-1" role="group" aria-label="Filter by pricing">
          {pricingFilters.map((p) => {
            const active = pricing === p;
            const label = p === 'All' ? 'All licenses' : p;
            return (
              <button key={p} type="button" onClick={() => { setPricing(p); if (mobile) setSidebarOpen(false); }} className={`flex items-center gap-sm py-1 font-body text-body-sm transition-colors text-left ${active ? 'text-on-surface' : 'text-on-surface-secondary hover:text-on-surface'}`} aria-pressed={active}>
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? 'bg-electric-blue' : 'bg-border'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <main>
      <SEO title="Browse All Resources" description="Browse the full WebAtlas directory of useful websites, free tools, and curated resources." path="/lists" />
      <div className="space-y-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-lg">
          <div className="max-w-xl">
            <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Directory</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">All listed resources</h1>
            <p className="text-body-md text-on-surface-secondary mt-2">Browse useful websites, tools, and communities.</p>
          </div>
          <div className="w-full sm:w-72 shrink-0">
            <label htmlFor="directory-search" className="sr-only">Filter resources</label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-on-surface-secondary absolute left-3.5 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
              <input id="directory-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by name or domain..." className="w-full h-10 pl-10 pr-md rounded-full bg-surface-elevated/60 border border-border/70 text-on-surface placeholder:text-on-surface-secondary font-body text-body-sm focus:outline-none focus:border-electric-blue" />
            </div>
            {(query || category !== 'all' || pricing !== 'All') && (
              <div className="mt-sm flex items-center justify-between gap-sm">
                <span className="font-mono text-mono-sm text-on-surface-secondary">{filtered.length} results</span>
                <button type="button" onClick={clearFilters} className="font-mono text-mono-sm text-electric-blue hover:underline underline-offset-4">Clear filters</button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:hidden flex items-center justify-between gap-sm">
          <button type="button" onClick={() => setSidebarOpen(true)} className="inline-flex items-center gap-sm h-10 px-md rounded-full border border-border/70 bg-surface-elevated/60 text-on-surface font-label text-label-md">
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            Filters
          </button>
          <span className="font-mono text-mono-sm text-on-surface-secondary">{filtered.length} results</span>
        </div>

        <div className={`lg:hidden fixed inset-0 z-[120] ${sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!sidebarOpen}>
          <button type="button" aria-label="Close filters" onClick={() => setSidebarOpen(false)} className={`absolute inset-0 bg-black/55 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`} />
          <aside className={`absolute top-0 left-0 bottom-0 w-[min(86vw,340px)] overflow-y-auto bg-surface border-r border-border p-md pt-lg space-y-xl transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex items-center justify-between pb-sm border-b border-border/80">
              <span className="font-label text-label-lg text-on-surface">Filters</span>
              <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close filters" className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border/70 text-on-surface">
                <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <SidebarContent mobile />
          </aside>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <aside className="hidden lg:block lg:col-span-3 xl:col-span-3">
            <div className="sticky top-24 rounded-xl border border-border/70 bg-surface-card/55 backdrop-blur-xl p-gutter-lg">
              <SidebarContent />
            </div>
          </aside>

          <div className="lg:col-span-9 xl:col-span-9 min-w-0">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md" aria-label="Loading resources" aria-busy="true">
                {Array.from({ length: 8 }).map((_, i) => <ResourceGridCardSkeleton key={i} />)}
              </div>
            ) : error ? (
              <div className="p-2xl text-center space-y-md rounded-xl border border-border/70 bg-surface-card/55">
                <p className="font-headline text-headline-sm text-on-surface">Couldn't load resources</p>
                <p className="text-body-sm text-on-surface-secondary">There was a problem loading the directory. Please try again.</p>
                <button type="button" onClick={refresh} className="inline-flex items-center px-md py-2 rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md">Retry</button>
              </div>
            ) : filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {filtered.map((resource) => {
                  const saved = isSaved(resource.id);
                  return (
                    <article key={resource.id} className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl p-gutter-lg h-full flex flex-col justify-between gap-md hover:border-border-strong transition-colors duration-200">
                      <div className="space-y-md">
                        <div className="flex items-start justify-between gap-md">
                          <Link to={`/resource/${resource.id}`} className="flex items-center gap-md min-w-0">
                            <img src={resourceLogo(resource)} alt={`${resource.name} logo`} className="w-11 h-11 rounded-md object-contain border border-border/70 shrink-0 bg-white p-1.5" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://www.google.com/s2/favicons?domain=${resource.domain}&sz=64`; }} />
                            <div className="min-w-0">
                              <div className="flex items-center gap-xs">
                                <h3 className="font-headline text-headline-sm text-on-surface truncate">{resource.name}</h3>
                                {resource.isNew ? <span className="font-mono text-mono-sm text-on-surface-secondary shrink-0">New</span> : null}
                              </div>
                              <p className="font-mono text-mono-sm text-on-surface-secondary truncate">{resource.domain} · {resource.categoryLabel}</p>
                            </div>
                          </Link>
                          <button type="button" aria-label={saved ? `Remove ${resource.name} from saved` : `Save ${resource.name}`} aria-pressed={saved} onClick={() => toggleSaved(resource.id)} className={`w-9 h-9 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors ${saved ? 'bg-electric-blue/10 border-electric-blue/50 text-electric-blue' : 'bg-surface-elevated/50 border-border/70 text-on-surface-secondary hover:text-on-surface'}`}>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6.5 4.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16l-5.5-3.4-5.5 3.4v-16Z"/></svg>
                          </button>
                        </div>
                        <p className="text-body-sm text-on-surface-secondary line-clamp-2">{resource.description}</p>
                      </div>
                      <div className="flex items-center justify-between gap-sm">
                        <span className="font-mono text-mono-sm text-on-surface-secondary">{resource.pricing || '—'}</span>
                        <Link to={`/resource/${resource.id}`} className="font-label text-label-sm text-on-surface-secondary hover:text-on-surface transition-colors">View details</Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="p-2xl text-center rounded-xl border border-border/70 bg-surface-card/55">
                <p className="font-headline text-headline-sm text-on-surface">No resources found</p>
                <p className="text-body-sm text-on-surface-secondary mt-2">Try a different search or filter.</p>
                <button type="button" onClick={clearFilters} className="mt-md font-label text-label-md text-electric-blue hover:underline underline-offset-4">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
