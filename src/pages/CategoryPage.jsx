import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import NotFoundPage from './NotFoundPage';

export default function CategoryPage() {
  const { id: categoryId } = useParams();
  const { resources, categories, categoryData, loading } = useData();
  const category = (categories || []).find((c) => c.id === categoryId) || categoryData?.[categoryId] || (categoryData && Object.values(categoryData).find((c)=>c.id===categoryId));
  const list = useMemo(() => resources.filter((r) => r.category === categoryId || r.category_id === categoryId || (category?.name && r.category === category.name)), [resources, categoryId, category]);

  if (loading) {
    return <main className="bg-surface"><div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl"><p className="font-mono text-mono-xs text-text-secondary">Loading category...</p></div></main>;
  }

  if (!category || category.id === 'all') {
    return <NotFoundPage title="Category not found" message="This category doesn’t exist. Browse the full directory instead." backTo="/lists" backLabel="Browse all lists" />;
  }

  return (
    <main className="bg-surface">
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/lists" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>All Lists</span>
            </Link>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
            <div className="space-y-xs max-w-xl">
              <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Category</p>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">{category.name}</h1>
              <p className="font-body text-body-md text-text-secondary">Curated {category.name.toLowerCase()} resources from the WebAtlas directory.</p>
            </div>
            <span className="font-mono text-mono-xs text-text-secondary">{list.length} {list.length === 1 ? 'resource' : 'resources'}</span>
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
              <p className="font-display text-headline-md text-on-background mb-sm">No resources yet</p>
              <p className="font-body text-body-md text-text-secondary mb-lg">This category is being curated. Check back soon.</p>
              <Link to="/lists" className="inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover px-lg py-2 rounded-full font-label text-label-md transition-colors duration-[150ms]">Browse all lists</Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
