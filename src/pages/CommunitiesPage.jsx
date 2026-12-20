import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Spinner from '../components/common/Spinner';
import { resourceLogo } from '../utils/image';
import SEO from '../components/SEO';

export default function CommunitiesPage() {
  const { resources, loading, error } = useData();
  const communities = resources.filter((r) => r.categoryId === 'communities-forums' || r.categoryLabel === 'Communities & Forums' || r.category === 'communities-forums');
  return (
    <main className="bg-surface">
      <SEO title="Communities" description="Discover useful online communities curated by WebAtlas." path="/communities" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="max-w-xl space-y-xs mb-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Communities</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Places where curious people gather</h1>
            <p className="font-body text-body-md text-text-secondary">Forums, networks, and corners of the web with real conversation and shared curiosity.</p>
          </div>
          <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
            {loading && <div className="p-xl flex items-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-text-secondary">Loading communities...</p></div>}
            {!loading && error && <div className="p-xl"><p className="font-mono text-mono-xs text-badge-new">{error}</p></div>}
            {!loading && !error && communities.length === 0 && <div className="p-xl"><p className="font-body text-body-md text-text-secondary">No communities available.</p></div>}
            {communities.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
                {communities.map((c, idx) => {
                  const isLastOdd = communities.length % 2 === 1 && idx === communities.length - 1;
                  const isRightCol = idx % 2 === 1;
                  const isLastRow = idx >= communities.length - (communities.length % 2 === 0 ? 2 : 1);
                  const logo = resourceLogo(c);
                  return (
                    <div key={c.id} className={`p-lg ${!isLastRow ? 'border-b border-dashed border-border/80' : ''} ${!isRightCol && !isLastOdd ? 'md:border-r border-dashed border-border/80' : ''}`}>
                      <article className="rounded-xl border border-border bg-surface p-lg h-full flex flex-col justify-between gap-md hover:border-text-muted transition-colors duration-[220ms]">
                        <div className="flex items-start justify-between gap-md">
                          <div className="flex items-center gap-md min-w-0">
                            <img src={logo} alt="" className="w-10 h-10 rounded-md object-cover border border-border bg-surface-elevated shrink-0" loading="lazy" />
                            <div className="min-w-0">
                              <h2 className="font-display text-headline-sm text-on-surface truncate">{c.name}</h2>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">{c.domain}</p>
                            </div>
                          </div>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full shrink-0">{c.categoryLabel || c.category}</span>
                        </div>
                        <p className="font-body text-body-sm text-text-secondary">{c.description}</p>
                        <div className="flex items-center justify-between pt-xs">
                          <span className="font-mono text-mono-xs text-text-muted">{c.pricing}</span>
                          <a href={c.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-xs font-label text-label-md text-text-secondary hover:text-primary transition-colors">
                            <span>Visit Community</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
