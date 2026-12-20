import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';

export default function NewResourcesPage() {
  const { resources } = useData();
  const list = [...resources].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <main className="bg-surface">
      <SEO title="New Resources" description="See newly added websites and tools on WebAtlas." path="/new" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="max-w-xl space-y-xs mb-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">New resources</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Recently added</h1>
            <p className="font-body text-body-md text-text-secondary">Fresh finds for curious minds—newly added resources, checked and worth your time.</p>
          </div>
          <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
              {list.map((resource, idx) => {
                const isLastOdd = list.length % 2 === 1 && idx === list.length - 1;
                const isRightCol = idx % 2 === 1;
                const isLastRow = idx >= list.length - (list.length % 2 === 0 ? 2 : 1);
                return (
                  <div key={resource.id} className={`p-lg ${!isLastRow ? 'border-b border-dashed border-border/80' : ''} ${!isRightCol && !isLastOdd ? 'md:border-r border-dashed border-border/80' : ''}`}>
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
