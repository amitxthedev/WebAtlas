import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, PanelLeft, X } from 'lucide-react';
import { api } from '../../utils/api';

const CATEGORIES = ['All', 'Developer', 'Design', 'Productivity', 'Indie Web'];

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function BlogListPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('latest');
  const [activeTag, setActiveTag] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api('/api/blog?limit=50')
      .then((d) => { if (alive) setPosts(Array.isArray(d.items) ? d.items : []); })
      .catch(() => { if (alive) setPosts([]); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const tags = useMemo(() => {
    const set = new Set();
    posts.forEach((p) => (p.tags || []).forEach((t) => set.add(t)));
    return ['All', ...Array.from(set).slice(0, 8)];
  }, [posts]);

  const counts = useMemo(() => {
    const map = { All: posts.length };
    posts.forEach((p) => { const c = p.category || 'Other'; map[c] = (map[c] || 0) + 1; });
    return map;
  }, [posts]);

  const filtered = useMemo(() => {
    let items = [...posts];
    if (category !== 'All') items = items.filter((p) => p.category === category);
    if (activeTag !== 'All') items = items.filter((p) => (p.tags || []).includes(activeTag));
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter((p) => `${p.title || ''} ${p.excerpt || ''} ${(p.tags || []).join(' ')}`.toLowerCase().includes(q));
    }
    if (sort === 'popular') items.sort((a, b) => (b.views || 0) - (a.views || 0));
    return items;
  }, [posts, query, category, sort, activeTag]);

  const featured = useMemo(() => {
    const explicit = posts.find((p) => p.featured);
    return explicit || posts[0] || null;
  }, [posts]);

  const gridPosts = useMemo(() => {
    const base = filtered.filter((p) => !featured || p.slug !== featured.slug);
    return base;
  }, [filtered, featured]);

  const popular = useMemo(() => [...posts].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,3), [posts]);

  const reset = () => { setQuery(''); setCategory('All'); setActiveTag('All'); setSort('latest'); };
  const showEmpty = !loading && filtered.length === 0;

  return (
    <main className="bg-surface">
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl py-xl lg:py-2xl">
          <div className="flex flex-col lg:flex-row items-start gap-lg xl:gap-xl">

            <div className="lg:hidden w-full">
              <button type="button" onClick={() => setSidebarOpen(true)} className="inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-surface text-on-surface font-label text-label-md">
                <PanelLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Categories &amp; Menu</span>
              </button>
            </div>

            <div className={`lg:hidden fixed inset-0 z-[120] ${sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!sidebarOpen}>
              <button type="button" aria-label="Close sidebar overlay" onClick={() => setSidebarOpen(false)} className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`} />
              <aside aria-label="Blog navigation mobile" className={`absolute top-0 left-0 bottom-0 w-[min(86vw,320px)] bg-surface border-r border-border p-md overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between mb-md">
                  <span className="font-label text-label-md text-on-surface">Blog Menu</span>
                  <button type="button" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border bg-surface text-on-surface"><X className="w-4 h-4" strokeWidth={1.5} /></button>
                </div>
                <div className="space-y-lg">
                  <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                    <h2 className="font-label text-label-md text-on-surface">Categories</h2>
                    <div className="flex flex-col border-l border-border/60" role="group" aria-label="Sidebar category filter">
                      {CATEGORIES.map((name) => {
                        const active = category === name;
                        const label = name === 'All' ? 'All Articles' : name;
                        const count = counts[name] || 0;
                        return (
                          <button key={name} type="button" onClick={() => { setCategory(name); setSidebarOpen(false); }}
                            className={`flex items-center justify-between -ml-px pl-sm pr-xs py-1.5 border-l-2 font-body text-body-sm transition-colors text-left ${active ? 'border-primary text-on-background' : 'border-transparent text-text-secondary hover:text-on-background hover:border-border'}`}>
                            <span>{label}</span>
                            <span className={`font-mono text-mono-xs tabular-nums ${active ? 'text-primary' : 'text-text-secondary'}`}>{count}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                  <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                    <h2 className="font-label text-label-md text-on-surface">Browse WebAtlas</h2>
                    <nav aria-label="Quick directory links" className="flex flex-col gap-xs font-body text-body-sm text-text-secondary">
                      <Link to="/lists" onClick={() => setSidebarOpen(false)} className="hover:text-primary transition-colors py-0.5">All Free Tools</Link>
                      <Link to="/explore" onClick={() => setSidebarOpen(false)} className="hover:text-primary transition-colors py-0.5">Featured Resource</Link>
                      <Link to="/collections" onClick={() => setSidebarOpen(false)} className="hover:text-primary transition-colors py-0.5">Curated Collections</Link>
                      <Link to="/admin/blogs" onClick={() => setSidebarOpen(false)} className="hover:text-primary transition-colors py-0.5">Manage Blog (Admin)</Link>
                    </nav>
                  </section>
                </div>
              </aside>
            </div>

            <aside aria-label="Blog navigation" className="hidden lg:block w-52 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Categories</h2>
                <div className="flex flex-col border-l border-border/60" role="group" aria-label="Sidebar category filter">
                  {CATEGORIES.map((name) => {
                    const active = category === name;
                    const label = name === 'All' ? 'All Articles' : name;
                    const count = counts[name] || 0;
                    return (
                      <button key={name} type="button" onClick={() => setCategory(name)}
                        className={`flex items-center justify-between -ml-px pl-sm pr-xs py-1.5 border-l-2 font-body text-body-sm transition-colors text-left ${active ? 'border-primary text-on-background' : 'border-transparent text-text-secondary hover:text-on-background hover:border-border'}`}>
                        <span>{label}</span>
                        <span className={`font-mono text-mono-xs tabular-nums ${active ? 'text-primary' : 'text-text-secondary'}`}>{count}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Browse WebAtlas</h2>
                <nav aria-label="Quick directory links" className="flex flex-col gap-xs font-body text-body-sm text-text-secondary">
                  <Link to="/lists" className="hover:text-primary transition-colors py-0.5">All Free Tools</Link>
                  <Link to="/explore" className="hover:text-primary transition-colors py-0.5">Featured Resource</Link>
                  <Link to="/collections" className="hover:text-primary transition-colors py-0.5">Curated Collections</Link>
                  <Link to="/admin/blogs" className="hover:text-primary transition-colors py-0.5">Manage Blog (Admin)</Link>
                </nav>
              </section>
            </aside>

            <div className="flex-1 min-w-0 space-y-xl">
              <section className="max-w-3xl space-y-sm">
                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-background text-balance">WebAtlas Blog</h1>
                <p className="font-body text-body-lg text-text-secondary text-pretty max-w-prose">
                  Notes from testing free developer tools, design utilities, and independent software we list on WebAtlas.
                </p>
              </section>

              <section aria-label="Filter articles" className="bg-surface border border-border rounded-2xl p-md space-y-md">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
                    <input id="blog-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search guides, tools, or tags..." className="w-full bg-background border border-border rounded-full pl-10 pr-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
                  </div>
                  <div className="flex flex-wrap items-center gap-sm">
                    <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)} className="bg-background border border-border rounded-full px-md py-2 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                      <option value="All">All Categories</option>
                      {CATEGORIES.filter((c)=>c!=='All').map((c)=><option key={c} value={c}>{c}</option>)}
                    </select>
                    <select aria-label="Sort articles" value={sort} onChange={(e) => setSort(e.target.value)} className="bg-background border border-border rounded-full px-md py-2 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                      <option value="latest">Sort: Latest</option>
                      <option value="popular">Sort: Popular</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-xs pt-xs border-t border-border/60" role="group" aria-label="Filter by tag">
                  <span className="font-mono text-mono-xs text-text-secondary mr-xs">Tags:</span>
                  {tags.map((tag) => {
                    const active = activeTag === tag;
                    return (
                      <button key={tag} type="button" onClick={() => setActiveTag(tag)} className={`px-3 py-1 rounded-full border border-border font-label text-label-md transition-colors ${active ? 'bg-accent-surface text-primary' : 'bg-background text-text-secondary hover:text-on-surface'}`}>
                        {tag === 'All' ? 'All' : `#${tag}`}
                      </button>
                    );
                  })}
                </div>
              </section>

              {loading && (
                <div className="bg-surface border border-border rounded-2xl p-lg font-mono text-mono-xs text-text-secondary">Loading posts...</div>
              )}

              {!loading && featured && category === 'All' && !query.trim() && activeTag === 'All' && (
                <section aria-label="Featured article">
                  <Link to={`/blog/${featured.slug}`} className="group block bg-surface border border-border hover:border-primary/60 rounded-3xl overflow-hidden transition-colors duration-[150ms]">
                    <div className="grid grid-cols-1 xl:grid-cols-12 items-stretch">
                      <div className="xl:col-span-6 relative overflow-hidden bg-surface-elevated min-h-[240px]">
                        {featured.cover_image ? <img src={featured.cover_image} alt={featured.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /> : <div className="w-full h-full min-h-[240px] bg-surface-elevated" />}
                      </div>
                      <div className="xl:col-span-6 p-lg flex flex-col justify-between gap-lg">
                        <div className="space-y-md">
                          <div className="flex flex-wrap items-center gap-sm">
                            <span className="font-mono text-mono-xs px-2.5 py-1 rounded-full bg-accent-surface text-on-accent-surface border border-border">Latest</span>
                            {featured.category && <span className="font-mono text-mono-xs text-text-secondary">{featured.category}</span>}
                          </div>
                          <h2 className="font-display text-headline-lg text-on-surface group-hover:text-primary transition-colors text-balance">{featured.title}</h2>
                          {featured.excerpt && <p className="font-body text-body-md text-text-secondary text-pretty">{featured.excerpt}</p>}
                        </div>
                        <div className="pt-md border-t border-border flex flex-wrap items-center justify-between gap-sm">
                          <div className="flex items-center gap-sm">
                            {featured.author_avatar ? <img src={featured.author_avatar} alt={featured.author_name || 'Author'} className="w-8 h-8 rounded-full object-cover border border-border shrink-0" /> : <div className="w-8 h-8 rounded-full bg-surface-elevated border border-border shrink-0" />}
                            <span className="font-label text-label-md text-on-surface whitespace-nowrap">{featured.author_name || 'WebAtlas'}</span>
                            <span className="font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">· {fmtDate(featured.published_at || featured.created_at)}</span>
                          </div>
                          <div className="flex items-center gap-md shrink-0">
                            <span className="font-mono text-mono-xs text-text-secondary tabular-nums inline-flex items-center gap-1 whitespace-nowrap"><Eye className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />{featured.views || 0} views</span>
                            {featured.read_time && <span className="font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">{featured.read_time}</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </section>
              )}

              <div className="space-y-xl">
                {showEmpty ? (
                  <div className="bg-surface border border-border rounded-2xl p-2xl text-center space-y-md">
                    <div className="w-12 h-12 rounded-full bg-surface-elevated border border-border mx-auto flex items-center justify-center text-text-secondary"><Search className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" /></div>
                    <div className="space-y-xs max-w-md mx-auto">
                      <h3 className="font-display text-headline-sm text-on-surface">{posts.length === 0 ? 'No blog posts yet' : 'No matching articles'}</h3>
                      <p className="font-body text-body-sm text-text-secondary">{posts.length === 0 ? 'Published blog posts will appear here when they are available.' : 'Try clearing your search query or switching to another category.'}</p>
                    </div>
                    {posts.length > 0 && <button type="button" onClick={reset} className="inline-flex items-center justify-center px-md py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors">Reset Filters</button>}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
                    {(featured && category === 'All' && !query.trim() && activeTag === 'All' ? gridPosts : filtered).map((post) => (
                      <article key={post.id || post.slug} className="flex flex-col bg-surface border border-border hover:border-primary/50 rounded-2xl overflow-hidden transition-colors">
                        <Link to={`/blog/${post.slug}`} className="block overflow-hidden bg-surface-elevated aspect-[16/9]">
                          {post.cover_image ? <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]" /> : <div className="w-full h-full bg-surface-elevated" />}
                        </Link>
                        <div className="p-lg flex-1 flex flex-col justify-between gap-md">
                          <div className="space-y-sm">
                            <div className="flex items-center justify-between gap-sm">
                              {post.category ? <span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.category}</span> : <span />}
                              <div className="flex items-center gap-sm shrink-0">
                                <span className="font-mono text-mono-xs text-text-secondary tabular-nums inline-flex items-center gap-1"><Eye className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />{post.views || 0}</span>
                                {post.read_time && <span className="font-mono text-mono-xs text-text-secondary tabular-nums">{post.read_time}</span>}
                              </div>
                            </div>
                            <h3 className="font-display text-headline-sm text-on-surface text-balance">
                              <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                            </h3>
                            {post.excerpt && <p className="font-body text-body-sm text-text-secondary line-clamp-2 text-pretty">{post.excerpt}</p>}
                            {!!(post.tags || []).length && <div className="flex flex-wrap gap-xs pt-xs">{post.tags.slice(0, 3).map((t) => <span key={t} className="font-mono text-mono-xs text-text-secondary">#{t}</span>)}</div>}
                          </div>
                          <div className="pt-md border-t border-border flex items-center justify-between gap-sm">
                            <div className="flex items-center gap-xs min-w-0">
                              {post.author_avatar ? <img src={post.author_avatar} alt={post.author_name || 'Author'} className="w-7 h-7 rounded-full object-cover border border-border shrink-0" /> : <div className="w-7 h-7 rounded-full bg-surface-elevated border border-border shrink-0" />}
                              <span className="font-label text-label-md text-on-surface whitespace-nowrap">{post.author_name || 'WebAtlas'}</span>
                            </div>
                            <span className="font-mono text-mono-xs text-text-secondary tabular-nums shrink-0">{fmtDate(post.published_at || post.created_at)}</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {!loading && posts.length > 0 && (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-md pt-md border-t border-border">
                    <p className="font-mono text-mono-xs text-text-secondary tabular-nums">Showing {(featured && category === 'All' && !query.trim() && activeTag === 'All' ? gridPosts : filtered).length} of {posts.length} published articles</p>
                  </div>
                )}
              </div>
            </div>

            <aside aria-label="Blog highlights" className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">
              <section className="bg-surface border border-border rounded-2xl p-md space-y-md">
                <h2 className="font-display text-headline-sm text-on-surface">Popular Posts</h2>
                {popular.length === 0 ? (
                  <p className="font-body text-body-sm text-text-secondary">No published posts yet.</p>
                ) : (
                  <div className="divide-y divide-border">
                    {popular.map((p) => (
                      <Link key={p.id || p.slug} to={`/blog/${p.slug}`} className="block py-sm first:pt-0 last:pb-0 group">
                        {p.category && <p className="font-mono text-mono-xs text-primary">{p.category}</p>}
                        <p className="font-label text-label-md text-on-surface group-hover:text-primary transition-colors mt-0.5 text-balance">{p.title}</p>
                        <p className="font-mono text-mono-xs text-text-secondary mt-1 tabular-nums">{fmtDate(p.published_at || p.created_at)}{p.views ? ` · ${p.views} views` : ''}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              <section className="bg-surface border border-border rounded-2xl p-md space-y-md">
                <div className="space-y-xs">
                  <h2 className="font-display text-headline-sm text-on-surface">Monthly Field Notes</h2>
                  <p className="font-body text-body-sm text-text-secondary text-pretty">One short email a month with newly verified free tools and our latest guides. Unsubscribe anytime.</p>
                </div>
                <form className="space-y-sm" onSubmit={(e) => { e.preventDefault(); setNewsletterDone(true); setNewsletterEmail(''); }}>
                  <input type="email" required value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} placeholder="you@domain.com" aria-label="Email address" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
                  <button type="submit" className="w-full py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors">Subscribe</button>
                  {newsletterDone && <p className="font-mono text-mono-xs text-primary">Thanks — check your inbox to confirm.</p>}
                </form>
              </section>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
