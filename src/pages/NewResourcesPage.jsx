import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';
import ShowcaseShell from '../components/layout/ShowcaseShell';

export default function NewResourcesPage() {
  const { resources, loading } = useData();
  const list = [...resources].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return (
    <main>
      <SEO title="New Resources" description="See newly added websites and tools on WebAtlas." path="/new" />
      <ShowcaseShell>
        <div className="space-y-gutter-xl">
          <div className="max-w-xl">
            <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">New resources</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Recently added</h1>
            <p className="text-body-md text-on-surface-secondary mt-2">The latest websites and tools added to WebAtlas.</p>
          </div>
          {loading ? (
            <div className="p-gutter-xl rounded-xl bg-surface-card/65 border border-border/70 text-body-sm text-on-surface-secondary">Loading resources...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
              {list.map((resource) => <ResourceCard key={resource.id} resource={resource} showDate />)}
            </div>
          )}
        </div>
      </ShowcaseShell>
    </main>
  );
}
