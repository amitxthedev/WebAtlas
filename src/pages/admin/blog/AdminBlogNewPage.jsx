import { Link } from 'react-router-dom';
import { Eye, ImagePlus, Link as LinkIcon, Sparkles } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';

export default function AdminBlogNewPage() {
  return (
    <AdminBlogShell
      breadcrumb="New Blog Post"
      title="Create Blog Post"
      actions={(
        <>
          <Link to="/admin/blogs/best-free-developer-tools-2026" className="hidden sm:inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-surface font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">
            <Eye className="w-4 h-4" strokeWidth={1.5} />
            <span>Preview</span>
          </Link>
          <button type="button" className="hidden sm:inline-flex px-md py-2 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">Save Draft</button>
          <button type="button" className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap">Publish</button>
        </>
      )}
    >
      <div className="space-y-md">
        {/* Mobile Secondary Actions */}
        <div className="flex sm:hidden flex-wrap items-center gap-xs">
          <Link to="/admin/blogs/best-free-developer-tools-2026" className="inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface font-label text-label-md text-on-surface">
            <Eye className="w-4 h-4" strokeWidth={1.5} />
            <span>Preview</span>
          </Link>
          <button type="button" className="px-md py-1.5 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface">Save Draft</button>
          <button type="button" className="px-md py-1.5 rounded-full border border-border bg-surface font-label text-label-md text-verified">Schedule</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">

          {/* Left Column: Main Editor */}
          <div className="lg:col-span-8 space-y-lg">
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <div className="space-y-xs">
                <label htmlFor="post-title" className="block font-label text-label-md text-on-surface">Post Title</label>
                <input id="post-title" type="text" placeholder="e.g. Best Free Developer Tools in 2026: What’s Actually Free" className="w-full bg-background border border-border rounded-xl px-md py-2.5 font-display text-headline-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
                <p className="font-mono text-mono-xs text-text-secondary">Keep titles clear and specific (50–70 characters recommended).</p>
              </div>

              <div className="space-y-xs">
                <label htmlFor="post-slug" className="block font-label text-label-md text-on-surface">URL Slug</label>
                <div className="flex items-center bg-background border border-border rounded-xl overflow-hidden focus-within:border-primary">
                  <span className="px-md py-2 font-mono text-mono-xs text-text-secondary bg-surface-elevated border-r border-border">/blog/</span>
                  <input id="post-slug" type="text" placeholder="best-free-developer-tools-2026" className="flex-1 bg-transparent border-0 px-md py-2 font-mono text-mono-xs text-on-surface placeholder:text-text-secondary focus:ring-0" />
                </div>
                <p className="font-mono text-mono-xs text-text-secondary">Use lowercase letters, numbers, and hyphens only.</p>
              </div>

              <div className="space-y-xs">
                <label htmlFor="post-excerpt" className="block font-label text-label-md text-on-surface">Subtitle / Excerpt</label>
                <textarea id="post-excerpt" rows={2} placeholder="Write a 1–2 sentence summary that tells readers what they will learn..." className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
              </div>
            </section>

            {/* Content Blocks Editor */}
            <section className="bg-surface border border-border rounded-2xl overflow-hidden">
              <div className="px-lg py-sm border-b border-border bg-surface-elevated flex flex-wrap items-center gap-xs">
                <span className="font-mono text-mono-xs text-text-secondary mr-xs">Insert:</span>
                {['Paragraph','Heading','Image','Quote','Table','Callout'].map((t) => (
                  <button key={t} type="button" className="px-2.5 py-1 rounded-lg bg-surface border border-border font-label text-label-md text-on-surface hover:border-primary">{t}</button>
                ))}
                <button type="button" className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-surface border border-primary/40 font-label text-label-md text-primary hover:border-primary">
                  <LinkIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Link</span>
                </button>
                <button type="button" className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-surface border border-primary/40 font-label text-label-md text-primary hover:border-primary">
                  <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Logo + Link</span>
                </button>
              </div>

              <div className="p-lg space-y-md">
                <div className="bg-background border border-border rounded-xl p-md space-y-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-xs text-primary uppercase">Heading H2</span>
                    <span className="font-mono text-mono-xs text-text-secondary">Block 1</span>
                  </div>
                  <input type="text" placeholder="Section heading..." defaultValue="What we check before listing a free tool" className="w-full bg-transparent border-0 p-0 font-display text-headline-sm text-on-surface focus:ring-0" />
                </div>

                <div className="bg-background border border-border rounded-xl p-md space-y-sm">
                  <div className="flex items-center justify-between gap-sm">
                    <span className="font-mono text-mono-xs text-text-secondary uppercase">Paragraph · Inline Logos &amp; Links</span>
                    <div className="flex items-center gap-xs">
                      <button type="button" className="px-2 py-0.5 rounded bg-surface border border-border font-mono text-mono-xs text-text-secondary hover:text-on-surface hover:border-primary">+ Add Logo</button>
                      <button type="button" className="px-2 py-0.5 rounded bg-surface border border-border font-mono text-mono-xs text-text-secondary hover:text-on-surface hover:border-primary">+ Add Link</button>
                    </div>
                  </div>
                  <textarea rows={3} className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface focus:ring-0" placeholder="Start writing your guide in a clear, human voice..." defaultValue={"Every few months, a popular free developer tool quietly moves exports behind a paid tier. Tools like [Excalidraw] and [tldraw] keep local boards free."} />
                  <div className="pt-xs border-t border-border/60 flex flex-wrap items-center gap-xs">
                    <span className="font-mono text-mono-xs text-text-secondary">Attached inline:</span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-surface border border-border font-label text-label-md text-on-surface">
                      <span className="w-4 h-4 rounded-sm bg-surface-elevated border border-border inline-flex items-center justify-center text-[9px] text-primary">E</span>
                      <span>Excalidraw</span>
                      <span className="font-mono text-mono-xs text-primary">↗</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-surface border border-border font-label text-label-md text-on-surface">
                      <span className="w-4 h-4 rounded-sm bg-surface-elevated border border-border inline-flex items-center justify-center text-[9px] text-primary">t</span>
                      <span>tldraw</span>
                      <span className="font-mono text-mono-xs text-primary">↗</span>
                    </span>
                  </div>
                </div>

                <div className="bg-accent-surface border border-border rounded-xl p-md space-y-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-xs text-primary uppercase">Tip Callout</span>
                    <span className="font-mono text-mono-xs text-text-secondary">Block 3</span>
                  </div>
                  <input type="text" defaultValue="Always check whether a tool supports JSON or Markdown export before adopting it." className="w-full bg-transparent border-0 p-0 font-body text-body-sm text-on-surface focus:ring-0" />
                </div>

                <div className="border border-dashed border-border rounded-xl p-lg text-center space-y-xs">
                  <p className="font-label text-label-md text-on-surface">Add another block or drop an image here</p>
                  <p className="font-mono text-mono-xs text-text-secondary">Supports JPG, PNG, WebP up to 4MB · Markdown shortcuts enabled</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Publishing & Metadata Settings */}
          <aside className="lg:col-span-4 space-y-lg">
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <h2 className="font-display text-headline-sm text-on-surface">Publishing</h2>
              <div className="space-y-sm">
                <div>
                  <label htmlFor="post-status" className="block font-label text-label-md text-text-secondary mb-1">Status</label>
                  <select id="post-status" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0">
                    <option>Draft</option>
                    <option>Published</option>
                    <option>Scheduled</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="publish-date" className="block font-label text-label-md text-text-secondary mb-1">Publish Date &amp; Time</label>
                  <input id="publish-date" type="datetime-local" defaultValue="2026-12-20T10:30" className="w-full bg-background border border-border rounded-xl px-md py-2 font-mono text-mono-xs text-on-surface focus:border-primary focus:ring-0" />
                </div>
                <div>
                  <label htmlFor="post-author" className="block font-label text-label-md text-text-secondary mb-1">Author</label>
                  <select id="post-author" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0">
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
                  <label htmlFor="post-category" className="block font-label text-label-md text-text-secondary mb-1">Category</label>
                  <select id="post-category" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0">
                    <option>Developer</option>
                    <option>Design</option>
                    <option>Productivity</option>
                    <option>Indie Web</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="post-tags" className="block font-label text-label-md text-text-secondary mb-1">Tags</label>
                  <input id="post-tags" type="text" placeholder="free-tier, open-source, comparison" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
                  <p className="font-mono text-mono-xs text-text-secondary mt-1">Separate tags with commas (max 5).</p>
                </div>
                <div>
                  <span className="block font-label text-label-md text-text-secondary mb-1">Featured Image</span>
                  <div className="border border-dashed border-border rounded-xl p-md text-center bg-background space-y-xs">
                    <ImagePlus className="w-5 h-5 text-text-secondary mx-auto" strokeWidth={1.5} />
                    <p className="font-label text-label-md text-on-surface">Upload cover image</p>
                    <p className="font-mono text-mono-xs text-text-secondary">Recommended: 16:9 (1600×900)</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <h2 className="font-display text-headline-sm text-on-surface">SEO &amp; Social</h2>
              <div className="space-y-sm">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="seo-title" className="font-label text-label-md text-text-secondary">SEO Title</label>
                    <span className="font-mono text-mono-xs text-text-secondary tabular-nums">0 / 60</span>
                  </div>
                  <input id="seo-title" type="text" placeholder="Best Free Developer Tools in 2026 | WebAtlas" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="seo-desc" className="font-label text-label-md text-text-secondary">Meta Description</label>
                    <span className="font-mono text-mono-xs text-text-secondary tabular-nums">0 / 160</span>
                  </div>
                  <textarea id="seo-desc" rows={3} placeholder="Honest comparison of free developer utilities in 2026..." className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
                </div>
              </div>
            </section>
          </aside>

        </div>
      </div>
    </AdminBlogShell>
  );
}
