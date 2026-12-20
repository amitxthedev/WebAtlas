import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Pencil } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import { api } from '../../../utils/api';

const fmt = (v) => { if (!v) return '—'; const d=new Date(v); return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}); };

export default function AdminBlogPreviewPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api(`/api/admin/blogs/by-slug/${encodeURIComponent(slug)}`)
      .then((d) => { if (alive) setPost(d.item || null); })
      .catch((e) => { if (alive) setError(e.message || 'Failed to load'); });
    return () => { alive = false; };
  }, [slug]);

  return (
    <AdminBlogShell breadcrumb="Preview" title="Blog Post Preview" actions={post ? (
      <>
        <Link to={`/admin/blogs/${post.slug}/edit`} className="inline-flex items-center gap-xs px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap"><Pencil className="w-4 h-4" strokeWidth={1.5} /><span>Edit</span></Link>
      </>
    ) : null}>
      {error && <div className="bg-badge-new/10 border border-badge-new/30 text-badge-new rounded-xl px-md py-sm font-body text-body-sm">{error}</div>}
      {!post && !error && <div className="bg-surface border border-border rounded-2xl p-lg font-mono text-mono-xs text-text-secondary">Loading...</div>}
      {post && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <article className="lg:col-span-8 bg-surface border border-border rounded-3xl p-lg lg:p-2xl space-y-xl">
            <div className="space-y-md">
              <div className="flex flex-wrap items-center gap-sm">
                {post.category && <span className="font-mono text-mono-xs px-3 py-1 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.category}</span>}
                <span className="font-mono text-mono-xs text-text-secondary">Admin preview</span>
              </div>
              <h2 className="font-display text-display-lg-mobile sm:text-headline-lg text-on-surface text-balance">{post.title}</h2>
              {post.excerpt && <p className="font-body text-body-lg text-text-secondary text-pretty">{post.excerpt}</p>}
              <div className="flex items-center gap-sm pt-sm border-t border-border">
                {post.author_avatar ? <img src={post.author_avatar} alt={post.author_name || 'Author'} className="w-10 h-10 rounded-full object-cover border border-border shrink-0" /> : <div className="w-10 h-10 rounded-full bg-surface-elevated border border-border shrink-0" />}
                <div>
                  <p className="font-label text-label-md text-on-surface">{post.author_name || 'WebAtlas'}{post.author_role ? ` · ${post.author_role}` : ''}</p>
                  <p className="font-mono text-mono-xs text-text-secondary tabular-nums">{fmt(post.published_at || post.created_at)}{post.read_time ? ` · ${post.read_time}` : ''}</p>
                </div>
              </div>
            </div>
            {post.cover_image && <div className="rounded-2xl overflow-hidden border border-border bg-surface-elevated aspect-[16/9]"><img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" /></div>}
            <div className="max-w-prose space-y-md font-body text-body-md text-text-secondary leading-relaxed">
              {String(post.content || '').split(/\n{2,}/).map(s=>s.trim()).filter(Boolean).map((block, i) => <p key={i} className="whitespace-pre-line">{block}</p>)}
              {!post.content && post.excerpt && <p>{post.excerpt}</p>}
              {!post.content && !post.excerpt && <p className="font-mono text-mono-xs text-text-secondary">No content yet.</p>}
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-lg lg:sticky lg:top-24">
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <div className="flex items-center justify-between"><h2 className="font-display text-headline-sm text-on-surface">Post Metadata</h2><span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.status}</span></div>
              <dl className="divide-y divide-border font-body text-body-sm">
                <div className="py-sm flex items-center justify-between gap-md"><dt className="text-text-secondary">Author</dt><dd className="font-label text-label-md text-on-surface">{post.author_name || '—'}</dd></div>
                <div className="py-sm flex items-center justify-between gap-md"><dt className="text-text-secondary">Category</dt><dd className="font-label text-label-md text-on-surface">{post.category || '—'}</dd></div>
                <div className="py-sm flex items-center justify-between gap-md"><dt className="text-text-secondary">Published</dt><dd className="font-mono text-mono-xs text-on-surface tabular-nums">{fmt(post.published_at)}</dd></div>
                <div className="py-sm flex items-center justify-between gap-md"><dt className="text-text-secondary">Updated</dt><dd className="font-mono text-mono-xs text-on-surface tabular-nums">{fmt(post.updated_at)}</dd></div>
                <div className="py-sm space-y-xs"><dt className="text-text-secondary">Slug</dt><dd className="font-mono text-mono-xs text-primary break-all">/blog/{post.slug}</dd></div>
                <div className="py-sm space-y-xs"><dt className="text-text-secondary">Tags</dt><dd className="flex flex-wrap gap-xs pt-xs">{(post.tags||[]).length ? post.tags.map((t)=><span key={t} className="px-2.5 py-0.5 rounded-full bg-background border border-border font-mono text-mono-xs text-text-secondary">#{t}</span>) : <span className="font-mono text-mono-xs text-text-secondary">—</span>}</dd></div>
              </dl>
              {post.status === 'published' && <div className="pt-sm border-t border-border"><Link to={`/blog/${post.slug}`} className="w-full inline-flex items-center justify-center gap-xs py-2.5 rounded-full bg-background border border-border font-label text-label-md text-on-surface hover:border-primary transition-colors"><ExternalLink className="w-4 h-4" strokeWidth={1.5} /><span>Open Live Article</span></Link></div>}
            </section>
          </aside>
        </div>
      )}
    </AdminBlogShell>
  );
}
