import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BlogContent, { parseBlogContent } from '../../components/blog/BlogContent';
import SEO from '../../components/SEO';
import { api } from '../../utils/api';

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function postImage(post) {
  return post?.cover_image || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=80';
}

function slugify(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
}

export default function BlogArticlePage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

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

  useEffect(() => {
    let alive = true;
    api('/api/blog?limit=20')
      .then((d) => { if (alive) setPosts(Array.isArray(d.items) ? d.items : []); })
      .catch(() => { if (alive) setPosts([]); });
    return () => { alive = false; };
  }, []);

  const parsed = useMemo(() => parseBlogContent(post?.content || ''), [post?.content]);
  const headings = useMemo(() => (parsed.blocks || []).filter((b) => b.type === 'heading' && b.text).map((b, i) => ({ id: slugify(b.text) || `section-${i + 1}`, text: b.text })), [parsed]);
  const related = useMemo(() => posts.filter((p) => p.slug !== post?.slug).slice(0, 3), [posts, post?.slug]);

  const siteUrl = 'https://webatlas.top';
  const pageUrl = `${siteUrl}/blog/${slug || ''}`;

  if (loading) {
    return <main className="bg-[#080A09] min-h-screen"><div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-16"><p className="font-body text-[#A3AAA3]">Loading article...</p></div></main>;
  }

  if (notFound || !post) {
    return (
      <main className="bg-[#080A09] min-h-screen text-[#F5F7F3]">
        <SEO title="Post not found" description="This blog post could not be found." path={`/blog/${slug || ''}`} noindex />
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-xl">
            <p className="font-mono text-[12px] tracking-[0.14em] uppercase text-[#8C948C] mb-3">404</p>
            <h1 className="font-display text-4xl tracking-[-0.03em] mb-3">Post not found</h1>
            <p className="font-body text-[#A3AAA3] mb-6 leading-7">This article doesn’t exist or isn’t published yet.</p>
            <Link to="/blog" className="font-body text-[#F5F7F3] underline underline-offset-4 decoration-[#4A524A]">Back to blog</Link>
          </div>
        </div>
      </main>
    );
  }

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt || post.seo_description || '',
      image: post.cover_image ? [post.cover_image] : undefined,
      datePublished: post.published_at || post.created_at || undefined,
      dateModified: post.updated_at || post.published_at || post.created_at || undefined,
      author: { '@type': 'Person', name: post.author_name || 'WebAtlas Editorial' },
      publisher: { '@type': 'Organization', name: 'WebAtlas', url: siteUrl },
      mainEntityOfPage: pageUrl,
      url: pageUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
      ],
    },
  ];

  return (
    <main className="bg-[#080A09] text-[#F5F7F3] min-h-screen">
      <SEO
        title={post.seo_title || post.title}
        description={post.seo_description || post.excerpt || `Read ${post.title} on WebAtlas.`}
        path={`/blog/${post.slug}`}
        image={post.cover_image || undefined}
        type="article"
        jsonLd={jsonLd}
      />

      <article className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 font-body text-sm text-[#A3AAA3] hover:text-[#F5F7F3] transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Blog
          </Link>

          <p className="font-mono text-[12px] text-[#8C948C] mb-5">
            {post.category ? `${post.category} · ` : ''}{fmtDate(post.published_at || post.created_at)}{post.read_time ? ` · ${post.read_time}` : ''}
          </p>

          <h1 className="font-display text-[2.2rem] sm:text-[3.4rem] leading-[1.04] tracking-[-0.035em] text-[#F5F7F3] mb-5">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="font-body text-[18px] sm:text-[20px] leading-8 text-[#A3AAA3] mb-8 max-w-2xl">
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-3 text-sm text-[#A3AAA3] pb-8 mb-8 border-b border-[#292F29]">
            <span className="text-[#D7DDD5]">{post.author_name || 'WebAtlas Editorial'}</span>
            {post.author_role ? <span className="text-[#5F6760]">/</span> : null}
            {post.author_role ? <span>{post.author_role}</span> : null}
          </div>
        </div>

        {post.cover_image && (
          <div className="mb-10 lg:mb-14">
            <div className="overflow-hidden bg-[#171C18] aspect-[16/8] max-h-[620px]">
              <img src={postImage(post)} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-[minmax(0,1fr)_240px] gap-10 xl:gap-16 items-start">
          <div className="min-w-0">
            <div className="max-w-3xl">
              <BlogContent content={post.content || ''} />
            </div>

            {(post.tags || []).length > 0 && (
              <div className="max-w-3xl mt-12 pt-6 border-t border-[#292F29]">
                <p className="font-body text-sm text-[#8C948C]">
                  {(post.tags || []).map((t) => `#${t}`).join('  ')}
                </p>
              </div>
            )}
          </div>

          {headings.length > 0 && (
            <aside className="lg:sticky lg:top-24">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#8C948C] mb-4">On this page</p>
              <nav className="space-y-3">
                {headings.map((h) => (
                  <a key={h.id} href={`#${h.id}`} className="block font-body text-sm leading-6 text-[#A3AAA3] hover:text-[#F5F7F3] transition-colors">
                    {h.text}
                  </a>
                ))}
              </nav>
            </aside>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-[#292F29]">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl sm:text-3xl tracking-[-0.02em]">More from the blog</h2>
              <Link to="/blog" className="font-body text-sm text-[#A3AAA3] hover:text-[#F5F7F3] transition-colors">All articles</Link>
            </div>
            <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
              {related.map((p) => (
                <article key={p.id || p.slug}>
                  <Link to={`/blog/${p.slug}`} className="block bg-[#171C18] overflow-hidden aspect-[16/10] mb-4">
                    <img src={postImage(p)} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                  </Link>
                  <p className="font-mono text-[12px] text-[#8C948C] mb-2">
                    {p.category ? `${p.category} · ` : ''}{fmtDate(p.published_at || p.created_at)}
                  </p>
                  <h3 className="font-display text-[1.35rem] leading-[1.2] tracking-[-0.02em] text-[#F5F7F3]">
                    <Link to={`/blog/${p.slug}`} className="hover:text-[#DCE3D8] transition-colors">{p.title}</Link>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
