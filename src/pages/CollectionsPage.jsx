import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Spinner from '../components/common/Spinner';
import SmartImage from '../components/common/SmartImage';
import SEO from '../components/SEO';
import ShowcaseShell from '../components/layout/ShowcaseShell';

export default function CollectionsPage() {
  const { collections, loading, error } = useData();
  return (
    <main>
      <SEO title="Collections" description="Explore curated collections of useful tools and websites on WebAtlas." path="/collections" />
      <ShowcaseShell>
        <div className="space-y-gutter-xl">
          <div className="max-w-xl">
            <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Collections</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Curated collections</h1>
            <p className="text-body-md text-on-surface-secondary mt-2">Themed lists of useful websites and tools.</p>
          </div>
          {loading && <div className="p-gutter-xl flex items-center gap-sm rounded-xl bg-surface-card/65 border border-border/70"><Spinner /><p className="text-body-sm text-on-surface-secondary">Loading collections...</p></div>}
          {!loading && error && <div className="p-gutter-xl rounded-xl bg-surface-card/65 border border-border/70"><p className="text-body-sm text-badge-new">{error}</p></div>}
          {!loading && !error && collections.length === 0 && <div className="p-gutter-xl rounded-xl bg-surface-card/65 border border-border/70"><p className="text-body-md text-on-surface-secondary">No collections available.</p></div>}
          {!loading && collections.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {collections.map((col) => (
                <article key={col.id} className="group rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl overflow-hidden hover:border-border-strong transition-colors duration-200 flex flex-col h-full">
                  <Link to={`/collections/${col.id}`} className="block aspect-[16/10] bg-surface-elevated border-b border-border/60 overflow-hidden">
                    {col.image ? (
                      <SmartImage src={col.image} alt={col.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" wrapperClassName="w-full h-full" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Spinner /></div>
                    )}
                  </Link>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                    <div className="flex items-center justify-between gap-sm">
                      <h2 className="font-headline text-headline-sm text-on-surface group-hover:text-neon-cyan transition-colors">{col.title}</h2>
                      <span className="font-mono text-mono-sm text-on-surface-secondary shrink-0">{col.count} resources</span>
                    </div>
                    <p className="text-body-sm text-on-surface-secondary line-clamp-2">{col.description}</p>
                    <div className="pt-xs mt-auto">
                      <Link to={`/collections/${col.id}`} className="inline-flex items-center gap-sm text-on-surface-secondary hover:text-on-surface font-label text-label-md transition-colors">
                        <span>Open collection</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </ShowcaseShell>
    </main>
  );
}
