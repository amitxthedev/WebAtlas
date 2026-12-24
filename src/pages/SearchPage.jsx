import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';

export default function SearchPage() {
  const { resources } = useData();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');

  useEffect(() => { setQ(params.get('q') || ''); }, [params]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return resources.filter((r) => {
      const hay = `${r.name} ${r.domain} ${r.description} ${r.categoryLabel} ${r.pricing} ${(r.tags || []).join(' ')}`.toLowerCase();
      return hay.includes(query);
    });
  }, [q, resources]);

  const onSubmit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (q.trim()) next.set('q', q.trim());
    setParams(next);
  };

  const query = q.trim();

  return (
    <main className="bg-surface">
      <SEO title="Search Resources" description="Search useful websites, free tools, and curated resources on WebAtlas." path="/search" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl min-h-[60vh]">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="max-w-xl space-y-xs mb-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Search</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Search the directory</h1>
            <p className="font-body text-body-md text-text-secondary">Find resources by name, domain, category, or tag.</p>
          </div>

          <form onSubmit={onSubmit} className="max-w-xl mb-xl">
            <label htmlFor="global-search" className="sr-only">Search resources</label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-text-secondary absolute left-4 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
              <input
                id="global-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name, domain, or category..."
                autoFocus
                className="w-full h-12 pl-11 pr-md rounded-full bg-surface border border-border text-on-surface placeholder:text-text-muted font-body text-body-md focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/30 transition-colors"
              />
            </div>
          </form>

          {query ? (
            <>
              <p className="font-mono text-mono-xs text-text-secondary mb-lg">
                {results.length} {results.length === 1 ? 'result' : 'results'} for <span className="text-on-background">“{query}”</span>
              </p>
              {results.length > 0 ? (
                <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
                    {results.map((resource, idx) => {
                      const isLastOdd = results.length % 2 === 1 && idx === results.length - 1;
                      const isRightCol = idx % 2 === 1;
                      const isLastRow = idx >= results.length - (results.length % 2 === 0 ? 2 : 1);
                      return (
                        <div key={resource.id} className={`p-lg ${!isLastRow ? 'border-b border-dashed border-border/80' : ''} ${!isRightCol && !isLastOdd ? 'md:border-r border-dashed border-border/80' : ''}`}>
                          <ResourceCard resource={resource} showDate />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="border border-dashed border-border/80 rounded-2xl p-2xl text-center bg-surface/30">
                  <p className="font-display text-headline-md text-on-background mb-sm">No matches found</p>
                  <p className="font-body text-body-md text-text-secondary mb-lg max-w-md mx-auto">Try a different keyword, or browse the full directory.</p>
                  <Link to="/lists" className="inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover px-lg py-2 rounded-full font-label text-label-md transition-colors duration-[150ms]">Browse all lists</Link>
                </div>
              )}
            </>
          ) : (
            <div className="border border-dashed border-border/80 rounded-2xl p-2xl bg-surface/30">
              <p className="font-body text-body-md text-text-secondary">Try searching for “design”, “Excalidraw”, or “developer”.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
