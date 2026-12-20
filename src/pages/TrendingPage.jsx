import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';

export default function TrendingPage() {
  const { resources } = useData();
  const list = resources.filter((r) => r.featured).slice(0, 8);
  return (
    <main className="bg-surface">
      <SEO title="Trending Resources" description="Browse trending and popular resources on WebAtlas." path="/trending" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="max-w-xl space-y-xs mb-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Trending</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Trending resources</h1>
            <p className="font-body text-body-md text-text-secondary">Useful websites and tools that keep showing up in conversations, bookmarks, and browser tabs.</p>
          </div>
          <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch">
              {list.map((resource, idx) => {
                const isLastRow = idx >= list.length - (list.length % 3 || 3);
                const isRightEdge = (idx + 1) % 3 === 0;
                return (
                  <div key={resource.id} className={`p-lg ${!isLastRow ? 'border-b border-dashed border-border/80' : ''} ${!isRightEdge ? 'lg:border-r border-dashed border-border/80' : ''} ${idx % 2 === 0 && idx !== list.length - 1 ? 'md:border-r lg:border-r-0' : ''} ${(idx % 2 === 0 && !isRightEdge) ? 'lg:border-r' : ''}`}>
                    <ResourceCard resource={resource} showDate />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
