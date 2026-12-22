import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
const pricingFilters = ['All','Free','Freemium','Paid'];
import { useData } from '../context/DataContext';
import { useSaved } from '../context/SavedContext';
import { resourceLogo } from '../utils/image';
import Spinner from '../components/common/Spinner';
import SEO from '../components/SEO';

export default function AllListsPage() {
  const { resources, categories, loading, error } = useData();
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

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setPricing('All');
  };

  const SidebarContent = ({ mobile = false }) => (
    <>
      <div className="space-y-sm">
        <h2 className="font-label text-label-md text-on-background">Categories</h2>
        <div className="flex flex-col border-l border-border/60" role="group" aria-label="Filter by category">
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => { setCategory(cat.id); if (mobile) setSidebarOpen(false); }}
                className={`group flex items-center justify-between -ml-px pl-md pr-xs py-1.5 border-l-2 font-body text-body-sm transition-colors duration-[150ms] text-left ${
                  active
                    ? 'border-primary text-on-background'
                    : 'border-transparent text-text-secondary hover:text-on-background hover:border-border'
                }`}
                aria-pressed={active}
              >
                <span>{cat.name}</span>
                <span className={`font-mono text-mono-xs tabular-nums ${active ? 'text-primary' : 'text-text-muted group-hover:text-text-secondary'}`}>
                  {counts[cat.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-sm pt-lg border-t border-dashed border-border/80">
        <h2 className="font-label text-label-md text-on-background">License</h2>
        <div className="flex flex-col gap-1" role="group" aria-label="Filter by pricing">
          {pricingFilters.map((p) => {
            const active = pricing === p;
            const label = p === 'All' ? 'All licenses' : p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => { setPricing(p); if (mobile) setSidebarOpen(false); }}
                className={`flex items-center gap-sm py-1 font-body text-body-sm transition-colors duration-[150ms] text-left ${
                  active ? 'text-on-background' : 'text-text-secondary hover:text-on-background'
                }`}
                aria-pressed={active}
              >
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? 'bg-primary' : 'bg-border'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  return (
    <main className="bg-surface">
      <SEO title="Browse All Resources" description="Browse the full WebAtlas directory of useful websites, free tools, and curated resources." path="/lists" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="flex flex-col lg:flex-row lg:items-start">
            {/* Mobile filters trigger */}
            <div className="lg:hidden pt-md pb-xs flex items-center justify-between gap-sm">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex items-center gap-sm h-10 px-md rounded-full border border-border bg-surface text-on-surface font-label text-label-md"
              >
                <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Filters
              </button>
              <span className="font-mono text-mono-xs text-text-secondary">{filtered.length} results</span>
            </div>

            {/* Mobile sidebar drawer */}
            <div className={`lg:hidden fixed inset-0 z-[60] ${sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!sidebarOpen}>
              <button type="button" aria-label="Close filters" onClick={() => setSidebarOpen(false)} className={`absolute inset-0 bg-black/55 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`} />
              <aside className={`absolute top-0 left-0 bottom-0 w-[min(86vw,340px)] overflow-y-auto bg-black border-r border-border p-md pt-lg space-y-xl transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between pb-sm border-b border-border/80">
                  <span className="font-label text-label-lg text-on-background">Filters</span>
                  <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close filters" className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border text-on-surface">
                    <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
                <SidebarContent mobile />
              </aside>
            </div>

            {/* Desktop fixed sidebar */}
            <div className="hidden lg:block lg:w-56 xl:w-60 shrink-0">
              <aside className="lg:w-56 xl:w-60 lg:fixed lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto border-b lg:border-b-0 border-dashed border-border/80 pt-xl pb-xl lg:pr-xl space-y-xl bg-black">
                <SidebarContent />
              </aside>
            </div>

            <div className="flex-1 min-w-0 py-xl lg:pl-xl lg:border-l border-dashed border-border/80 space-y-xl">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-lg">
                <div className="space-y-xs">
                  <h1 className="font-display text-headline-lg text-on-background tracking-tight">
                    <span className="text-gradient-animated">All listed</span> resources
                  </h1>
                  <p className="font-body text-body-md text-text-secondary">
                    Hand-curated websites, utilities, communities, and independent archives.
                  </p>
                </div>

                <div className="w-full sm:w-72 shrink-0">
                  <label htmlFor="directory-search" className="sr-only">Filter resources by name or keyword</label>
                  <div className="relative flex items-center">
                    <Search className="w-4 h-4 text-text-secondary absolute left-3.5 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
                    <input
                      id="directory-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Filter by name or domain..."
                      className="w-full h-10 pl-10 pr-md rounded-full bg-surface border border-border text-on-surface placeholder:text-text-secondary font-body text-body-sm focus:outline-none focus:border-primary focus:ring-0"
                    />
                  </div>
                  {(query || category !== 'all' || pricing !== 'All') && (
                    <div className="mt-sm flex items-center justify-between gap-sm">
                      <span className="font-mono text-mono-xs text-text-secondary">{filtered.length} results</span>
                      <button type="button" onClick={clearFilters} className="font-mono text-mono-xs text-primary hover:underline underline-offset-4">Clear filters</button>
                    </div>
                  )}
                </div>
              </div>

              <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
                {loading ? (
                  <div className="p-2xl flex items-center justify-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-text-secondary">Loading resources...</p></div>
                ) : error ? (
                  <div className="p-2xl text-center space-y-md">
                    <p className="font-display text-headline-sm text-on-background">Couldn’t load resources</p>
                    <p className="font-body text-body-sm text-text-secondary">{error}</p>
                  </div>
                ) : filtered.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
                    {filtered.map((resource, idx) => {
                      const isLastOdd = filtered.length % 2 === 1 && idx === filtered.length - 1;
                      const isRightCol = idx % 2 === 1;
                      const isLastRow = idx >= filtered.length - (filtered.length % 2 === 0 ? 2 : 1);
                      const saved = isSaved(resource.id);
                      return (
                        <div
                          key={resource.id}
                          className={[
                            'p-lg',
                            !isLastRow ? 'border-b border-dashed border-border/80' : '',
                            !isRightCol && !isLastOdd ? 'md:border-r border-dashed border-border/80' : '',
                          ].join(' ')}
                        >
                          <article className="rounded-xl border border-border bg-surface p-lg h-full flex flex-col justify-between gap-md hover:border-text-muted transition-colors duration-[200ms]">
                            <div className="space-y-md">
                              <div className="flex items-start justify-between gap-md">
                                <Link to={`/resource/${resource.id}`} className="flex items-center gap-md min-w-0">
                                  <img
                                    src={resourceLogo(resource)}
                                    alt={`${resource.name} logo`}
                                    className="w-11 h-11 rounded-md object-contain border border-border shrink-0 bg-white p-1.5"
                                    loading="lazy"
                                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = `https://www.google.com/s2/favicons?domain=${resource.domain}&sz=64`; }}
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-xs">
                                      <h3 className="font-display text-headline-sm text-on-surface truncate">{resource.name}</h3>
                                      {resource.isNew ? <span className="font-mono text-mono-xs bg-red-600 text-white px-1.5 py-0.5 rounded-sm shrink-0">NEW</span> : null}
                                    </div>
                                    <p className="font-mono text-mono-xs text-text-secondary truncate">{resource.domain} · {resource.categoryLabel}</p>
                                  </div>
                                </Link>
                                <button
                                  type="button"
                                  aria-label={`Save ${resource.name}`}
                                  onClick={() => toggleSaved(resource.id)}
                                  className={`w-8 h-8 rounded-full border border-border bg-background flex items-center justify-center shrink-0 transition-colors duration-[150ms] ${saved ? 'text-primary' : 'text-text-secondary hover:text-on-surface'}`}
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path></svg>
                                </button>
                              </div>
                              <p className="font-body text-body-sm text-text-secondary text-pretty">
                                {resource.description}
                              </p>
                            </div>
                            <div className="flex items-center justify-between gap-sm pt-xs">
                              <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full">{resource.pricing}</span>
                              <Link to={`/resource/${resource.id}`} className="group inline-flex items-center gap-xs text-text-secondary hover:text-primary font-label text-label-md transition-colors duration-[150ms]">
                                <span>View details</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:translate-x-0.5" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                              </Link>
                            </div>
                          </article>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-2xl text-center space-y-md">
                    <p className="font-display text-headline-sm text-on-background">No matching resources</p>
                    <p className="font-body text-body-sm text-text-secondary">{resources.length === 0 ? 'No resources available.' : 'Try clearing a category filter or broadening your search term.'}</p>
                    <button type="button" onClick={clearFilters} className="inline-flex items-center px-md py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md">
                      Show all {resources.length} resources
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
