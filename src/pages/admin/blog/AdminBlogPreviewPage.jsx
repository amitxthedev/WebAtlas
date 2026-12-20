import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Pencil } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import { BLOG_POSTS } from '../../../data/blogPosts';

export default function AdminBlogPreviewPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  return (
    <AdminBlogShell
      breadcrumb="Preview"
      title="Blog Post Preview"
      actions={(
        <>
          <Link to={`/admin/blogs/${post.slug}/edit`} className="inline-flex items-center gap-xs px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap">
            <Pencil className="w-4 h-4" strokeWidth={1.5} />
            <span>Edit</span>
          </Link>
          <button type="button" className="px-md py-2 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">Unpublish</button>
          <button type="button" className="px-md py-2 rounded-full bg-badge-new text-on-badge-new font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap">Delete</button>
        </>
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* Left: Reader Preview */}
        <article className="lg:col-span-8 bg-surface border border-border rounded-3xl p-lg lg:p-2xl space-y-xl">
          <div className="space-y-md">
            <div className="flex flex-wrap items-center gap-sm">
              <span className="font-mono text-mono-xs px-3 py-1 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.category}</span>
              <span className="font-mono text-mono-xs text-text-secondary">Previewing live reader layout</span>
            </div>
            <h2 className="font-display text-display-lg-mobile sm:text-headline-lg text-on-surface text-balance">
              {post.title}
            </h2>
            <p className="font-body text-body-lg text-text-secondary text-pretty">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-sm pt-sm border-t border-border">
              <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full object-cover border border-border shrink-0" />
              <div>
                <p className="font-label text-label-md text-on-surface">{post.author.name} · {post.author.role}</p>
                <p className="font-mono text-mono-xs text-text-secondary tabular-nums">{post.dateTime} · {post.readTime}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-border bg-surface-elevated aspect-[16/9]">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <div className="max-w-prose space-y-md font-body text-body-md text-text-secondary leading-relaxed">
            <p className="text-on-surface">
              Every few months, a &#34;free forever&#34; developer tool quietly moves SVG export, private repositories, or basic keyboard shortcuts behind a monthly plan. When we curate listings on WebAtlas, we test each tool with a fresh browser profile and zero payment details.
            </p>
            <h3 className="font-display text-headline-sm text-on-surface pt-sm">What &#34;Actually Free&#34; Means on WebAtlas</h3>
            <ul className="space-y-xs pl-5 list-disc">
              <li>No time-bombed 14-day trials disguised as free plans.</li>
              <li>Clean exports (SVG, JSON, Markdown) without watermarks.</li>
              <li>Clear open-source or commercial-use licensing.</li>
            </ul>
            <blockquote className="bg-background border border-border rounded-2xl p-md text-on-surface font-display text-headline-sm">
              “The best free tools don’t feel like stripped-down demos—they solve one sharp problem completely.”
            </blockquote>
          </div>
        </article>

        {/* Right: Metadata Panel */}
        <aside className="lg:col-span-4 space-y-lg lg:sticky lg:top-24">
          <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-headline-sm text-on-surface">Post Metadata</h2>
              <span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.status}</span>
            </div>

            <dl className="divide-y divide-border font-body text-body-sm">
              <div className="py-sm flex items-center justify-between gap-md">
                <dt className="text-text-secondary">Author</dt>
                <dd className="font-label text-label-md text-on-surface">{post.author.name}</dd>
              </div>
              <div className="py-sm flex items-center justify-between gap-md">
                <dt className="text-text-secondary">Category</dt>
                <dd className="font-label text-label-md text-on-surface">{post.category}</dd>
              </div>
              <div className="py-sm flex items-center justify-between gap-md">
                <dt className="text-text-secondary">Created</dt>
                <dd className="font-mono text-mono-xs text-on-surface tabular-nums">Dec 19, 2026 · 04:15 PM</dd>
              </div>
              <div className="py-sm flex items-center justify-between gap-md">
                <dt className="text-text-secondary">Published</dt>
                <dd className="font-mono text-mono-xs text-on-surface tabular-nums">{post.dateTime}</dd>
              </div>
              <div className="py-sm flex items-center justify-between gap-md">
                <dt className="text-text-secondary">Last Updated</dt>
                <dd className="font-mono text-mono-xs text-on-surface tabular-nums">{post.updated}</dd>
              </div>
              <div className="py-sm space-y-xs">
                <dt className="text-text-secondary">Slug</dt>
                <dd className="font-mono text-mono-xs text-primary break-all">/blog/{post.slug}</dd>
              </div>
              <div className="py-sm space-y-xs">
                <dt className="text-text-secondary">Tags</dt>
                <dd className="flex flex-wrap gap-xs pt-xs">
                  {post.tags.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded-full bg-background border border-border font-mono text-mono-xs text-text-secondary">#{t}</span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="pt-sm border-t border-border">
              <Link to={`/blog/${post.slug}`} className="w-full inline-flex items-center justify-center gap-xs py-2.5 rounded-full bg-background border border-border font-label text-label-md text-on-surface hover:border-primary transition-colors">
                <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                <span>Open Live Article</span>
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </AdminBlogShell>
  );
}
