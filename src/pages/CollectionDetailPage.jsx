import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Layers } from 'lucide-react';
import { api } from '../utils/api.js';
import { normalizeResource } from '../context/DataContext.jsx';
import ResourceCard from '../components/resources/ResourceCard';
import Spinner from '../components/common/Spinner';
import SmartImage from '../components/common/SmartImage';
import NotFoundPage from './NotFoundPage';
import SEO from '../components/SEO';

export default function CollectionDetailPage() {
  const { id } = useParams();
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await api(`/api/collections/${encodeURIComponent(id)}`);
        const item = data.item || data.collection || null;
        if (!ignore) {
          if (!item) {
            setCollection(null);
          } else {
            setCollection({
              ...item,
              resources: Array.isArray(item.resources) ? item.resources.map(normalizeResource) : [],
            });
          }
        }
      } catch (e) {
        if (!ignore) {
          if (String(e.message || '').includes('404') || String(e.message || '').toLowerCase().includes('not found')) {
            setCollection(null);
          } else {
            setError(e.message || 'Could not load collection.');
          }
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [id]);

  const resources = useMemo(() => collection?.resources || [], [collection]);

  if (loading) {
    return (
      <main className="bg-surface">
        <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
          <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl min-h-[50vh] flex items-center justify-center gap-sm">
            <Spinner />
            <p className="font-mono text-mono-xs text-text-secondary">Loading collection...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="bg-surface">
        <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
          <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
            <Link to="/collections" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms] mb-lg">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Collections</span>
            </Link>
            <div className="border border-dashed border-border/80 rounded-2xl p-xl bg-surface/30">
              <p className="font-mono text-mono-xs text-badge-new">{error}</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!collection) {
    return <NotFoundPage title="Collection not found" message="This collection doesn't exist or may have been removed." backTo="/collections" backLabel="Browse collections" />;
  }

  const faqs = [
    { q: `What is the ${collection.title} collection?`, a: collection.description || `A curated collection of useful resources on WebAtlas.` },
    { q: `Are resources in this collection free?`, a: 'Most resources listed on WebAtlas are free or freemium. Check each resource page for pricing details and limitations.' },
  ];
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://webatlas.top/' },
      { '@type': 'ListItem', position: 2, name: 'Collections', item: 'https://webatlas.top/collections' },
      { '@type': 'ListItem', position: 3, name: collection.title, item: `https://webatlas.top/collections/${id}` },
    ]},
    { '@context': 'https://schema.org', '@type': 'ItemList', name: collection.title, itemListElement: resources.slice(0, 30).map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://webatlas.top/resource/${r.id}`, name: r.name })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <main className="bg-surface">
      <SEO
        title={collection.title}
        description={collection.description || 'A curated collection of useful resources on WebAtlas.'}
        path={`/collections/${id}`}
        image={collection.image || undefined}
        jsonLd={jsonLd}
      />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/collections" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Collections</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start mb-xl">
            <div className="lg:col-span-7 space-y-md">
              <div className="space-y-xs">
                <p className="font-mono text-mono-xs text-primary uppercase tracking-wider inline-flex items-center gap-xs">
                  <Layers className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Collection</span>
                </p>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight text-balance">{collection.title}</h1>
                <p className="font-body text-body-md text-text-secondary max-w-2xl text-pretty">{collection.description || 'A curated set of resources from the WebAtlas directory.'}</p>
              </div>
              <div className="flex items-center gap-md flex-wrap">
                <span className="font-mono text-mono-xs text-text-secondary bg-surface border border-border px-3 py-1 rounded-full">{resources.length} {resources.length === 1 ? 'resource' : 'resources'}</span>
                {collection.featured ? <span className="font-mono text-mono-xs uppercase tracking-wider bg-badge-new text-on-badge-new px-2 py-0.5 rounded-sm">Featured</span> : null}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-2xl bg-surface-elevated border border-border overflow-hidden">
                {collection.image ? (
                  <SmartImage src={collection.image} alt={collection.title} className="w-full h-full object-cover" wrapperClassName="w-full h-full" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-surface">
                    <span className="font-display text-display-sm text-text-muted">WebAtlas</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-md mb-md">
            <div>
              <h2 className="font-display text-headline-md text-on-background tracking-tight">Resources in this collection</h2>
              <p className="font-body text-body-sm text-text-secondary mt-1">Resources included in this collection.</p>
            </div>
          </div>

          {resources.length > 0 ? (
            <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
                {resources.map((resource, idx) => {
                  const isLastOdd = resources.length % 2 === 1 && idx === resources.length - 1;
                  const isRightCol = idx % 2 === 1;
                  const isLastRow = idx >= resources.length - (resources.length % 2 === 0 ? 2 : 1);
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
              <p className="font-body text-body-md text-text-secondary mb-lg">This collection doesn't have resources yet. Explore the full directory in the meantime.</p>
              <Link to="/lists" className="inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover px-lg py-2 rounded-full font-label text-label-md transition-colors duration-[150ms]">
                <span>Browse all lists</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

