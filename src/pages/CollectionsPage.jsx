import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Spinner from '../components/common/Spinner';
import SmartImage from '../components/common/SmartImage';
import SEO from '../components/SEO';

export default function CollectionsPage() {
  const { collections, loading, error } = useData();
  return (
    <main className="bg-surface">
      <SEO title="Curated Collections" description="Explore curated collections of the best free tools and websites on WebAtlas." path="/collections" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="max-w-xl space-y-xs mb-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Collections</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Curated collections</h1>
            <p className="font-body text-body-md text-text-secondary">Small themed lists for when you know the mood, not the name.</p>
          </div>
          <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
            {loading && <div className="p-xl flex items-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-text-secondary">Loading collections...</p></div>}
            {!loading && error && <div className="p-xl"><p className="font-mono text-mono-xs text-badge-new">{error}</p></div>}
            {!loading && collections.length === 0 && !error && <div className="p-xl"><p className="font-body text-body-md text-text-secondary">No collections available.</p></div>}
            {!loading && collections.length > 0 && <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
              {collections.map((col, idx) => {
                const isLastOdd = collections.length % 2 === 1 && idx === collections.length - 1;
                const isRightCol = idx % 2 === 1;
                const isLastRow = idx >= collections.length - (collections.length % 2 === 0 ? 2 : 1);
                return (
                  <div key={col.id} className={`p-lg ${!isLastRow ? 'border-b border-dashed border-border/80' : ''} ${!isRightCol && !isLastOdd ? 'md:border-r border-dashed border-border/80' : ''}`}>
                    <article className="group rounded-xl border border-border bg-surface p-md hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md h-full">
                      <div className="aspect-[16/10] rounded-lg bg-surface-elevated border border-border overflow-hidden">
                        {col.image ? (
                          <SmartImage src={col.image} alt={col.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" wrapperClassName="w-full h-full" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center"><Spinner /></div>
                        )}
                      </div>
                      <div className="space-y-xs">
                        <div className="flex items-center justify-between gap-sm">
                          <h2 className="font-display text-headline-sm text-on-surface group-hover:text-primary transition-colors">{col.title}</h2>
                          <span className="font-mono text-mono-xs text-text-secondary shrink-0">{col.count} resources</span>
                        </div>
                        <p className="font-body text-body-sm text-text-secondary">{col.description}</p>
                      </div>
                      <div className="flex items-center justify-between pt-xs mt-auto">
                        <Link to={`/collections/${col.id}`} className="group/btn inline-flex items-center gap-sm bg-surface-elevated text-on-surface border border-border hover:border-text-muted pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md transition-all duration-[150ms]">
                          <span>Open Collection</span>
                          <span className="w-6 h-6 rounded-full bg-background border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover/btn:translate-x-0.5">
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                          </span>
                        </Link>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>}
          </div>
        </div>
      </div>
    </main>
  );
}
