import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useSaved } from '../context/SavedContext';
import NotFoundPage from './NotFoundPage';
import SEO from '../components/SEO';
import { resourceLogo, resourcePreview } from '../utils/image';

const sideSections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problems-solutions', label: 'Problems & solutions' },
  { id: 'notes', label: 'Editorial notes' },
  { id: 'related', label: 'Related resources' },
];


function formatDate(value) {
  if (!value) return '';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function ResourceDetailPage() {
  const { id: resourceId } = useParams();
  const { resources, categories, loading } = useData();
  const resource = resources.find((r) => r.id === resourceId);
  const { isSaved, toggleSaved } = useSaved();
  const [active, setActive] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const observers = [];
    sideSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(s.id);
          });
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [resourceId]);

  const related = useMemo(() => {
    if (!resource) return [];
    const sameCategory = resources.filter((r) => r.id !== resource.id && r.category === resource.category);
    return (sameCategory.length ? sameCategory : resources.filter((r) => r.id !== resource.id)).slice(0, 3);
  }, [resource, resources]);

  if (loading) {
    return <main className="bg-surface"><div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl"><p className="font-mono text-mono-xs text-text-secondary">Loading resource...</p></div></main>;
  }

  if (!resource) {
    return <NotFoundPage title="Resource not found" message="The resource you are looking for isn't in this index yet." backTo="/lists" backLabel="Browse all lists" />;
  }

  const saved = isSaved(resource.id);
  const previewSrc = resourcePreview(resource);
  const typeLabel = resource.category === 'communities' ? 'Community' : (['developer','productivity','design'].includes(resource.category) ? 'Tool' : 'Website');
  const visitLabel = resource.category === 'communities' ? 'Visit Community' : 'Visit Website';
  const relatedLine = resource.category === 'communities' ? `More communities and resources in ${resource.categoryLabel}.` : `More tools in ${resource.categoryLabel} workflows.`;
  const canonicalPath = `/resource/${resource.id}`;
  const resourceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${resource.name} - WebAtlas`,
    url: `https://webatlas.top${canonicalPath}`,
    description: resource.description || resource.longDescription || '',
    about: {
      '@type': 'SoftwareApplication',
      name: resource.name,
      applicationCategory: resource.categoryLabel || 'WebApplication',
      operatingSystem: 'Web',
      url: resource.url,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  };

  return (
    <main className="bg-surface">
      <SEO
        title={`${resource.name} - ${resource.categoryLabel || 'Resource'}`}
        description={resource.description || `Discover ${resource.name} on WebAtlas.`}
        path={canonicalPath}
        type="article"
        jsonLd={resourceJsonLd}
      />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
          <div className="flex flex-col lg:flex-row lg:items-start">

            <div className="lg:hidden pt-md pb-xs flex items-center justify-between gap-sm">
              <button type="button" onClick={() => setSidebarOpen(true)} className="inline-flex items-center gap-sm h-10 px-md rounded-full border border-border bg-surface text-on-surface font-label text-label-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="14" y1="12" y2="12"/><line x1="4" x2="18" y1="18" y2="18"/></svg>
                Menu
              </button>
              <span className="font-mono text-mono-xs text-text-secondary truncate">{resource.name}</span>
            </div>

            <div className={`lg:hidden fixed inset-0 z-[60] ${sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!sidebarOpen}>
              <button type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className={`absolute inset-0 bg-black/55 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`} />
              <aside className={`absolute top-0 left-0 bottom-0 w-[min(86vw,340px)] overflow-y-auto bg-black border-r border-border p-md pt-lg space-y-xl transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between pb-sm border-b border-border/80">
                  <span className="font-label text-label-lg text-on-background">Menu</span>
                  <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar" className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border text-on-surface">✕</button>
                </div>
                <div className="space-y-sm">
                  <h2 className="font-label text-label-md text-on-background">Categories</h2>
                  <nav aria-label="Resource categories" className="flex flex-col border-l border-border/60">
                    {categories.map((cat) => {
                      const isActive = cat.id === resource.category;
                      const count = cat.id === 'all' ? resources.length : resources.filter((r) => r.category === cat.id).length;
                      return (
                        <Link key={cat.id} to={cat.id === 'all' ? '/lists' : `/categories/${cat.id}`} onClick={() => setSidebarOpen(false)} className={`group flex items-center justify-between -ml-px pl-md pr-xs py-1.5 border-l-2 font-body text-body-sm transition-colors duration-[150ms] ${isActive ? 'border-primary text-on-background' : 'border-transparent text-text-secondary hover:text-on-background hover:border-border'}`}>
                          <span>{cat.name}</span>
                          <span className={`font-mono text-mono-xs tabular-nums ${isActive ? 'text-primary' : 'text-text-muted group-hover:text-text-secondary'}`}>{count}</span>
                        </Link>
                      );
                    })}
                  </nav>
                </div>
                <div className="space-y-sm pt-lg border-t border-dashed border-border/80">
                  <h2 className="font-label text-label-md text-on-background">On this page</h2>
                  <nav aria-label="Page sections" className="flex flex-col gap-1">
                    {sideSections.map((sec) => {
                      const on = active === sec.id;
                      return (
                        <a key={sec.id} href={`#${sec.id}`} onClick={() => setSidebarOpen(false)} className={`flex items-center gap-sm py-1 font-body text-body-sm transition-colors duration-[150ms] ${on ? 'text-on-background' : 'text-text-secondary hover:text-on-background'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${on ? 'bg-primary' : 'bg-border'}`} />
                          <span>{sec.label}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>
              </aside>
            </div>

            <div className="hidden lg:block lg:w-56 xl:w-60 shrink-0">
            <aside className="lg:w-56 xl:w-60 lg:fixed lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto border-b lg:border-b-0 border-dashed border-border/80 pt-xl pb-xl lg:pr-xl space-y-xl bg-black">
              <div className="space-y-sm">
                <h2 className="font-label text-label-md text-on-background">Categories</h2>
                <nav aria-label="Resource categories" className="flex flex-col border-l border-border/60">
                  {categories.map((cat) => {
                    const isActive = cat.id === resource.category;
                    const count = cat.id === 'all' ? resources.length : resources.filter((r) => r.category === cat.id).length;
                    return (
                      <Link
                        key={cat.id}
                        to={cat.id === 'all' ? '/lists' : `/categories/${cat.id}`}
                        className={`group flex items-center justify-between -ml-px pl-md pr-xs py-1.5 border-l-2 font-body text-body-sm transition-colors duration-[150ms] ${
                          isActive
                            ? 'border-primary text-on-background'
                            : 'border-transparent text-text-secondary hover:text-on-background hover:border-border'
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className={`font-mono text-mono-xs tabular-nums ${isActive ? 'text-primary' : 'text-text-muted group-hover:text-text-secondary'}`}>{count}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-sm pt-lg border-t border-dashed border-border/80">
                <h2 className="font-label text-label-md text-on-background">On this page</h2>
                <nav aria-label="Page sections" className="flex flex-col gap-1">
                  {sideSections.map((s) => {
                    const on = active === s.id;
                    return (
                      <a
                        key={s.id}
                        href={`#${s.id}`}
                        className={`flex items-center gap-sm py-1 font-body text-body-sm transition-colors duration-[150ms] ${on ? 'text-on-background' : 'text-text-secondary hover:text-on-background'}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${on ? 'bg-primary' : 'bg-border'}`} />
                        <span>{s.label}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-lg border-t border-dashed border-border/80 flex items-center justify-between">
                <span className="font-mono text-mono-xs text-text-secondary">{resource.categoryLabel} · {resource.pricing}</span>
                <Link to="/lists" className="font-mono text-mono-xs text-text-secondary hover:text-primary transition-colors">All Lists</Link>
              </div>
            </aside>
            </div>

            <div className="flex-1 min-w-0 lg:border-l border-dashed border-border/80">
              <section id="overview" className="py-xl lg:py-2xl lg:pl-xl border-b border-dashed border-border/80 scroll-mt-20">
                <nav aria-label="Breadcrumb" className="mb-lg">
                  <Link to="/lists" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>All Lists</span>
                  </Link>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
                  <div className="lg:col-span-7 space-y-lg">
                    <div>
                      <div className="flex items-center gap-md">
                        <img src={resource.logo || `https://www.google.com/s2/favicons?domain=${resource.domain}&sz=128`} alt={`${resource.name} icon`} className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-border shrink-0 bg-surface-elevated" loading="lazy" />
                        <div className="min-w-0">
                          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">
                            {resource.name}
                          </h1>
                          <p className="font-body text-body-sm text-text-secondary truncate">
                            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="hover:text-on-background transition-colors">{resource.domain}</a>
                            <span> — {resource.pricingDetail || resource.pricing}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 max-w-2xl">
                      <p className="font-body text-body-lg text-text-secondary text-pretty">
                        {resource.description || resource.longDescription}
                      </p>
                      {(resource.longDescription && resource.longDescription !== resource.description) && (
                        <div className="space-y-3">
                          {String(resource.longDescription).split(/\n+/).map((line, i) => {
                            const text = line.trim();
                            if (!text) return null;
                            const m = text.match(/^(Author \/ org|License|Primary category|Technologies|Supported agents|Source|Skill path|SKILL\.md):\s*(.*)$/i);
                            if (m) {
                              const label = m[1];
                              const value = m[2];
                              const isLink = /^https?:\/\//.test(value);
                              return (
                                <div key={i} className="flex flex-col sm:flex-row sm:gap-3 gap-1 text-sm">
                                  <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-text-secondary sm:w-36 shrink-0">{label}</span>
                                  {isLink ? (
                                    <a href={value} target="_blank" rel="noopener noreferrer" className="font-body text-text-secondary hover:text-primary underline underline-offset-4 break-all">{value}</a>
                                  ) : (
                                    <span className="font-body text-text-secondary break-words">{value}</span>
                                  )}
                                </div>
                              );
                            }
                            return <p key={i} className="font-body text-body-md text-text-secondary">{text}</p>;
                          })}
                        </div>
                      )}
                    </div>

                    <div className="space-y-xs">
                      <div className="flex flex-wrap items-center gap-xs">
                        {(resource.tags || []).map((tag) => (
                          <span key={tag} className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full">#{tag}</span>
                        ))}
                      </div>
                      {resource.date && <p className="font-mono text-mono-xs text-text-muted">Added {formatDate(resource.date)}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-md pt-xs">
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-sm bg-primary text-on-primary hover:bg-primary-hover pl-lg pr-2 py-2 rounded-full font-label text-label-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-[150ms]"
                      >
                        <span>{visitLabel}</span>
                        <span className="w-7 h-7 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                          <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={() => toggleSaved(resource.id)}
                        aria-pressed={saved}
                        className={`inline-flex items-center gap-sm h-11 px-lg rounded-full border transition-colors duration-[150ms] ${saved ? 'border-primary text-primary bg-surface' : 'border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted'}`}
                      >
                        <Bookmark className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
                        <span className="font-label text-label-md">{saved ? 'Saved' : 'Save Resource'}</span>
                      </button>

                      <Link
                        to="/lists"
                        className="group inline-flex items-center gap-sm bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-2 rounded-full font-label text-label-md transition-all duration-[150ms]"
                      >
                        <span>All Listed Sites</span>
                        <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="border border-dashed border-border/80 rounded-2xl p-md bg-surface/30">
                      <div className="rounded-xl overflow-hidden border border-border bg-surface">
                        <div className="flex items-center justify-between px-md py-sm border-b border-border bg-surface-elevated">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-border"></span>
                            <span className="w-2 h-2 rounded-full bg-border"></span>
                            <span className="w-2 h-2 rounded-full bg-border"></span>
                          </div>
                          <span className="font-mono text-mono-xs text-text-secondary">{resource.domain}</span>
                          <span className="w-6"></span>
                        </div>
                        <div className="aspect-[16/10] bg-background">
                          <img
                            src={previewSrc}
                            alt={`${resource.name} website preview`}
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = resourceLogo(resource); e.currentTarget.className = 'w-full h-40 object-contain p-8 bg-surface-elevated block'; }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {(resource.problems || []).length > 0 && (<section id="problems-solutions" className="py-2xl lg:py-3xl lg:pl-xl border-b border-dashed border-border/80 scroll-mt-20">
                <div className="max-w-2xl space-y-xs mb-xl">
                  <h2 className="font-display text-headline-lg text-on-background tracking-tight text-balance">
                    <span className="text-gradient-animated">Problems</span> &amp; solutions
                  </h2>
                  <p className="font-body text-body-md text-text-secondary text-pretty">
                    Why people reach for {resource.name} instead of heavier alternatives.
                  </p>
                </div>

                <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden bg-surface/40">
                  <div className="hidden lg:grid lg:grid-cols-2 border-b border-dashed border-border/80 bg-surface/60">
                    <div className="px-xl py-md border-r border-dashed border-border/80">
                      <h3 className="font-display text-headline-md text-on-background">What gets in the way elsewhere</h3>
                    </div>
                    <div className="px-xl py-md">
                      <h3 className="font-display text-headline-md text-on-background">How {resource.name} handles it</h3>
                    </div>
                  </div>

                  {(resource.problems || []).map((row, idx) => {
                    const isLast = idx === (resource.problems || []).length - 1;
                    return (
                      <div key={idx} className={`grid grid-cols-1 lg:grid-cols-2 items-stretch ${!isLast ? 'border-b border-dashed border-border/80' : ''}`}>
                        <div className={`p-lg lg:p-xl ${!isLast ? 'border-b lg:border-b-0' : ''} lg:border-r border-dashed border-border/80 space-y-xs`}>
                          <h4 className="font-display text-headline-sm text-on-surface">{row.problem}</h4>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            {row.problemDetail}
                          </p>
                        </div>
                        <div className="p-lg lg:p-xl space-y-xs">
                          <h4 className="font-display text-headline-sm text-on-surface">{row.solution}</h4>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            {row.solutionDetail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>)}

              {(resource.notes || []).length > 0 && (<section id="notes" className="py-2xl lg:py-3xl lg:pl-xl border-b border-dashed border-border/80 scroll-mt-20">
                <div className="max-w-2xl space-y-xs mb-xl">
                  <h2 className="font-display text-headline-lg text-on-background tracking-tight">
                    <span className="text-gradient-animated">Technical &amp; editorial</span> notes
                  </h2>
                  <p className="font-body text-body-md text-text-secondary text-pretty">
                    What stood out in day-to-day use.
                  </p>
                </div>

                <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden bg-surface/40">
                  <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
                    {(resource.notes || []).map((note, idx) => {
                      const last = idx === (resource.notes || []).length - 1;
                      return (
                        <div key={idx} className={`p-lg md:p-xl ${!last ? 'border-b md:border-b-0 md:border-r border-dashed border-border/80' : ''} flex flex-col justify-between gap-md`}>
                          <div className="space-y-xs">
                            <h3 className="font-display text-headline-sm text-on-surface">
                              {note.title}
                            </h3>
                            <p className="font-body text-body-sm text-text-secondary text-pretty">
                              {note.body}
                            </p>
                          </div>
                          <p className="font-mono text-mono-xs text-text-secondary">
                            {note.meta}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>)}

              <section id="related" className="py-2xl lg:py-3xl lg:pl-xl scroll-mt-20">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
                  <div className="space-y-xs">
                    <h2 className="font-display text-headline-lg text-on-background tracking-tight"><span className="text-gradient-animated">Related</span> resources</h2>
                    <p className="font-body text-body-md text-text-secondary">{relatedLine}</p>
                  </div>
                  <Link to="/lists" className="group inline-flex items-center gap-sm bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md transition-all duration-[150ms] self-start sm:self-auto shrink-0">
                    <span>Browse all lists</span>
                    <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </Link>
                </div>

                <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-3 items-stretch">
                    {related.slice(0, 3).map((item, idx) => {
                      const last = idx === Math.min(related.length, 3) - 1;
                      const itemSaved = isSaved(item.id);
                      return (
                        <div key={item.id} className={`p-lg ${!last ? 'border-b md:border-b-0 md:border-r border-dashed border-border/80' : ''}`}>
                          <article className="rounded-xl border border-border bg-surface p-lg h-full flex flex-col justify-between gap-md hover:border-text-muted transition-colors duration-[200ms]">
                            <div className="flex items-start justify-between gap-md">
                              <Link to={`/resource/${item.id}`} className="flex items-center gap-md min-w-0">
                                <img src={item.logo || `https://www.google.com/s2/favicons?domain=${item.domain}&sz=128`} alt={item.name} className="w-10 h-10 rounded-md object-cover border border-border shrink-0 bg-surface-elevated" loading="lazy" />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-xs">
                                    <h3 className="font-display text-headline-sm text-on-surface truncate">{item.name}</h3>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-text-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                                  </div>
                                  <p className="font-mono text-mono-xs text-text-secondary truncate">{item.domain}</p>
                                </div>
                              </Link>
                              {item.isNew ? <span className="font-mono text-mono-xs uppercase tracking-wider bg-red-600 text-white px-2 py-0.5 rounded-sm shrink-0">New</span> : null}
                            </div>
                            <p className="font-body text-body-sm text-text-secondary text-pretty">{item.description}</p>
                            <div className="flex items-center justify-between pt-xs">
                              <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full">{item.pricing}</span>
                              <button type="button" aria-label={`Save ${item.name}`} onClick={() => toggleSaved(item.id)} className={`w-8 h-8 rounded-full border border-border bg-background flex items-center justify-center transition-colors duration-[150ms] ${itemSaved ? 'text-primary' : 'text-text-secondary hover:text-on-surface'}`}>
                                <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" fill={itemSaved ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                          </article>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

