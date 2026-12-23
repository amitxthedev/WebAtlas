import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Bookmark, ExternalLink } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useSaved } from '../context/SavedContext';
import NotFoundPage from './NotFoundPage';
import SEO, { SITE_URL } from '../components/SEO';
import { resourceLogo, resourcePreview } from '../utils/image';

function formatDate(value) {
  if (!value) return '';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function ResourceDetailPage() {
  const { id: resourceId } = useParams();
  const { resources, loading } = useData();
  const resource = resources.find((r) => r.id === resourceId);
  const { isSaved, toggleSaved } = useSaved();

  const related = useMemo(() => {
    if (!resource) return [];
    const sameCategory = resources.filter((r) => r.id !== resource.id && r.category === resource.category);
    return (sameCategory.length ? sameCategory : resources.filter((r) => r.id !== resource.id)).slice(0, 4);
  }, [resource, resources]);

  if (loading) {
    return <main><div className="py-2xl"><p className="font-mono text-mono-sm text-on-surface-secondary">Loading resource...</p></div></main>;
  }
  if (!resource) {
    return <NotFoundPage title="Resource not found" message="The resource you are looking for isn't in this index yet." backTo="/lists" backLabel="Browse all lists" />;
  }

  const saved = isSaved(resource.id);
  const previewSrc = resourcePreview(resource);
  const logo = resourceLogo(resource);
  const canonicalPath = `/resource/${resource.id}`;
  const meta = [resource.categoryLabel || resource.type, resource.pricing].filter(Boolean);

  return (
    <main>
      <SEO title={`${resource.name} - ${resource.categoryLabel || 'Free Tool / Resource'}`} description={resource.description || `Discover ${resource.name} on WebAtlas. Learn what it does, who it is for, and explore similar useful websites.`} path={canonicalPath} type="article"
        jsonLd={[
          { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
            { '@type': 'ListItem', position: 2, name: resource.categoryLabel || 'Resources', item: SITE_URL + (resource.category ? '/categories/' + resource.category : '/lists') },
            { '@type': 'ListItem', position: 3, name: resource.name, item: SITE_URL + canonicalPath },
          ]},
          { '@context': 'https://schema.org', '@type': 'WebPage', name: `${resource.name} - WebAtlas`, url: SITE_URL + canonicalPath, description: resource.description || resource.longDescription || '', about: { '@type': 'Thing', name: resource.name } }
        ]} />

      <div className="space-y-gutter-xl">
        <Link to="/lists" className="inline-flex items-center gap-xs text-on-surface-secondary hover:text-on-surface font-label text-label-sm transition-colors">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Back to directory</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-8 space-y-gutter-lg">
            <div className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl overflow-hidden">
              <div className="aspect-[16/9] bg-surface-elevated border-b border-border/60 overflow-hidden">
                <img src={previewSrc} alt={`${resource.name} preview`} className="w-full h-full object-cover" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = logo; e.currentTarget.className = 'w-full h-full object-contain p-12 bg-surface-elevated'; }} />
              </div>
              <div className="p-gutter-xl space-y-gutter-lg">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-lg">
                  <div className="flex items-start gap-gutter-md min-w-0">
                    <div className="w-14 h-14 rounded-xl bg-surface-elevated border border-border/70 flex items-center justify-center overflow-hidden shrink-0">
                      {logo ? <img src={logo} alt="" className="w-8 h-8 object-contain" loading="lazy" onError={(e)=>{e.currentTarget.style.display='none';}} /> : <span className="font-headline text-headline-sm text-electric-blue">{resource.name.charAt(0)}</span>}
                    </div>
                    <div className="min-w-0">
                      <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">{resource.name}</h1>
                      <p className="text-body-sm text-on-surface-secondary mt-1">{resource.domain || resource.url}</p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2 text-body-sm text-on-surface-secondary">
                        {meta.map((m, i) => <span key={i} className="font-mono text-mono-sm text-on-surface-secondary">{i > 0 ? `· ${m}` : m}</span>)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-gutter-sm shrink-0">
                    <button type="button" aria-label={saved ? `Remove ${resource.name} from saved` : `Save ${resource.name}`} aria-pressed={saved} onClick={() => toggleSaved(resource.id)} className={`w-10 h-10 rounded-lg border inline-flex items-center justify-center transition-colors ${saved ? 'bg-electric-blue/10 border-electric-blue/50 text-electric-blue' : 'bg-surface-elevated/50 border-border/70 text-on-surface-secondary hover:text-on-surface'}`}>
                      <Bookmark className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 h-10 px-gutter-lg rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md hover:bg-on-surface/90 transition-colors">
                      <span>Visit website</span>
                      <ExternalLink className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-body-md text-on-surface-secondary leading-relaxed">{resource.longDescription || resource.description || 'No description available yet.'}</p>
                </div>

                {(resource.tags || []).length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {resource.tags.map((tag) => <span key={tag} className="font-mono text-mono-sm text-on-surface-secondary px-2.5 py-1 rounded-md bg-surface-elevated/60 border border-border/60">{tag}</span>)}
                  </div>
                )}

                <div className="pt-gutter-md border-t border-border/60 flex flex-wrap gap-x-gutter-xl gap-y-2 text-body-sm text-on-surface-secondary">
                  {resource.date ? <span>Added {formatDate(resource.date)}</span> : null}
                  {resource.type ? <span>Type: {resource.type}</span> : null}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-gutter-lg">
            <section className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl p-gutter-lg">
              <h2 className="font-headline text-headline-sm text-on-surface mb-gutter-md">About this product</h2>
              <dl className="space-y-3 text-body-sm">
                <div className="flex justify-between gap-4"><dt className="text-on-surface-secondary">Category</dt><dd className="text-on-surface text-right">{resource.categoryLabel || '—'}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-on-surface-secondary">Pricing</dt><dd className="text-on-surface text-right">{resource.pricing || '—'}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-on-surface-secondary">Website</dt><dd className="text-on-surface text-right truncate max-w-[180px]">{resource.domain || '—'}</dd></div>
              </dl>
            </section>

            <section className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl p-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
                <h2 className="font-headline text-headline-sm text-on-surface">More like this</h2>
                <Link to="/lists" className="font-label text-label-sm text-on-surface-secondary hover:text-on-surface transition-colors">Browse all</Link>
              </div>
              <div className="space-y-3">
                {related.map((item) => (
                  <Link key={item.id} to={`/resource/${item.id}`} className="flex items-center gap-3 group">
                    <img src={resourceLogo(item)} alt="" className="w-9 h-9 rounded-md object-contain bg-surface-elevated border border-border/60 p-1.5 shrink-0" loading="lazy" />
                    <div className="min-w-0 flex-1">
                      <p className="font-label text-label-md text-on-surface truncate group-hover:text-neon-cyan transition-colors">{item.name}</p>
                      <p className="text-body-sm text-on-surface-secondary truncate">{item.categoryLabel || item.domain}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-on-surface-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                ))}
                {!related.length && <p className="text-body-sm text-on-surface-secondary">No related resources yet.</p>}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
