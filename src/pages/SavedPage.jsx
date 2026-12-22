import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useSaved } from '../context/SavedContext';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';
import ShowcaseShell from '../components/layout/ShowcaseShell';

export default function SavedPage() {
  const { resources } = useData();
  const { savedIds, clearSaved } = useSaved();
  const list = resources.filter((r) => savedIds.includes(r.id));

  return (
    <main>
      <SEO title="Saved" description="Your saved WebAtlas resources." path="/saved" noindex={true} />
      <ShowcaseShell>
        <div className="space-y-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
            <div className="max-w-xl">
              <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Saved</p>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Saved resources</h1>
              <p className="text-body-md text-on-surface-secondary mt-2">Websites you bookmarked to revisit.</p>
            </div>
            {list.length > 0 && (
              <button type="button" onClick={clearSaved} className="font-label text-label-md text-on-surface-secondary hover:text-on-surface transition-colors underline underline-offset-4 decoration-border self-start sm:self-auto">
                Clear saved
              </button>
            )}
          </div>

          {list.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
              {list.map((resource) => <ResourceCard key={resource.id} resource={resource} showDate />)}
            </div>
          ) : (
            <div className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl p-2xl text-center">
              <div className="w-12 h-12 rounded-full border border-border bg-surface-elevated/60 flex items-center justify-center mx-auto mb-md text-on-surface-secondary">
                <Bookmark className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="font-headline text-headline-md text-on-surface mb-sm">No saved resources yet</p>
              <p className="text-body-md text-on-surface-secondary mb-lg max-w-md mx-auto">Save websites you want to revisit. They stay saved in this browser.</p>
              <Link to="/" className="inline-flex items-center gap-sm bg-ink-primary text-on-ink-primary hover:bg-on-surface/90 px-lg py-2.5 rounded-full font-label text-label-md transition-colors">
                Browse resources
              </Link>
            </div>
          )}
        </div>
      </ShowcaseShell>
    </main>
  );
}
