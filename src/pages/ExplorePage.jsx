import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';

export default function ExplorePage() {
  const { resources, categories } = useData();
  const trending = resources.filter((r) => r.featured).slice(0, 3);
  const recent = [...resources].sort((a,b)=> (b.date||'').localeCompare(a.date||'')).slice(0, 2);

  return (
    <main className="bg-surface">
      <SEO
        title="Explore Free Resources"
        description="Browse curated websites, free tools, AI resources, and digital communities by category."
        path="/explore"
      />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <div className="max-w-xl mb-2xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider mb-sm">Explore</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight mb-md">Explore the internet, by category</h1>
            <p className="font-body text-body-lg text-text-secondary">Browse the directory by what you’re looking for—design tools, developer utilities, communities, learning, and quiet corners worth a tab.</p>
          </div>

          <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden mb-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
              {categories.filter((c) => c.id !== 'all').map((cat, idx) => (
                <Link
                  key={cat.id}
                  to={`/categories/${cat.id}`}
                  className={`p-lg group hover:bg-surface/40 transition-colors duration-[150ms] ${idx < 5 ? 'border-b border-dashed border-border/80' : ''} ${(idx % 3 !== 2) ? 'lg:border-r border-dashed border-border/80' : ''} ${(idx % 2 === 0) ? 'sm:border-r lg:border-r-0' : ''} ${(idx % 3 !== 2) ? 'lg:border-r' : ''}`}
                >
                  <div className="flex items-start justify-between gap-md">
                    <div>
                      <h2 className="font-display text-headline-sm text-on-surface group-hover:text-primary transition-colors mb-xs">{cat.name}</h2>
                      <p className="font-mono text-mono-xs text-text-secondary">{cat.count} resources</p>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-border bg-surface-elevated text-text-secondary group-hover:text-primary flex items-center justify-center shrink-0 transition-all duration-[150ms] group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <section className="mb-2xl">
            <div className="flex items-end justify-between gap-md mb-xl">
              <div>
                <p className="font-mono text-mono-xs text-primary uppercase tracking-wider mb-xs">Trending</p>
                <h2 className="font-display text-headline-lg text-on-background tracking-tight">Popular right now</h2>
              </div>
              <Link to="/trending" className="font-label text-label-md text-text-secondary hover:text-primary transition-colors">View all</Link>
            </div>
            <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
                {trending.map((r, idx) => (
                  <div key={r.id} className={`p-lg ${idx < trending.length - 1 ? 'border-b md:border-b-0 md:border-r border-dashed border-border/80' : ''}`}>
                    <ResourceCard resource={r} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-end justify-between gap-md mb-xl">
              <div>
                <p className="font-mono text-mono-xs text-primary uppercase tracking-wider mb-xs">Recently added</p>
                <h2 className="font-display text-headline-lg text-on-background tracking-tight">Fresh in the directory</h2>
              </div>
              <Link to="/new" className="font-label text-label-md text-text-secondary hover:text-primary transition-colors">View all</Link>
            </div>
            <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
                {recent.map((r, idx) => (
                  <div key={r.id} className={`p-lg ${idx === 0 ? 'md:border-r border-dashed border-border/80 border-b md:border-b-0' : ''}`}>
                    <ResourceCard resource={r} showDate />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
