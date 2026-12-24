import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';

export default function DailyDiscoveryPage() {
  const { resources } = useData();
  const picks = resources.filter((r) => !r.featured).slice(0, 3);
  const more = resources.filter((r) => !picks.find((p) => p.id === r.id)).slice(0, 3);
  return (
    <main className="bg-surface">
      <SEO title="Daily Discovery" description="Discover a fresh useful website or tool every day on WebAtlas." path="/daily-discovery" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="max-w-xl space-y-xs mb-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Daily discovery</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">A few corners worth wandering into</h1>
            <p className="font-body text-body-md text-text-secondary">Small, delightful websites that remind you the internet can still feel personal, weird, and wonderful.</p>
          </div>
          <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden mb-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
              {picks.map((resource, idx) => (
                <div key={resource.id} className={`p-lg ${idx < picks.length - 1 ? 'border-b md:border-b-0 md:border-r border-dashed border-border/80' : ''}`}>
                  <ResourceCard resource={resource} />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-xs mb-lg">
            <h2 className="font-display text-headline-lg text-on-background tracking-tight">More to explore</h2>
            <p className="font-body text-body-md text-text-secondary">A few more good places to start.</p>
          </div>
          <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
              {more.map((resource, idx) => (
                <div key={resource.id} className={`p-lg ${idx < more.length - 1 ? 'border-b md:border-b-0 md:border-r border-dashed border-border/80' : ''}`}>
                  <ResourceCard resource={resource} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
