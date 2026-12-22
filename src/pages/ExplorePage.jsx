import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import SEO from '../components/SEO';
import ShowcaseShell from '../components/layout/ShowcaseShell';

export default function ExplorePage() {
  const { resources, categories } = useData();
  const trending = (resources.filter((r) => r.featured).length ? resources.filter((r) => r.featured) : resources).slice(0, 6);
  const recent = [...resources].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 4);

  return (
    <main>
      <SEO title="Explore" description="Browse curated websites, free tools, AI resources, and digital communities by category." path="/explore" />
      <ShowcaseShell>
        <div className="space-y-2xl">
          <div className="max-w-xl">
            <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Explore</p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight mb-2">Browse by category</h1>
            <p className="text-body-md text-on-surface-secondary">Find tools, communities, learning resources, and useful websites by category.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
            {categories.filter((c) => c.id !== 'all').map((cat) => (
              <Link key={cat.id} to={`/categories/${cat.id}`} className="p-gutter-lg rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 hover:border-border-strong hover:bg-surface-elevated/60 transition-all duration-200 group">
                <div className="flex items-start justify-between gap-md">
                  <div>
                    <h2 className="font-headline text-headline-sm text-on-surface group-hover:text-neon-cyan transition-colors mb-1">{cat.name}</h2>
                    <p className="font-mono text-mono-sm text-on-surface-secondary">{cat.count} resources</p>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-border/70 bg-surface-elevated/50 text-on-surface-secondary group-hover:text-on-surface flex items-center justify-center shrink-0 transition-all duration-150 group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <section>
            <div className="flex items-end justify-between gap-md mb-gutter-lg">
              <div>
                <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Trending</p>
                <h2 className="font-headline text-headline-md text-on-surface tracking-tight">Popular right now</h2>
              </div>
              <Link to="/trending" className="font-label text-label-md text-on-surface-secondary hover:text-on-surface transition-colors">View all</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
              {trending.map((r) => <ResourceCard key={r.id} resource={r} />)}
            </div>
          </section>

          <section>
            <div className="flex items-end justify-between gap-md mb-gutter-lg">
              <div>
                <p className="font-mono text-mono-sm text-electric-blue uppercase mb-1">Recently added</p>
                <h2 className="font-headline text-headline-md text-on-surface tracking-tight">Fresh in the directory</h2>
              </div>
              <Link to="/new" className="font-label text-label-md text-on-surface-secondary hover:text-on-surface transition-colors">View all</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {recent.map((r) => <ResourceCard key={r.id} resource={r} showDate />)}
            </div>
          </section>
        </div>
      </ShowcaseShell>
    </main>
  );
}
