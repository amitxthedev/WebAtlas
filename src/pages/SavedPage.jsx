import { Link } from 'react-router-dom';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';

export default function SavedPage() {
  const { resources } = useData();
  const { savedIds, clearSaved } = useSaved();
  const list = resources.filter((r) => savedIds.includes(r.id));

  return (
    <main className="bg-surface">
      <SEO title="Saved Resources" description="Your saved WebAtlas resources." path="/saved" noindex={true} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
            <div className="max-w-xl space-y-xs">
              <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Saved</p>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Saved resources</h1>
              <p className="font-body text-body-md text-text-secondary">Your personal shortlist of websites worth coming back to.</p>
            </div>
            {list.length > 0 && (
              <button type="button" onClick={clearSaved} className="font-label text-label-md text-text-secondary hover:text-primary transition-colors underline underline-offset-4 decoration-border self-start sm:self-auto">
                Clear saved
              </button>
            )}
          </div>

          {list.length > 0 ? (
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
          ) : (
            <div className="border border-dashed border-border/80 rounded-2xl p-2xl text-center bg-surface/30">
              <div className="w-12 h-12 rounded-full border border-border bg-surface flex items-center justify-center mx-auto mb-md text-text-secondary">
                <Bookmark className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="font-display text-headline-md text-on-background mb-sm">No saved resources yet</p>
              <p className="font-body text-body-md text-text-secondary mb-lg max-w-md mx-auto">Save websites you want to revisit. They're saved in this browser on this device.</p>
              <Link to="/lists" className="inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover px-lg py-2 rounded-full font-label text-label-md transition-colors duration-[150ms]">
                Browse the directory
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

