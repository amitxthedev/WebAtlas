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
    <main>
      <SEO title="Communities" description="Discover useful online communities curated by WebAtlas." path="/communities" noindex={false} />
      <div>
        <div className="">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-on-surface-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="max-w-xl space-y-xs mb-xl">
            <p className="font-mono text-mono-sm text-on-surface-secondary">Communities</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Places where curious people gather</h1>
            <p className="font-body text-body-md text-on-surface-secondary">Forums, networks, and corners of the web with real conversation and shared curiosity.</p>
          </div>
          <div className="border border-dashed border-border/70 rounded-2xl overflow-hidden">
            {loading && <div className="p-xl flex items-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-on-surface-secondary">Loading communities...</p></div>}
            {!loading && error && <div className="p-xl"><p className="font-mono text-mono-xs text-red-400">{error}</p></div>}
            {!loading && !error && communities.length === 0 && <div className="p-xl"><p className="font-body text-body-md text-on-surface-secondary">No communities available.</p></div>}
            {communities.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
                {communities.map((c, idx) => {
                  const isLastOdd = communities.length % 2 === 1 && idx === communities.length - 1;
                  const isRightCol = idx % 2 === 1;
                  const isLastRow = idx >= communities.length - (communities.length % 2 === 0 ? 2 : 1);
                  const logo = resourceLogo(c);
                  return (
                    <div key={c.id} className={`p-lg ${!isLastRow ? 'border-b border-dashed border-border/70' : ''} ${!isRightCol && !isLastOdd ? 'md:border-r border-dashed border-border/70' : ''}`}>
                      <article className="rounded-xl border border-border bg-surface p-lg h-full flex flex-col justify-between gap-md hover:border-text-muted transition-colors duration-[220ms]">
                        <div className="flex items-start justify-between gap-md">
                          <div className="flex items-center gap-md min-w-0">
                            <img src={logo} alt="" className="w-10 h-10 rounded-md object-cover border border-border bg-surface-elevated shrink-0" loading="lazy" />
                            <div className="min-w-0">
                              <h2 className="font-display text-headline-sm text-on-surface truncate">{c.name}</h2>
                              <p className="font-mono text-mono-xs text-on-surface-secondary truncate">{c.domain}</p>
                            </div>
                          </div>
                          <span className="font-mono text-mono-xs text-on-surface-secondary bg-background border border-border px-2.5 py-0.5 rounded-full shrink-0">{c.categoryLabel || c.category}</span>
                        </div>
                        <p className="font-body text-body-sm text-on-surface-secondary">{c.description}</p>
                        <div className="flex items-center justify-between pt-xs">
                          <span className="font-mono text-mono-xs text-on-surface-secondary">{c.pricing}</span>
                          <a href={c.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-xs font-label text-label-md text-on-surface-secondary hover:text-primary transition-colors">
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
