import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';
import ShowcaseShell from '../components/layout/ShowcaseShell';

export default function DailyDiscoveryPage() {
  const { resources, loading } = useData();
  const picks = (resources.filter((r) => !r.featured).length ? resources.filter((r) => !r.featured) : resources).slice(0, 6);
  return (
    <main>
      <SEO title="Daily Discovery" description="Discover useful websites and tools on WebAtlas." path="/daily-discovery" />
      <ShowcaseShell>
        <div className="space-y-gutter-xl">
          <div className="max-w-xl">
            <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Daily discovery</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Discover something new</h1>
            <p className="text-body-md text-on-surface-secondary mt-2">A small selection of useful websites worth exploring.</p>
          </div>
          {loading ? (
            <div className="p-gutter-xl rounded-xl bg-surface-card/65 border border-border/70 text-body-sm text-on-surface-secondary">Loading resources...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
              {picks.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
            </div>
          )}
        </div>
      </ShowcaseShell>
    </main>
  );
}
