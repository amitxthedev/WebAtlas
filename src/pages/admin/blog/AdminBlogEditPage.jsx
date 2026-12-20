import { Link, useParams } from 'react-router-dom';
import { Eye } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import { BLOG_POSTS } from '../../../data/blogPosts';

export default function AdminBlogEditPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  return (
    <AdminBlogShell
      breadcrumb="Edit Post"
      title={`Edit: ${post.title.length > 42 ? post.title.slice(0, 42) + '…' : post.title}`}
      actions={(
        <>
          <span className="hidden xl:inline font-mono text-mono-xs text-text-secondary tabular-nums mr-xs">Last updated {post.updated}</span>
          <Link to={`/admin/blogs/${post.slug}`} className="hidden sm:inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-background font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">
            <Eye className="w-4 h-4" strokeWidth={1.5} />
            <span>Preview</span>
          </Link>
          <button type="button" className="px-md py-2 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface hover:border-badge-new transition-colors whitespace-nowrap">Unpublish</button>
          <button type="button" className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap">Update Post</button>
        </>
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        {/* Left Column: Prefilled Editor */}
        <div className="lg:col-span-8 space-y-lg">
          <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
            <div className="space-y-xs">
              <label htmlFor="edit-title" className="block font-label text-label-md text-on-surface">Post Title</label>
              <input id="edit-title" type="text" defaultValue={post.title} className="w-full bg-background border border-border rounded-xl px-md py-2.5 font-display text-headline-sm text-on-surface focus:border-primary focus:ring-0" />
            </div>
            <div className="space-y-xs">
              <label htmlFor="edit-slug" className="block font-label text-label-md text-on-surface">URL Slug</label>
              <div className="flex items-center bg-background border border-border rounded-xl overflow-hidden focus-within:border-primary">
                <span className="px-md py-2 font-mono text-mono-xs text-text-secondary bg-surface-elevated border-r border-border">/blog/</span>
                <input id="edit-slug" type="text" defaultValue={post.slug} className="flex-1 bg-transparent border-0 px-md py-2 font-mono text-mono-xs text-on-surface focus:ring-0" />
              </div>
            </div>
            <div className="space-y-xs">
              <label htmlFor="edit-excerpt" className="block font-label text-label-md text-on-surface">Subtitle / Excerpt</label>
              <textarea id="edit-excerpt" rows={2} defaultValue={post.excerpt} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" />
            </div>
          </section>

          <section className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-lg py-sm border-b border-border bg-surface-elevated flex flex-wrap items-center gap-xs">
              <span className="font-mono text-mono-xs text-text-secondary mr-xs">Insert:</span>
              {['Paragraph','Heading','Image','Quote','Table','Callout'].map((t) => (
                <button key={t} type="button" className="px-2.5 py-1 rounded-lg bg-surface border border-border font-label text-label-md text-on-surface hover:border-primary">{t}</button>
              ))}
              <button type="button" className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-surface border border-primary/40 font-label text-label-md text-primary hover:border-primary"><span>Link</span></button>
              <button type="button" className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-surface border border-primary/40 font-label text-label-md text-primary hover:border-primary"><span>Logo + Link</span></button>
            </div>
            <div className="p-lg space-y-md">
              <div className="bg-background border border-border rounded-xl p-md space-y-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-xs text-primary uppercase">Heading H2</span>
                  <span className="font-mono text-mono-xs text-text-secondary">Block 1</span>
                </div>
                <input type="text" defaultValue="What we check before listing a free tool" className="w-full bg-transparent border-0 p-0 font-display text-headline-sm text-on-surface focus:ring-0" />
              </div>
              <div className="bg-background border border-border rounded-xl p-md space-y-sm">
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-mono text-mono-xs text-text-secondary uppercase">Paragraph · Inline Logos &amp; Links</span>
                  <div className="flex items-center gap-xs">
                    <button type="button" className="px-2 py-0.5 rounded bg-surface border border-border font-mono text-mono-xs text-text-secondary hover:text-on-surface hover:border-primary">+ Add Logo</button>
                    <button type="button" className="px-2 py-0.5 rounded bg-surface border border-border font-mono text-mono-xs text-text-secondary hover:text-on-surface hover:border-primary">+ Add Link</button>
                  </div>
                </div>
                <textarea rows={3} className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface focus:ring-0" defaultValue={"Every few months, a \"free forever\" developer tool quietly moves SVG export, private repos, or basic keyboard shortcuts behind a monthly plan. Tools like [Excalidraw] and [tldraw] keep local boards free."} />
                <div className="pt-xs border-t border-border/60 flex flex-wrap items-center gap-xs">
                  <span className="font-mono text-mono-xs text-text-secondary">Attached inline:</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-surface border border-border font-label text-label-md text-on-surface"><span className="w-4 h-4 rounded-sm bg-surface-elevated border border-border inline-flex items-center justify-center text-[9px] text-primary">E</span><span>Excalidraw</span><span className="font-mono text-mono-xs text-primary">↗</span></span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-surface border border-border font-label text-label-md text-on-surface"><span className="w-4 h-4 rounded-sm bg-surface-elevated border border-border inline-flex items-center justify-center text-[9px] text-primary">t</span><span>tldraw</span><span className="font-mono text-mono-xs text-primary">↗</span></span>
                </div>
              </div>
              <div className="bg-background border border-border rounded-xl p-md space-y-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-xs text-text-secondary uppercase">Comparison Table</span>
                  <span className="font-mono text-mono-xs text-text-secondary">Block 3 · 4 rows</span>
                </div>
                <p className="font-mono text-mono-xs text-text-secondary">Excalidraw (MIT) · Val Town (100k req/mo) · tldraw (Open Source) · Fontshare (Free Commercial)</p>
              </div>
            </div>
          </section>

          {/* Revision History */}
          <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-headline-sm text-on-surface">Revision History</h2>
              <span className="font-mono text-mono-xs text-text-secondary">3 saved revisions</span>
            </div>
            <div className="divide-y divide-border font-body text-body-sm">
              <div className="py-sm flex items-center justify-between gap-md">
                <div>
                  <p className="font-label text-label-md text-on-surface">Updated comparison table and added Val Town limits</p>
                  <p className="font-mono text-mono-xs text-text-secondary tabular-nums">{post.updated} · {post.author.name}</p>
                </div>
                <span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">Current</span>
              </div>
              <div className="py-sm flex items-center justify-between gap-md">
                <div>
                  <p className="font-label text-label-md text-on-surface">Published initial article</p>
                  <p className="font-mono text-mono-xs text-text-secondary tabular-nums">{post.dateTime} · {post.author.name}</p>
                </div>
                <button type="button" className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface">Restore</button>
              </div>
              <div className="py-sm flex items-center justify-between gap-md">
                <div>
                  <p className="font-label text-label-md text-on-surface">Drafted outline &amp; key takeaways</p>
                  <p className="font-mono text-mono-xs text-text-secondary tabular-nums">Dec 19, 2026 · 04:15 PM · Maya Lin</p>
                </div>
                <button type="button" className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface">Restore</button>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Prefilled Settings */}
        <aside className="lg:col-span-4 space-y-lg">
          <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-headline-sm text-on-surface">Publishing</h2>
              <span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.status}</span>
            </div>
            <div className="space-y-sm">
              <div>
                <label htmlFor="edit-status" className="block font-label text-label-md text-text-secondary mb-1">Status</label>
                <select id="edit-status" defaultValue={post.status} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0">
                  <option>Published</option>
                  <option>Draft</option>
                  <option>Scheduled</option>
                </select>
              </div>
              <div>
                <label htmlFor="edit-date" className="block font-label text-label-md text-text-secondary mb-1">Publish Date &amp; Time</label>
                <input id="edit-date" type="datetime-local" defaultValue="2026-12-20T10:30" className="w-full bg-background border border-border rounded-xl px-md py-2 font-mono text-mono-xs text-on-surface focus:border-primary focus:ring-0" />
              </div>
              <div>
                <label htmlFor="edit-author" className="block font-label text-label-md text-text-secondary mb-1">Author</label>
                <select id="edit-author" defaultValue={`${post.author.name} (${post.author.role})`} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0">
                  <option>Amit Raj (Founder, WebAtlas)</option>
                  <option>Maya Lin (Lead Curator)</option>
                  <option>Daniel Park (Editor)</option>
                </select>
              </div>
            </div>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
            <h2 className="font-display text-headline-sm text-on-surface">Organization</h2>
            <div className="space-y-sm">
              <div>
                <label htmlFor="edit-category" className="block font-label text-label-md text-text-secondary mb-1">Category</label>
                <select id="edit-category" defaultValue={post.category} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0">
                  <option>Developer</option>
                  <option>Design</option>
                  <option>Productivity</option>
                  <option>Indie Web</option>
                </select>
              </div>
              <div>
                <label htmlFor="edit-tags" className="block font-label text-label-md text-text-secondary mb-1">Tags</label>
                <input id="edit-tags" type="text" defaultValue={post.tags.join(', ')} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" />
              </div>
              <div>
                <span className="block font-label text-label-md text-text-secondary mb-1">Featured Image</span>
                <div className="rounded-xl overflow-hidden border border-border bg-background">
                  <img src={post.image} alt="Featured cover" className="w-full aspect-[16/9] object-cover" />
                  <div className="p-sm flex items-center justify-between">
                    <span className="font-mono text-mono-xs text-text-secondary truncate">{post.slug}.jpg</span>
                    <button type="button" className="font-label text-label-md text-primary hover:underline">Replace</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
            <h2 className="font-display text-headline-sm text-on-surface">SEO &amp; Social</h2>
            <div className="space-y-sm">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="edit-seo-title" className="font-label text-label-md text-text-secondary">SEO Title</label>
                  <span className="font-mono text-mono-xs text-primary tabular-nums">{Math.min(post.title.length + 15, 60)} / 60</span>
                </div>
                <input id="edit-seo-title" type="text" defaultValue={`${post.title} | WebAtlas Blog`} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="edit-seo-desc" className="font-label text-label-md text-text-secondary">Meta Description</label>
                  <span className="font-mono text-mono-xs text-primary tabular-nums">{Math.min(post.excerpt.length, 160)} / 160</span>
                </div>
                <textarea id="edit-seo-desc" rows={3} defaultValue={post.excerpt} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" />
              </div>
            </div>
          </section>
        </aside>
      </div>
    </AdminBlogShell>
  );
}
