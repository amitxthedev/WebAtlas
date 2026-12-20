import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../../data/blogPosts';

const FEATURED = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
const GRID_POSTS = BLOG_POSTS.filter((p) => p.slug !== FEATURED.slug && p.status !== 'Draft').slice(0, 4);

export default function BlogListPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('latest');
  const [activeTag, setActiveTag] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const filtered = useMemo(() => {
    let items = [...GRID_POSTS];
    if (category !== 'All') items = items.filter((p) => p.category === category);
    if (activeTag !== 'All') items = items.filter((p) => p.tags.includes(activeTag));
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter((p) => (p.title + ' ' + p.excerpt + ' ' + p.tags.join(' ')).toLowerCase().includes(q));
    }
    if (sort === 'popular') items.sort((a, b) => parseFloat(b.viewsShort) - parseFloat(a.viewsShort));
    return items;
  }, [query, category, sort, activeTag]);

  const visibleCount = filtered.length;
  const showEmpty = visibleCount === 0;

  const reset = () => { setQuery(''); setCategory('All'); setActiveTag('All'); setSort('latest'); };

  return (
    <main className="bg-surface">
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl py-xl lg:py-2xl">
          <div className="flex flex-col lg:flex-row items-start gap-lg xl:gap-xl">

            {/* Left Fixed/Sticky Sidebar */}
            <aside aria-label="Blog navigation" className="w-full lg:w-52 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Categories</h2>
                <div className="flex flex-col border-l border-border/60" role="group" aria-label="Sidebar category filter">
                  {[
                    { name: 'All', label: 'All Articles', count: '14' },
                    { name: 'Developer', label: 'Developer', count: '5' },
                    { name: 'Design', label: 'Design', count: '4' },
                    { name: 'Productivity', label: 'Productivity', count: '3' },
                    { name: 'Indie Web', label: 'Indie Web', count: '2' },
                  ].map((c) => {
                    const active = category === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setCategory(c.name)}
                        className={`flex items-center justify-between -ml-px pl-sm pr-xs py-1.5 border-l-2 font-body text-body-sm transition-colors text-left ${
                          active ? 'border-primary text-on-background' : 'border-transparent text-text-secondary hover:text-on-background hover:border-border'
                        }`}
                      >
                        <span>{c.label}</span>
                        <span className={`font-mono text-mono-xs tabular-nums ${active ? 'text-primary' : 'text-text-secondary'}`}>{c.count}</span>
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

            {/* Center Main Content */}
            <div className="flex-1 min-w-0 space-y-xl">

              {/* Hero / Header */}
              <section className="max-w-3xl space-y-sm">
                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-background text-balance">WebAtlas Blog</h1>
                <p className="font-body text-body-lg text-text-secondary text-pretty max-w-prose">
                  Notes from testing free developer tools, design utilities, and independent software we list on WebAtlas.
                </p>
              </section>

              {/* Search & Filter Bar */}
              <section aria-label="Filter articles" className="bg-surface border border-border rounded-2xl p-md space-y-md">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
                    <input
                      id="blog-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search guides, tools, or tags..."
                      className="w-full bg-background border border-border rounded-full pl-10 pr-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-sm">
                    <select
                      id="category-filter"
                      aria-label="Filter by category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="bg-background border border-border rounded-full px-md py-2 font-label text-label-md text-on-surface focus:border-primary focus:ring-0"
                    >
                      <option value="All">All Categories</option>
                      {BLOG_CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <select
                      id="sort-filter"
                      aria-label="Sort articles"
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      className="bg-background border border-border rounded-full px-md py-2 font-label text-label-md text-on-surface focus:border-primary focus:ring-0"
                    >
                      <option value="latest">Sort: Latest</option>
                      <option value="popular">Sort: Popular</option>
                      <option value="pick">Sort: Editor&#39;s Pick</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-xs pt-xs border-t border-border/60" role="group" aria-label="Filter by tag">
                  <span className="font-mono text-mono-xs text-text-secondary mr-xs">Tags:</span>
                  {['All', 'free-tier', 'open-source', 'comparison', 'workflow', 'privacy'].map((tag) => {
                    const active = activeTag === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setActiveTag(tag)}
                        className={`px-3 py-1 rounded-full border border-border font-label text-label-md transition-colors ${
                          active ? 'bg-accent-surface text-primary' : 'bg-background text-text-secondary hover:text-on-surface'
                        }`}
                      >
                        {tag === 'All' ? 'All' : `#${tag}`}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Featured Post Card */}
              <section aria-label="Featured article">
                <Link to={`/blog/${FEATURED.slug}`} className="group block bg-surface border border-border hover:border-primary/60 rounded-3xl overflow-hidden transition-colors duration-[150ms]">
                  <div className="grid grid-cols-1 xl:grid-cols-12 items-stretch">
                    <div className="xl:col-span-6 relative overflow-hidden bg-surface-elevated min-h-[240px]">
                      <img src={FEATURED.image} alt={FEATURED.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                    </div>
                    <div className="xl:col-span-6 p-lg flex flex-col justify-between gap-lg">
                      <div className="space-y-md">
                        <div className="flex flex-wrap items-center gap-sm">
                          <span className="font-mono text-mono-xs px-2.5 py-1 rounded-full bg-accent-surface text-on-accent-surface border border-border">Editor&#39;s Pick</span>
                          <span className="font-mono text-mono-xs text-text-secondary">{FEATURED.category}</span>
                        </div>
                        <h2 className="font-display text-headline-lg text-on-surface group-hover:text-primary transition-colors text-balance">
                          {FEATURED.title}
                        </h2>
                        <p className="font-body text-body-md text-text-secondary text-pretty">
                          {FEATURED.excerpt}
                        </p>
                      </div>

                      <div className="pt-md border-t border-border flex flex-wrap items-center justify-between gap-sm">
                        <div className="flex items-center gap-sm">
                          <img src={FEATURED.author.avatar} alt={FEATURED.author.name} className="w-8 h-8 rounded-full object-cover border border-border shrink-0" />
                          <span className="font-label text-label-md text-on-surface whitespace-nowrap">{FEATURED.author.name}</span>
                          <span className="font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">· {FEATURED.date}</span>
                        </div>
                        <div className="flex items-center gap-md shrink-0">
                          <span className="font-mono text-mono-xs text-text-secondary tabular-nums inline-flex items-center gap-1 whitespace-nowrap">
                            <Eye className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                            {FEATURED.views}
                          </span>
                          <span className="font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">{FEATURED.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </section>

              {/* Articles Grid + States */}
              <div className="space-y-xl">
                {showEmpty ? (
                  <div id="empty-state" className="bg-surface border border-border rounded-2xl p-2xl text-center space-y-md">
                    <div className="w-12 h-12 rounded-full bg-surface-elevated border border-border mx-auto flex items-center justify-center text-text-secondary">
                      <Search className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="space-y-xs max-w-md mx-auto">
                      <h3 className="font-display text-headline-sm text-on-surface">No matching articles</h3>
                      <p className="font-body text-body-sm text-text-secondary">Try clearing your search query or switching to another category.</p>
                    </div>
                    <button type="button" onClick={reset} className="inline-flex items-center justify-center px-md py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover transition-colors">
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div id="posts-grid" className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
                    {filtered.map((post) => (
                      <article key={post.slug} data-category={post.category} className="post-card flex flex-col bg-surface border border-border hover:border-primary/50 rounded-2xl overflow-hidden transition-colors">
                        <Link to={`/blog/${post.slug}`} className="block overflow-hidden bg-surface-elevated aspect-[16/9]">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
                        </Link>
                        <div className="p-lg flex-1 flex flex-col justify-between gap-md">
                          <div className="space-y-sm">
                            <div className="flex items-center justify-between gap-sm">
                              <span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.category}</span>
                              <div className="flex items-center gap-sm shrink-0">
                                <span className="font-mono text-mono-xs text-text-secondary tabular-nums inline-flex items-center gap-1">
                                  <Eye className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                                  {post.viewsShort}
                                </span>
                                <span className="font-mono text-mono-xs text-text-secondary tabular-nums">{post.readTime}</span>
                              </div>
                            </div>
                            <h3 className="font-display text-headline-sm text-on-surface text-balance">
                              <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                            </h3>
                            <p className="font-body text-body-sm text-text-secondary line-clamp-2 text-pretty">
                              {post.excerpt}
                            </p>
                            <div className="flex flex-wrap gap-xs pt-xs">
                              {post.tags.slice(0, 2).map((t) => (
                                <span key={t} className="font-mono text-mono-xs text-text-secondary">#{t}</span>
                              ))}
                            </div>
                          </div>
                          <div className="pt-md border-t border-border flex items-center justify-between gap-sm">
                            <div className="flex items-center gap-xs min-w-0">
                              <img src={post.author.avatar} alt={post.author.name} className="w-7 h-7 rounded-full object-cover border border-border shrink-0" />
                              <span className="font-label text-label-md text-on-surface whitespace-nowrap">{post.author.name}</span>
                            </div>
                            <span className="font-mono text-mono-xs text-text-secondary tabular-nums shrink-0">{post.date}</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {/* Pagination / Load More */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-md pt-md border-t border-border">
                  <p className="font-mono text-mono-xs text-text-secondary tabular-nums">Showing {visibleCount} of 14 published articles</p>
                  <div className="flex items-center gap-sm">
                    <button type="button" className="px-md py-2 rounded-full border border-border bg-surface text-on-surface hover:border-primary font-label text-label-md transition-colors">
                      Load More Articles
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Fixed/Sticky Sidebar */}
            <aside aria-label="Blog highlights" className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">

              <section className="bg-surface border border-border rounded-2xl p-md space-y-md">
                <h2 className="font-display text-headline-sm text-on-surface">Popular Posts</h2>
                <div className="divide-y divide-border">
                  {[
                    { cat: 'Developer', title: 'Best Free Developer Tools in 2026: What’s Actually Free', meta: 'Dec 20, 2026 · 4.8k views', slug: 'best-free-developer-tools-2026' },
                    { cat: 'Design', title: '12 Open-Source Icon Sets That Don’t Break at 16px', meta: 'Nov 29, 2026 · 3.9k views', slug: 'audit-open-source-design-systems' },
                    { cat: 'Productivity', title: 'Quiet Productivity: 7 Offline-First Writing Tools', meta: 'Dec 15, 2026 · 2.7k views', slug: 'quiet-productivity-offline-writing' },
                  ].map((p) => (
                    <Link key={p.title} to={`/blog/${p.slug}`} className="block py-sm first:pt-0 last:pb-0 group">
                      <p className="font-mono text-mono-xs text-primary">{p.cat}</p>
                      <p className="font-label text-label-md text-on-surface group-hover:text-primary transition-colors mt-0.5 text-balance">{p.title}</p>
                      <p className="font-mono text-mono-xs text-text-secondary mt-1 tabular-nums">{p.meta}</p>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="bg-surface border border-border rounded-2xl p-md space-y-md">
                <div className="space-y-xs">
                  <h2 className="font-display text-headline-sm text-on-surface">Monthly Field Notes</h2>
                  <p className="font-body text-body-sm text-text-secondary text-pretty">
                    One short email a month with newly verified free tools and our latest guides. Unsubscribe anytime.
                  </p>
                </div>
                <form
                  className="space-y-sm"
                  onSubmit={(e) => { e.preventDefault(); setNewsletterDone(true); setNewsletterEmail(''); }}
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@domain.com"
                    aria-label="Email address"
                    className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0"
                  />
                  <button type="submit" className="w-full py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors">
                    Subscribe
                  </button>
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
