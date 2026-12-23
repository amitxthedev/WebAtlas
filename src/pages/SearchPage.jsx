import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';
import ShowcaseShell from '../components/layout/ShowcaseShell';

export default function SearchPage() {
  const { resources, loading } = useData();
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
    <main>
      <SEO title="Search" description="Search useful websites, free tools, and curated resources on WebAtlas." path="/search" noindex={true} />
      <ShowcaseShell>
        <div className="space-y-gutter-xl">
          <div className="max-w-xl">
            <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Search</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Search the directory</h1>
            <p className="text-body-md text-on-surface-secondary mt-2">Find resources by name, domain, category, or description.</p>
          </div>

          <form onSubmit={onSubmit} className="max-w-xl">
            <label htmlFor="global-search" className="sr-only">Search resources</label>
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-on-surface-secondary absolute left-4 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
              <input id="global-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, domain, or category..." autoFocus className="w-full h-12 pl-11 pr-md rounded-full bg-surface-elevated/60 border border-border/70 text-on-surface placeholder:text-on-surface-secondary font-body text-body-md focus:outline-none focus:border-electric-blue transition-colors" />
            </div>
          </form>

          {query ? (
            <>
              <p className="font-mono text-mono-sm text-on-surface-secondary">{results.length} {results.length === 1 ? 'result' : 'results'} for <span className="text-on-surface">“{query}”</span></p>
              {results.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
                  {results.map((resource) => <ResourceCard key={resource.id} resource={resource} showDate />)}
                </div>
              ) : (
                <div className="p-gutter-xl rounded-xl bg-surface-card/65 border border-border/70">
                  <p className="font-headline text-headline-sm text-on-surface">No matches found</p>
                  <p className="text-body-sm text-on-surface-secondary mt-1">Try a different keyword.</p>
                </div>
              )}
            </>
          ) : (
            <p className="text-body-sm text-on-surface-secondary">{loading ? 'Loading resources...' : 'Type to search resources.'}</p>
          )}
        </div>
      </ShowcaseShell>
    </main>
  );
}
