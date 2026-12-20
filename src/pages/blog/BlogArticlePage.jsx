import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, Eye, Info, PanelLeft, X } from 'lucide-react';
import BlogContent, { parseBlogContent } from '../../components/blog/BlogContent';
import { api } from '../../utils/api';

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function fmtDateTime(v) {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export default function BlogArticlePage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setNotFound(false);
    api(`/api/blog/${encodeURIComponent(slug)}`)
      .then((d) => { if (alive) setPost(d.item || null); })
      .catch(() => { if (alive) { setPost(null); setNotFound(true); } })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [slug]);

  if (loading) {
    return <main className="bg-surface"><div className="max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl py-2xl"><div className="bg-surface border border-border rounded-2xl p-lg font-mono text-mono-xs text-text-secondary">Loading post...</div></div></main>;
  }
  if (notFound || !post) {
    return (
      <main className="bg-surface">
        <div className="max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl py-2xl">
          <div className="bg-surface border border-border rounded-2xl p-2xl text-center space-y-md">
            <h1 className="font-display text-headline-lg text-on-surface">Post not found</h1>
            <p className="font-body text-body-md text-text-secondary">This blog post is not available.</p>
            <Link to="/blog" className="inline-flex items-center gap-xs px-md py-2 rounded-full bg-primary text-on-primary font-label text-label-md">Back to Blog</Link>
          </div>
        </div>
      </main>
    );
  }

  const parsed = parseBlogContent(post.content || '');
  const hasBlocks = (parsed.blocks || []).length > 0;

  return (
    <main className="bg-surface">
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl py-xl lg:py-2xl">
          <div className="flex flex-col lg:flex-row items-start gap-lg xl:gap-xl">

            <div className="lg:hidden w-full">
              <button type="button" onClick={() => setSidebarOpen(true)} className="inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-surface text-on-surface font-label text-label-md">
                <PanelLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Article Menu</span>
              </button>
            </div>

            <div className={`lg:hidden fixed inset-0 z-[120] ${sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!sidebarOpen}>
              <button type="button" aria-label="Close sidebar overlay" onClick={() => setSidebarOpen(false)} className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`} />
              <aside aria-label="Article outline mobile" className={`absolute top-0 left-0 bottom-0 w-[min(86vw,320px)] bg-surface border-r border-border p-md overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between mb-md">
                  <span className="font-label text-label-md text-on-surface">Article Menu</span>
                  <button type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border bg-surface text-on-surface"><X className="w-4 h-4" strokeWidth={1.5} /></button>
                </div>
                <div className="space-y-lg">
                  <Link to="/blog" onClick={() => setSidebarOpen(false)} className="inline-flex items-center gap-xs font-label text-label-md text-text-secondary hover:text-primary transition-colors">
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>All Blog Posts</span>
                  </Link>
                  <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                    <h2 className="font-label text-label-md text-on-surface">On This Page</h2>
                    <nav aria-label="Table of contents" className="flex flex-col border-l border-border/60 font-body text-body-sm">
                      <span className="-ml-px pl-sm py-1.5 border-l-2 border-primary text-on-background">Overview</span>
                      {hasBlocks && (parsed.blocks||[]).length > 1 && <span className="-ml-px pl-sm py-1.5 border-l-2 border-transparent text-text-secondary">Details</span>}
                    </nav>
                  </section>
                </div>
              </aside>
            </div>

            <aside aria-label="Article outline" className="hidden lg:block w-52 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">
              <Link to="/blog" className="inline-flex items-center gap-xs font-label text-label-md text-text-secondary hover:text-primary transition-colors">
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>All Blog Posts</span>
              </Link>
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">On This Page</h2>
                <nav aria-label="Table of contents" className="flex flex-col border-l border-border/60 font-body text-body-sm">
                  <span className="-ml-px pl-sm py-1.5 border-l-2 border-primary text-on-background">Overview</span>
                  {hasBlocks && (parsed.blocks||[]).length > 1 && <span className="-ml-px pl-sm py-1.5 border-l-2 border-transparent text-text-secondary">Details</span>}
                </nav>
              </section>
            </aside>

            <article className="flex-1 min-w-0 space-y-xl">
              <header className="max-w-3xl space-y-lg">
                <div className="flex flex-wrap items-center gap-sm">
                  {post.category && <span className="font-mono text-mono-xs px-3 py-1 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.category}</span>}
                  <span className="font-mono text-mono-xs text-text-secondary">WebAtlas Blog</span>
                </div>
                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-background text-balance">{post.title}</h1>
                {post.excerpt && <p className="font-body text-body-lg text-text-secondary text-pretty">{post.excerpt}</p>}
                <div className="pt-md border-t border-border flex flex-wrap items-center justify-between gap-md">
                  <div className="flex items-center gap-sm">
                    {post.author_avatar ? <img src={post.author_avatar} alt={post.author_name || 'Author'} className="w-10 h-10 rounded-full object-cover border border-border shrink-0" /> : <div className="w-10 h-10 rounded-full bg-surface-elevated border border-border shrink-0" />}
                    <div>
                      <div className="flex items-center gap-xs">
                        <span className="font-label text-label-lg text-on-background">{post.author_name || 'WebAtlas'}</span>
                        {post.author_role && <span className="font-mono text-mono-xs px-2 py-0.5 rounded-full bg-surface border border-border text-text-secondary">{post.author_role}</span>}
                      </div>
                      <p className="font-mono text-mono-xs text-text-secondary tabular-nums mt-0.5">
                        {fmtDate(post.published_at || post.created_at)}{post.read_time ? ` · ${post.read_time}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">
                    <Eye className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    <span>{post.views || 0} views</span>
                  </div>
                </div>
              </header>

              {post.cover_image && (
                <figure className="space-y-xs">
                  <div className="rounded-3xl overflow-hidden border border-border bg-surface-elevated aspect-[16/9]">
                    <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
                  </div>
                </figure>
              )}

              <div className="max-w-prose mx-auto space-y-lg text-on-background">
                {bodyBlocks.length > 0 ? bodyBlocks.map((block, i) => (
                  <p key={i} className="font-body text-body-md text-text-secondary leading-relaxed text-pretty whitespace-pre-line">{block}</p>
                )) : (
                  post.excerpt ? <p className="font-body text-body-md text-text-secondary leading-relaxed text-pretty">{post.excerpt}</p> : null
                )}

                <div className="bg-accent-surface border border-border rounded-2xl p-lg space-y-xs">
                  <div className="flex items-center gap-xs">
                    <Info className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-label text-label-md text-primary">Note</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface text-pretty">This article reflects real information published by WebAtlas.</p>
                </div>

                <div className="pt-md border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                  <div className="flex flex-wrap items-center gap-xs">
                    <span className="font-mono text-mono-xs text-text-secondary mr-xs">Tags:</span>
                    {(post.tags || []).length ? post.tags.map((t) => <span key={t} className="px-3 py-1 rounded-full bg-surface border border-border font-mono text-mono-xs text-text-secondary">#{t}</span>) : <span className="font-mono text-mono-xs text-text-secondary">—</span>}
                  </div>
                  <div className="flex items-center gap-xs shrink-0">
                    <span className="font-mono text-mono-xs text-text-secondary mr-xs">Share:</span>
                    <button type="button" onClick={() => navigator.clipboard?.writeText(window.location.href)} className="px-3 py-1 rounded-full bg-surface border border-border font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">Copy link</button>
                  </div>
                </div>

                <section className="bg-surface border border-border rounded-2xl p-lg flex flex-col sm:flex-row items-start sm:items-center gap-md">
                  {post.author_avatar ? <img src={post.author_avatar} alt={post.author_name || 'Author'} className="w-16 h-16 rounded-full object-cover border border-border shrink-0" /> : <div className="w-16 h-16 rounded-full bg-surface-elevated border border-border shrink-0" />}
                  <div className="space-y-xs">
                    <div className="flex flex-wrap items-center gap-xs">
                      <h3 className="font-display text-headline-sm text-on-surface">{post.author_name || 'WebAtlas'}</h3>
                      {post.author_role && <span className="font-mono text-mono-xs text-primary">{post.author_role}</span>}
                    </div>
                    <p className="font-body text-body-sm text-text-secondary text-pretty">Published on WebAtlas.</p>
                  </div>
                </section>
              </div>
            </article>

            <aside aria-label="Article details and tools" className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Article Info</h2>
                <dl className="divide-y divide-border font-body text-body-sm">
                  <div className="py-xs flex items-center justify-between gap-sm"><dt className="text-text-secondary">Author</dt><dd className="font-label text-label-md text-on-surface">{post.author_name || 'WebAtlas'}</dd></div>
                  <div className="py-xs flex items-center justify-between gap-sm"><dt className="text-text-secondary">Published</dt><dd className="font-mono text-mono-xs text-on-surface tabular-nums">{fmtDate(post.published_at || post.created_at)}</dd></div>
                  <div className="py-xs flex items-center justify-between gap-sm"><dt className="text-text-secondary">Read time</dt><dd className="font-mono text-mono-xs text-primary tabular-nums">{post.read_time || '—'}</dd></div>
                  <div className="py-xs flex items-center justify-between gap-sm"><dt className="text-text-secondary">Views</dt><dd className="font-mono text-mono-xs text-on-surface tabular-nums">{post.views || 0}</dd></div>
                </dl>
              </section>
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Browse WebAtlas</h2>
                <div className="flex flex-col gap-xs font-body text-body-sm text-text-secondary">
                  <Link to="/lists" className="hover:text-primary transition-colors py-0.5">All Free Tools</Link>
                  <Link to="/collections" className="hover:text-primary transition-colors py-0.5">Curated Collections</Link>
                  <Link to="/blog" className="hover:text-primary transition-colors py-0.5">All Blog Posts</Link>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
