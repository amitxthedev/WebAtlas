import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import SEO from '../../components/SEO';
import { api } from '../../utils/api';

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function postImage(post) {
  return post.cover_image || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=80';
}

export default function BlogListPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api('/api/blog?limit=100')
      .then((d) => { if (alive) setPosts(Array.isArray(d.items) ? d.items : []); })
      .catch(() => { if (alive) setPosts([]); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter((p) => `${p.title || ''} ${p.excerpt || ''} ${p.category || ''}`.toLowerCase().includes(q));
  }, [posts, query]);

  const [featured, ...rest] = filtered;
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
    <main className="bg-[#080A09] text-[#F5F7F3] min-h-screen">
      <SEO
        title="Blog - Free Tools Guides & Web Resources"
        description="Practical guides about free tools, AI tools, design resources, developer tools, and useful websites curated by WebAtlas."
        path="/blog"
        jsonLd={jsonLd}
      />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <header className="max-w-2xl mb-12">
          <p className="font-mono text-[12px] tracking-[0.14em] uppercase text-[#8C948C] mb-4">Blog</p>
          <h1 className="font-display text-[2.4rem] sm:text-[3.4rem] leading-[1.02] tracking-[-0.03em] text-[#F5F7F3] mb-4">
            Notes on useful tools and the web.
          </h1>
          <p className="font-body text-[17px] leading-8 text-[#A3AAA3]">
            Practical guides about free software, websites, and resources worth your time.
          </p>
        </header>

        <div className="mb-12 max-w-md">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#747D75] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="w-full bg-transparent border-0 border-b border-[#292F29] rounded-none pl-7 pr-2 py-3 font-body text-[15px] text-[#F5F7F3] placeholder:text-[#747D75] focus:outline-none focus:border-[#F5F7F3]/40"
            />
          </div>
        </div>

        {loading ? (
          <p className="font-body text-[#A3AAA3]">Loading articles...</p>
        ) : filtered.length === 0 ? (
          <div className="max-w-xl py-8">
            <h2 className="font-display text-2xl text-[#F5F7F3] mb-2">No articles found</h2>
            <p className="font-body text-[#A3AAA3] leading-7">
              {posts.length === 0 ? 'New posts will appear here soon.' : 'Try a different search.'}
            </p>
          </div>
        ) : (
          <div className="space-y-14">
            {featured && (
              <article className="grid lg:grid-cols-[1.1fr_.9fr] gap-6 lg:gap-10 pb-12 border-b border-[#292F29]">
                <Link to={`/blog/${featured.slug}`} className="block bg-[#171C18] overflow-hidden aspect-[16/10]">
                  <img src={postImage(featured)} alt={featured.title} className="w-full h-full object-cover" loading="lazy" />
                </Link>
                <div className="flex flex-col justify-center">
                  <p className="font-mono text-[12px] text-[#8C948C] mb-4">
                    {featured.category ? `${featured.category} · ` : ''}{fmtDate(featured.published_at || featured.created_at)}
                  </p>
                  <h2 className="font-display text-[2rem] sm:text-[2.6rem] leading-[1.08] tracking-[-0.03em] text-[#F5F7F3] mb-4">
                    <Link to={`/blog/${featured.slug}`} className="hover:text-[#DCE3D8] transition-colors">
                      {featured.title}
                    </Link>
                  </h2>
                  {featured.excerpt && (
                    <p className="font-body text-[17px] leading-8 text-[#A3AAA3] max-w-xl mb-5">
                      {featured.excerpt}
                    </p>
                  )}
                  <Link to={`/blog/${featured.slug}`} className="font-body text-[15px] text-[#F5F7F3] underline underline-offset-4 decoration-[#4A524A] hover:decoration-[#F5F7F3] transition-colors w-fit">
                    Read article
                  </Link>
                </div>
              </article>
            )}

            {rest.length > 0 && (
              <div className="grid md:grid-cols-2 gap-x-10 gap-y-12">
                {rest.map((post) => (
                  <article key={post.id || post.slug} className="border-t border-[#292F29] pt-6">
                    <Link to={`/blog/${post.slug}`} className="block bg-[#171C18] overflow-hidden aspect-[16/10] mb-4">
                      <img src={postImage(post)} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
                    </Link>
                    <p className="font-mono text-[12px] text-[#8C948C] mb-3">
                      {post.category ? `${post.category} · ` : ''}{fmtDate(post.published_at || post.created_at)}
                    </p>
                    <h3 className="font-display text-[1.7rem] leading-[1.15] tracking-[-0.02em] text-[#F5F7F3] mb-3">
                      <Link to={`/blog/${post.slug}`} className="hover:text-[#DCE3D8] transition-colors">
                        {post.title}
                      </Link>
                    </h3>
                    {post.excerpt && (
                      <p className="font-body text-[15px] leading-7 text-[#A3AAA3] mb-4">
                        {post.excerpt}
                      </p>
                    )}
                    <p className="font-body text-sm text-[#8C948C]">{post.read_time || '5 min read'}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
