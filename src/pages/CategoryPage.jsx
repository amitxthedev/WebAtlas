import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import NotFoundPage from './NotFoundPage';
import SEO, { SITE_URL } from '../components/SEO';

export default function CategoryPage() {
  const { id: categoryId } = useParams();
  const { resources, categories, categoryData, loading } = useData();
  const category = (categories || []).find((c) => c.id === categoryId) || categoryData?.[categoryId] || (categoryData && Object.values(categoryData).find((c)=>c.id===categoryId));
  const list = useMemo(() => resources.filter((r) => r.category === categoryId || r.category_id === categoryId || (category?.name && r.category === category.name)), [resources, categoryId, category]);

  if (loading) {
    return <main><div className="py-2xl"><p className="font-mono text-mono-sm text-on-surface-secondary">Loading category...</p></div></main>;
  }

  if (!category || category.id === 'all') {
    return <NotFoundPage title="Category not found" message="This category doesn't exist. Browse the full directory instead." backTo="/lists" backLabel="Browse all lists" />;
  }

  const faqs = [
    { q: `What are the best free ${category.name.toLowerCase()} resources?`, a: `WebAtlas curates free and freemium ${category.name.toLowerCase()} websites and tools, including ${list.slice(0,3).map(r=>r.name).join(', ') || 'hand-picked resources'} and more.` },
    { q: `Are ${category.name.toLowerCase()} tools on WebAtlas really free?`, a: `Listings include free and freemium options. Each resource page shows pricing details and known limitations before you visit.` },
    { q: `How often is this ${category.name.toLowerCase()} list updated?`, a: 'WebAtlas updates its directory as new useful resources are verified and added.' },
  ];
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: SITE_URL + '/categories' },
      { '@type': 'ListItem', position: 3, name: category.name, item: SITE_URL + '/categories/' + category.id },
    ]},
    { '@context': 'https://schema.org', '@type': 'ItemList', name: `${category.name} Resources`, itemListElement: list.slice(0,20).map((r,i)=>({ '@type':'ListItem', position:i+1, url: SITE_URL + '/resource/' + r.id, name:r.name })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f=>({ '@type':'Question', name:f.q, acceptedAnswer:{ '@type':'Answer', text:f.a } })) },
  ];

  return (
    <main>
      <SEO
        title={`${category.name} Tools & Free Resources`}
        description={category.description || `Browse curated ${category.name.toLowerCase()} resources, websites, and free tools on WebAtlas.`}
        path={`/categories/${category.id}`}
        jsonLd={jsonLd}
      />
      <div>
        <div className="">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/lists" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-on-surface-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>All Lists</span>
            </Link>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
            <div className="space-y-xs max-w-xl">
              <p className="font-mono text-mono-sm text-on-surface-secondary">Category</p>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">{category.name}</h1>
              <p className="font-body text-body-md text-on-surface-secondary">{category.description || `Browse ${category.name.toLowerCase()} resources from the WebAtlas directory.`}</p>
            </div>
            <span className="font-mono text-mono-xs text-on-surface-secondary">{list.length} {list.length === 1 ? 'resource' : 'resources'}</span>
          </div>

          {list.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {list.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} showDate />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl p-gutter-xl text-center">
              <p className="font-headline text-headline-sm text-on-surface mb-sm">No resources yet</p>
              <p className="font-body text-body-md text-on-surface-secondary mb-lg">No resources in this category yet. You can browse all lists or submit a useful site.</p>
              <Link to="/lists" className="inline-flex items-center gap-sm h-10 px-gutter-lg rounded-full bg-ink-primary text-on-ink-primary hover:bg-on-surface/90 font-label text-label-md transition-colors">Browse all lists</Link>
            </div>
          )}

          <section className="mt-2xl pt-xl border-t border-border/60">
            <h2 className="font-headline text-headline-sm text-on-surface tracking-tight mb-md">Explore more categories</h2>
            <div className="flex flex-wrap gap-2">
              {(categories || []).filter((c) => c.id !== 'all' && c.id !== category.id).slice(0, 12).map((c) => (
                <Link key={c.id} to={`/categories/${c.id}`} className="inline-flex items-center h-9 px-4 rounded-full border border-border/70 bg-surface-elevated/40 text-body-sm text-on-surface-secondary hover:text-on-surface hover:border-border-strong transition-colors">
                  {c.name}
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-2xl pt-xl border-t border-border/60">
            <h2 className="font-headline text-headline-sm text-on-surface tracking-tight mb-lg">Common questions</h2>
            <div className="space-y-sm">
              {faqs.map((f) => (
                <details key={f.q} className="border border-border/70 rounded-xl bg-surface-card/55 p-md">
                  <summary className="font-body text-body-md text-on-surface cursor-pointer">{f.q}</summary>
                  <p className="mt-sm font-body text-body-sm text-on-surface-secondary">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}



