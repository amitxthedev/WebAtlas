import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Link2 } from 'lucide-react';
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
  const [copied, setCopied] = useState(false);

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

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* ignore */ }
  };

  if (loading) {
    return <main className="bg-[#080A09] min-h-screen"><div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16"><div className="border border-dashed border-[#292F29] rounded-2xl p-8 text-[#A3AAA3] font-mono text-sm">Loading article...</div></div></main>;
  }

  if (notFound || !post) {
    return (
      <main className="bg-[#080A09] min-h-screen text-[#F5F7F3]">
        <SEO title="Post not found" description="This blog post could not be found." path={`/blog/${slug || ''}`} noindex />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="border border-[#292F29] rounded-2xl p-10 max-w-2xl bg-[#101310]">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#747D75] mb-3">404</p>
            <h1 className="font-display text-4xl tracking-[-0.03em] mb-3">Post not found</h1>
            <p className="font-body text-[#A3AAA3] mb-6">This article doesn’t exist or isn’t published yet.</p>
            <Link to="/blog" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B8F36B] text-[#080A09] font-medium">Back to blog</Link>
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
    <main className="bg-[#080A09] text-[#F5F7F3]">
      <SEO
        title={post.seo_title || post.title}
        description={post.seo_description || post.excerpt || `Read ${post.title} on WebAtlas.`}
        path={`/blog/${post.slug}`}
        image={post.cover_image || undefined}
        type="article"
        jsonLd={jsonLd}
      />

      <article>
        <header className="border-b border-dashed border-[#292F29]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
            <div className="max-w-4xl space-y-6">
              <Link to="/blog" className="inline-flex items-center gap-2 font-body text-sm text-[#A3AAA3] hover:text-[#F5F7F3] transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to blog
              </Link>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] text-[#A3AAA3]">
                {post.category && <span className="text-[#B8F36B]">{post.category}</span>}
                <span>{fmtDate(post.published_at || post.created_at)}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{post.read_time || '5 min read'}</span>
              </div>
              <h1 className="font-display text-[clamp(2rem,5vw,4rem)] leading-[0.98] tracking-[-0.04em] text-[#F5F7F3] max-w-4xl">
                {post.title}
              </h1>
              {post.excerpt && <p className="font-body text-lg sm:text-xl leading-8 text-[#A3AAA3] max-w-3xl">{post.excerpt}</p>}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3">
                  {post.author_avatar ? (
                    <img src={post.author_avatar} alt={post.author_name || 'Author'} className="w-10 h-10 rounded-full object-cover border border-[#292F29]" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#171C18] border border-[#292F29] flex items-center justify-center font-mono text-xs text-[#A3AAA3]">
                      {(post.author_name || 'W').slice(0, 1)}
                    </div>
                  )}
                  <div>
                    <p className="font-body text-sm text-[#F5F7F3]">{post.author_name || 'WebAtlas Editorial'}</p>
                    <p className="font-mono text-[11px] text-[#747D75]">{post.author_role || 'WebAtlas'}</p>
                  </div>
                </div>
                <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#292F29] text-sm text-[#A3AAA3] hover:text-[#F5F7F3] hover:border-[#3A423A] transition-colors">
                  <Link2 className="w-4 h-4" /> {copied ? 'Copied' : 'Copy link'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {post.cover_image && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-10">
            <div className="rounded-3xl overflow-hidden border border-[#292F29] bg-[#171C18] aspect-[16/7] max-h-[620px]">
              <img src={postImage(post)} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </div>
        )}

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_280px] gap-10 xl:gap-16 items-start">
            <div className="min-w-0">
              <div className="max-w-3xl">
                <BlogContent content={post.content || ''} />
              </div>

              <div className="max-w-3xl mt-12 pt-8 border-t border-dashed border-[#292F29] space-y-6">
                <div className="flex flex-wrap gap-2">
                  {(post.tags || []).length ? post.tags.map((t) => (
                    <span key={t} className="px-3 py-1.5 rounded-full border border-[#292F29] font-mono text-[11px] text-[#A3AAA3]">#{t}</span>
                  )) : null}
                </div>
                <div className="bg-[#101310] border border-[#292F29] rounded-2xl p-6">
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#747D75] mb-2">About WebAtlas</p>
                  <p className="font-body text-[#A3AAA3] leading-7">WebAtlas is a curated directory of useful websites, free tools, and resources. We publish practical guides to help people find the right tool without wasting time.</p>
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 space-y-6">
              {headings.length > 0 && (
                <div className="border border-[#292F29] rounded-2xl p-5 bg-[#101310]">
                  <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#747D75] mb-4">In this article</p>
                  <nav className="space-y-2">
                    {headings.map((h) => (
                      <a key={h.id} href={`#${h.id}`} className="block font-body text-sm text-[#A3AAA3] hover:text-[#F5F7F3] leading-6 transition-colors">
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              <div className="border border-[#292F29] rounded-2xl p-5 bg-[#101310]">
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#747D75] mb-3">Explore more</p>
                <div className="space-y-3">
                  <Link to="/collections" className="block font-body text-sm text-[#F5F7F3] hover:text-[#B8F36B] transition-colors">Curated collections</Link>
                  <Link to="/lists" className="block font-body text-sm text-[#F5F7F3] hover:text-[#B8F36B] transition-colors">All free resources</Link>
                  <Link to="/categories/ai-tools" className="block font-body text-sm text-[#F5F7F3] hover:text-[#B8F36B] transition-colors">Free AI tools</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-dashed border-[#292F29]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#747D75] mb-2">More to read</p>
                <h2 className="font-display text-3xl tracking-[-0.03em]">More articles</h2>
              </div>
              <Link to="/blog" className="font-body text-sm text-[#A3AAA3] hover:text-[#F5F7F3] inline-flex items-center gap-2">View all <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.id || p.slug} to={`/blog/${p.slug}`} className="group border border-[#292F29] rounded-2xl overflow-hidden bg-[#101310] hover:border-[#3A423A] transition-colors">
                  <div className="aspect-[16/10] bg-[#171C18] overflow-hidden">
                    <img src={postImage(p)} alt={p.title} className="w-full h-full object-cover opacity-90 group-hover:scale-[1.01] transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="font-mono text-[11px] text-[#747D75]">{p.category || 'Blog'} · {fmtDate(p.published_at || p.created_at)}</p>
                    <h3 className="font-display text-xl leading-[1.2] tracking-[-0.02em] text-[#F5F7F3] group-hover:text-white">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
