import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';
import ShowcaseShell from '../components/layout/ShowcaseShell';

export default function TrendingPage() {
  const { resources, loading } = useData();
  const list = resources.filter((r) => r.featured).length ? resources.filter((r) => r.featured) : resources.slice(0, 12);
  return (
    <main>
      <SEO title="Trending" description="Browse trending and popular resources on WebAtlas." path="/trending" />
      <ShowcaseShell>
        <div className="space-y-gutter-xl">
          <div className="max-w-xl">
            <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Trending</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Trending resources</h1>
            <p className="text-body-md text-on-surface-secondary mt-2">Popular websites and tools from the directory.</p>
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
