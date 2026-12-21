import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Search } from 'lucide-react';
import SEO from '../../components/SEO';
import { api } from '../../utils/api';

const CATEGORIES = ['All', 'Developer', 'Design', 'Productivity', 'Indie Web', 'AI'];

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function readTime(post) {
  return post.read_time || '5 min read';
}

function postImage(post) {
  return post.cover_image || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=80';
}

export default function BlogListPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [activeTag, setActiveTag] = useState('All');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api('/api/blog?limit=100')
      .then((d) => { if (alive) setPosts(Array.isArray(d.items) ? d.items : []); })
      .catch(() => { if (alive) setPosts([]); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const tags = useMemo(() => {
    const set = new Set();
    posts.forEach((p) => (p.tags || []).forEach((t) => set.add(t)));
    return ['All', ...Array.from(set).slice(0, 10)];
  }, [posts]);

  const filtered = useMemo(() => {
    let items = [...posts];
    if (category !== 'All') items = items.filter((p) => p.category === category);
    if (activeTag !== 'All') items = items.filter((p) => (p.tags || []).includes(activeTag));
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter((p) => `${p.title || ''} ${p.excerpt || ''} ${(p.tags || []).join(' ')}`.toLowerCase().includes(q));
    }
    return items;
  }, [posts, query, category, activeTag]);

  const featured = useMemo(() => posts.find((p) => p.featured) || posts[0] || null, [posts]);
  const rest = useMemo(() => {
    const base = query.trim() || category !== 'All' || activeTag !== 'All' ? filtered : filtered.filter((p) => !featured || p.slug !== featured.slug);
    return base;
  }, [filtered, featured, query, category, activeTag]);

  const siteUrl = 'https://webatlas.top';
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'WebAtlas Blog',
      url: `${siteUrl}/blog`,
      description: 'Guides and practical notes about free tools, websites, AI tools, and useful resources on the internet.',
      publisher: { '@type': 'Organization', name: 'WebAtlas', url: siteUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
      ],
    },
  ];

  return (
    <main className="bg-[#080A09] text-[#F5F7F3]">
      <SEO
        title="Blog - Free Tools Guides & Web Resources"
        description="Practical guides about free tools, AI tools, design resources, developer tools, and useful websites curated by WebAtlas."
        path="/blog"
        jsonLd={jsonLd}
      />

      <section className="border-b border-dashed border-[#292F29]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-10 items-end">
            <div className="space-y-5 max-w-3xl">
              <p className="font-mono text-[12px] tracking-[0.16em] uppercase text-[#A3AAA3]">WebAtlas Blog</p>
              <h1 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.96] tracking-[-0.04em] text-[#F5F7F3]">
                Guides for finding <span className="text-[#B8F36B]">useful things</span> on the web.
              </h1>
              <p className="font-body text-[17px] leading-8 text-[#A3AAA3] max-w-2xl">
                Practical articles about free tools, AI resources, developer utilities, design assets, and websites worth bookmarking. Written to help you pick the right tool faster.
              </p>
            </div>

            <div className="bg-[#101310] border border-[#292F29] rounded-2xl p-5 space-y-4">
              <label htmlFor="blog-search" className="block font-mono text-[11px] tracking-[0.12em] uppercase text-[#A3AAA3]">Search articles</label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#747D75] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search free tools, AI, design, hosting..."
                  className="w-full bg-[#080A09] border border-[#292F29] rounded-full pl-10 pr-4 py-3 font-body text-sm text-[#F5F7F3] placeholder:text-[#747D75] focus:outline-none focus:border-[#B8F36B]/60"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((name) => {
                  const active = category === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setCategory(name)}
                      className={`px-3 py-1.5 rounded-full border text-sm transition-colors ${active ? 'bg-[#B8F36B] text-[#080A09] border-[#B8F36B]' : 'bg-transparent text-[#A3AAA3] border-[#292F29] hover:text-[#F5F7F3] hover:border-[#3A423A]'}`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {loading ? (
          <div className="border border-dashed border-[#292F29] rounded-2xl p-8 text-[#A3AAA3] font-mono text-sm">Loading articles...</div>
        ) : posts.length === 0 ? (
          <div className="border border-dashed border-[#292F29] rounded-2xl p-10 lg:p-14 bg-[#101310] max-w-3xl">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#747D75] mb-3">No posts yet</p>
            <h2 className="font-display text-3xl tracking-[-0.03em] text-[#F5F7F3] mb-3">The blog is getting ready.</h2>
            <p className="font-body text-[#A3AAA3] leading-7 mb-6">In the meantime, explore curated collections and free resources on WebAtlas.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/collections" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B8F36B] text-[#080A09] font-medium hover:bg-[#C8FF7A] transition-colors">
                Browse collections <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/lists" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#292F29] text-[#F5F7F3] hover:border-[#3A423A] transition-colors">
                Explore resources
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {featured && !query.trim() && category === 'All' && activeTag === 'All' && (
              <Link to={`/blog/${featured.slug}`} className="group grid lg:grid-cols-[1.15fr_.85fr] gap-0 border border-[#292F29] rounded-3xl overflow-hidden bg-[#101310] hover:border-[#3A423A] transition-colors">
                <div className="min-h-[280px] lg:min-h-[420px] bg-[#171C18] overflow-hidden">
                  <img src={postImage(featured)} alt={featured.title} className="w-full h-full object-cover opacity-90 group-hover:scale-[1.01] transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-end gap-5">
                  <div className="flex flex-wrap items-center gap-3 text-[12px] font-mono text-[#A3AAA3]">
                    <span className="text-[#B8F36B]">Featured</span>
                    {featured.category && <span>{featured.category}</span>}
                    <span>{fmtDate(featured.published_at || featured.created_at)}</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl leading-[1.05] tracking-[-0.03em] text-[#F5F7F3] group-hover:text-white">{featured.title}</h2>
                  {featured.excerpt && <p className="font-body text-[#A3AAA3] leading-7 text-[16px] max-w-xl">{featured.excerpt}</p>}
                  <div className="flex items-center gap-4 text-sm text-[#A3AAA3] pt-2">
                    <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4" />{readTime(featured)}</span>
                    <span className="inline-flex items-center gap-2 text-[#F5F7F3]">Read article <ArrowRight className="w-4 h-4" /></span>
                  </div>
                </div>
              </Link>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#292F29] pb-4">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                  const active = activeTag === tag;
                  return (
                    <button key={tag} type="button" onClick={() => setActiveTag(tag)} className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${active ? 'border-[#B8F36B]/50 text-[#B8F36B] bg-[#B8F36B]/[0.06]' : 'border-[#292F29] text-[#A3AAA3] hover:text-[#F5F7F3]'}`}>
                      {tag === 'All' ? 'All topics' : tag}
                    </button>
                  );
                })}
              </div>
              <p className="font-mono text-[12px] text-[#747D75] tabular-nums">{rest.length} article{rest.length === 1 ? '' : 's'}</p>
            </div>

            {rest.length === 0 ? (
              <div className="border border-dashed border-[#292F29] rounded-2xl p-8 text-[#A3AAA3]">
                <p className="font-display text-2xl text-[#F5F7F3] mb-2">No matching articles</p>
                <p className="font-body">Try a different search or category.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {rest.map((post) => (
                  <article key={post.id || post.slug} className="group border border-[#292F29] rounded-2xl overflow-hidden bg-[#101310] hover:border-[#3A423A] transition-colors flex flex-col">
                    <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] bg-[#171C18] overflow-hidden">
                      <img src={postImage(post)} alt={post.title} className="w-full h-full object-cover opacity-90 group-hover:scale-[1.01] transition-transform duration-500" loading="lazy" />
                    </Link>
                    <div className="p-5 flex flex-col gap-4 flex-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#747D75]">
                        {post.category && <span className="text-[#A3AAA3]">{post.category}</span>}
                        <span>{fmtDate(post.published_at || post.created_at)}</span>
                      </div>
                      <div className="space-y-2 flex-1">
                        <h3 className="font-display text-[1.45rem] leading-[1.15] tracking-[-0.02em] text-[#F5F7F3]">
                          <Link to={`/blog/${post.slug}`} className="hover:text-white transition-colors">{post.title}</Link>
                        </h3>
                        {post.excerpt && <p className="font-body text-sm leading-7 text-[#A3AAA3] line-clamp-3">{post.excerpt}</p>}
                      </div>
                      <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-[#292F29]">
                        <span className="font-mono text-[11px] text-[#747D75] inline-flex items-center gap-2"><Clock className="w-3.5 h-3.5" />{readTime(post)}</span>
                        <Link to={`/blog/${post.slug}`} className="font-body text-sm text-[#F5F7F3] inline-flex items-center gap-2 hover:text-[#B8F36B] transition-colors">
                          Read <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
