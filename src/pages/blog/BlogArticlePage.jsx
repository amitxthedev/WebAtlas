import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, Eye, Info } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogPosts';

const FEATURED = BLOG_POSTS[0];

export default function BlogArticlePage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || FEATURED;
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug && p.status === 'Published').slice(0, 3);

  return (
    <main className="bg-surface">
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl py-xl lg:py-2xl">
          <div className="flex flex-col lg:flex-row items-start gap-lg xl:gap-xl">

            {/* Left Fixed/Sticky Sidebar: Table of Contents */}
            <aside aria-label="Article outline" className="w-full lg:w-52 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">
              <Link to="/blog" className="inline-flex items-center gap-xs font-label text-label-md text-text-secondary hover:text-primary transition-colors">
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>All Blog Posts</span>
              </Link>

              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">On This Page</h2>
                <nav aria-label="Table of contents" className="flex flex-col border-l border-border/60 font-body text-body-sm">
                  <a href="#actually-free" className="-ml-px pl-sm py-1.5 border-l-2 border-primary text-on-background">What we check first</a>
                  <a href="#comparison" className="-ml-px pl-sm py-1.5 border-l-2 border-transparent text-text-secondary hover:text-on-background hover:border-border transition-colors">2026 Free Tier Comparison</a>
                  <a href="#local-check" className="-ml-px pl-sm py-1.5 border-l-2 border-transparent text-text-secondary hover:text-on-background hover:border-border transition-colors">Keeping your files portable</a>
                  <a href="#takeaways" className="-ml-px pl-sm py-1.5 border-l-2 border-transparent text-text-secondary hover:text-on-background hover:border-border transition-colors">Browse the full list</a>
                </nav>
              </section>
            </aside>

            {/* Center Article Column */}
            <article className="flex-1 min-w-0 space-y-xl">

              {/* Article Header */}
              <header className="max-w-3xl space-y-lg">
                <div className="flex flex-wrap items-center gap-sm">
                  <span className="font-mono text-mono-xs px-3 py-1 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.category}</span>
                  <span className="font-mono text-mono-xs text-text-secondary">Tool Comparison</span>
                </div>

                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-on-background text-balance">
                  {post.title}
                </h1>

                <p className="font-body text-body-lg text-text-secondary text-pretty">
                  {post.excerpt}
                </p>

                {/* Author Block */}
                <div className="pt-md border-t border-border flex flex-wrap items-center justify-between gap-md">
                  <div className="flex items-center gap-sm">
                    <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full object-cover border border-border shrink-0" />
                    <div>
                      <div className="flex items-center gap-xs">
                        <span className="font-label text-label-lg text-on-background">{post.author.name}</span>
                        <span className="font-mono text-mono-xs px-2 py-0.5 rounded-full bg-surface border border-border text-text-secondary">{post.author.role}</span>
                      </div>
                      <p className="font-mono text-mono-xs text-text-secondary tabular-nums mt-0.5">
                        {post.date} · {post.readTime}
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">
                    <Eye className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    <span>{post.views === '—' ? '0 views' : post.views.replace(' views','').replace('k','820').includes('.') ? post.views : post.views}</span>
                  </div>
                </div>
              </header>

              {/* Wide Cover Image */}
              <figure className="space-y-xs">
                <div className="rounded-3xl overflow-hidden border border-border bg-surface-elevated aspect-[16/9]">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <figcaption className="font-mono text-mono-xs text-text-secondary text-center">
                  Testing local-first utilities and open-source web tools on a clean browser profile.
                </figcaption>
              </figure>

              {/* Article Body (Readable Line Length) */}
              <div className="max-w-prose mx-auto space-y-lg text-on-background">
                <p className="font-body text-body-lg text-on-background leading-relaxed text-pretty">
                  Every few months, a &#34;free forever&#34; developer tool quietly moves SVG export, private repos, or basic keyboard shortcuts behind a monthly plan. Whenever we review tools for WebAtlas, I open a fresh browser profile with no credit card attached and see how far the free tier actually goes.
                </p>

                <h2 id="actually-free" className="font-display text-headline-md text-on-background pt-md text-balance">
                  What we check before listing a free tool
                </h2>

                <p className="font-body text-body-md text-text-secondary leading-relaxed text-pretty">
                  Most free tiers fall apart on day two once you try to get your own work back out. Here are the three things we look at first:
                </p>

                <ul className="space-y-xs pl-5 list-disc font-body text-body-md text-text-secondary">
                  <li><strong className="text-on-background font-medium">No 14-day surprises:</strong> Core workflows should still work a month later without nag screens.</li>
                  <li><strong className="text-on-background font-medium">Clean exports:</strong> You should be able to save SVG, JSON, or Markdown without watermarks.</li>
                  <li><strong className="text-on-background font-medium">Honest licensing:</strong> Open-source projects should clearly state MIT, Apache-2.0, or GPL in the repo.</li>
                </ul>

                {/* Pull Quote */}
                <blockquote className="bg-surface border border-border rounded-2xl p-lg space-y-sm">
                  <p className="font-display text-headline-sm text-on-surface text-pretty">
                    “The best free tools don’t feel like stripped-down demos. They solve one sharp problem completely and only charge when you need team infrastructure.”
                  </p>
                  <footer className="font-mono text-mono-xs text-text-secondary">Amit Raj, WebAtlas curation notes</footer>
                </blockquote>

                <h2 id="comparison" className="font-display text-headline-md text-on-background pt-md text-balance">
                  2026 Free Tier Comparison
                </h2>

                <p className="font-body text-body-md text-text-secondary leading-relaxed text-pretty">
                  Here is how four tools we use every week compare on their free plans as of December 2026:
                </p>

                {/* Clean Comparison Table */}
                <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border bg-surface-elevated font-mono text-mono-xs text-text-secondary uppercase">
                          <th className="py-3 px-md font-medium">Tool</th>
                          <th className="py-3 px-md font-medium">License</th>
                          <th className="py-3 px-md font-medium">Account Required</th>
                          <th className="py-3 px-md font-medium">Key Free Limit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border font-body text-body-sm">
                        <tr className="bg-surface">
                          <td className="py-3 px-md">
                            <span className="inline-flex items-center gap-xs font-label text-label-md text-on-surface">
                              <img src="/images/logos/excalidraw.svg" alt="Excalidraw logo" className="w-5 h-5 rounded-md object-cover border border-border shrink-0 bg-surface-elevated" onError={(e)=>{e.currentTarget.style.display='none';}} />
                              <span>Excalidraw</span>
                            </span>
                          </td>
                          <td className="py-3 px-md text-text-secondary">MIT Open Source</td>
                          <td className="py-3 px-md font-mono text-mono-xs text-primary">No</td>
                          <td className="py-3 px-md text-text-secondary">Unlimited local boards</td>
                        </tr>
                        <tr className="bg-surface-elevated/40">
                          <td className="py-3 px-md">
                            <span className="inline-flex items-center gap-xs font-label text-label-md text-on-surface">
                              <img src="/images/logos/val-town.svg" alt="Val Town logo" className="w-5 h-5 rounded-md object-cover border border-border shrink-0 bg-surface-elevated" onError={(e)=>{e.currentTarget.style.display='none';}} />
                              <span>Val Town</span>
                            </span>
                          </td>
                          <td className="py-3 px-md text-text-secondary">Freemium</td>
                          <td className="py-3 px-md font-mono text-mono-xs text-text-secondary">Yes</td>
                          <td className="py-3 px-md text-text-secondary tabular-nums">100k req/mo</td>
                        </tr>
                        <tr className="bg-surface">
                          <td className="py-3 px-md">
                            <span className="inline-flex items-center gap-xs font-label text-label-md text-on-surface">
                              <img src="/images/logos/tldraw.svg" alt="tldraw logo" className="w-5 h-5 rounded-md object-cover border border-border shrink-0 bg-surface-elevated" onError={(e)=>{e.currentTarget.style.display='none';}} />
                              <span>tldraw</span>
                            </span>
                          </td>
                          <td className="py-3 px-md text-text-secondary">Open Source</td>
                          <td className="py-3 px-md font-mono text-mono-xs text-primary">No</td>
                          <td className="py-3 px-md text-text-secondary">Unlimited canvas + SVG</td>
                        </tr>
                        <tr className="bg-surface-elevated/40">
                          <td className="py-3 px-md">
                            <span className="inline-flex items-center gap-xs font-label text-label-md text-on-surface">
                              <img src="/images/logos/fontshare.svg" alt="Fontshare logo" className="w-5 h-5 rounded-md object-cover border border-border shrink-0 bg-surface-elevated" onError={(e)=>{e.currentTarget.style.display='none';}} />
                              <span>Fontshare</span>
                            </span>
                          </td>
                          <td className="py-3 px-md text-text-secondary">Free Commercial</td>
                          <td className="py-3 px-md font-mono text-mono-xs text-primary">No</td>
                          <td className="py-3 px-md text-text-secondary">100% free fonts</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Info / Tip Callout Box */}
                <div className="bg-accent-surface border border-border rounded-2xl p-lg space-y-xs">
                  <div className="flex items-center gap-xs">
                    <Info className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-label text-label-md text-primary">Worth checking on day one</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface text-pretty">
                    Before relying on any hosted utility for client work, try exporting a file as JSON or Markdown right away. If it’s easy to leave, it’s usually safe to stay.
                  </p>
                </div>

                <h3 id="local-check" className="font-display text-headline-sm text-on-background pt-sm">
                  Keeping your files portable
                </h3>

                <p className="font-body text-body-md text-text-secondary leading-relaxed text-pretty">
                  With tools like <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface border border-border text-on-surface align-baseline font-label text-label-md">Excalidraw</span> or <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface border border-border text-on-surface align-baseline font-label text-label-md">tldraw</span>, your diagram is just plain JSON on disk. You can drop it straight into a Git repo alongside your docs and open it years later without an account:
                </p>

                {/* Code Snippet Block */}
                <pre className="bg-surface border border-border rounded-2xl p-md overflow-x-auto font-mono text-mono-xs text-on-surface leading-relaxed"><code>{`{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [ ... ]
}`}</code></pre>

                {/* Inline Image with Caption */}
                <figure className="space-y-xs pt-sm">
                  <div className="rounded-2xl overflow-hidden border border-border bg-surface-elevated aspect-[16/9]">
                    <img src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=675&fit=crop&auto=format&q=75" alt="Design system components and typography grids" className="w-full h-full object-cover" />
                  </div>
                  <figcaption className="font-mono text-mono-xs text-text-secondary text-center">
                    Clear spacing and readable type make documentation easier to scan.
                  </figcaption>
                </figure>

                {/* Closing Note */}
                <section id="takeaways" className="space-y-sm pt-sm">
                  <h2 className="font-display text-headline-sm text-on-background">Where to browse the full list</h2>
                  <p className="font-body text-body-md text-text-secondary leading-relaxed text-pretty">
                    We keep all 28 tested utilities updated in our <Link to="/lists" className="text-primary hover:underline">Free &amp; Open Source directory</Link>. If any tool on that list changes its free tier, let us know and we’ll re-test it.
                  </p>
                </section>

                {/* Tags & Share */}
                <div className="pt-md border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                  <div className="flex flex-wrap items-center gap-xs">
                    <span className="font-mono text-mono-xs text-text-secondary mr-xs">Tags:</span>
                    {post.tags.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full bg-surface border border-border font-mono text-mono-xs text-text-secondary">#{t}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-xs shrink-0">
                    <span className="font-mono text-mono-xs text-text-secondary mr-xs">Share:</span>
                    <button type="button" onClick={() => navigator.clipboard?.writeText(window.location.href)} className="px-3 py-1 rounded-full bg-surface border border-border font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">Copy link</button>
                    <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent('https://webatlas.top/blog/' + post.slug)}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full bg-surface border border-border font-label text-label-md text-text-secondary hover:text-on-surface transition-colors whitespace-nowrap">X</a>
                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://webatlas.top/blog/' + post.slug)}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded-full bg-surface border border-border font-label text-label-md text-text-secondary hover:text-on-surface transition-colors whitespace-nowrap">LinkedIn</a>
                  </div>
                </div>

                {/* Author Bio Card */}
                <section className="bg-surface border border-border rounded-2xl p-lg flex flex-col sm:flex-row items-start sm:items-center gap-md">
                  <img src={post.author.avatar} alt={post.author.name} className="w-16 h-16 rounded-full object-cover border border-border shrink-0" />
                  <div className="space-y-xs">
                    <div className="flex flex-wrap items-center gap-xs">
                      <h3 className="font-display text-headline-sm text-on-surface">{post.author.name}</h3>
                      <span className="font-mono text-mono-xs text-primary">{post.author.role}</span>
                    </div>
                    <p className="font-body text-body-sm text-text-secondary text-pretty">
                      Building WebAtlas to keep the useful, independent, and genuinely free corners of the web easy to find. Previously led product engineering on developer documentation tools.
                    </p>
                  </div>
                </section>

                {/* Previous / Next Navigation */}
                <nav aria-label="Article navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-sm">
                  <Link to="/blog/audit-open-source-design-systems" className="bg-surface border border-border hover:border-primary/60 rounded-2xl p-md space-y-xs transition-colors">
                    <span className="font-mono text-mono-xs text-text-secondary">← Previous Post</span>
                    <p className="font-label text-label-md text-on-surface">How We Audit Open-Source Design Systems</p>
                  </Link>
                  <Link to="/blog/quiet-productivity-offline-writing" className="bg-surface border border-border hover:border-primary/60 rounded-2xl p-md space-y-xs sm:text-right transition-colors">
                    <span className="font-mono text-mono-xs text-text-secondary">Next Post →</span>
                    <p className="font-label text-label-md text-on-surface text-balance">Quiet Productivity: 7 Offline-First Writing Tools</p>
                  </Link>
                </nav>

                {/* Simple Feedback CTA */}
                <section className="bg-surface border border-border rounded-2xl p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                  <div className="space-y-xs">
                    <h3 className="font-label text-label-lg text-on-surface">Spot an outdated free tier?</h3>
                    <p className="font-body text-body-sm text-text-secondary">Let us know if a tool changed its pricing or if we missed a great open-source alternative.</p>
                  </div>
                  <Link to="/submit" className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap shrink-0">
                    Send Feedback
                  </Link>
                </section>
              </div>

              {/* Related Posts */}
              <section className="pt-xl border-t border-border space-y-lg">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-headline-md text-on-background">Related Guides</h2>
                  <Link to="/blog" className="font-label text-label-md text-primary hover:underline">All articles →</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
                  {related.map((r) => (
                    <Link key={r.slug} to={`/blog/${r.slug}`} className="bg-surface border border-border hover:border-primary/50 rounded-2xl overflow-hidden flex flex-col transition-colors">
                      <img src={r.image} alt={r.title} className="w-full aspect-[16/9] object-cover" />
                      <div className="p-md space-y-xs">
                        <span className="font-mono text-mono-xs text-primary">{r.category}</span>
                        <h3 className="font-display text-headline-sm text-on-surface">{r.title}</h3>
                        <p className="font-mono text-mono-xs text-text-secondary tabular-nums">{r.date} · {r.readTime} · {r.views}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

            </article>

            {/* Right Fixed/Sticky Sidebar */}
            <aside aria-label="Article details and tools" className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 lg:self-start space-y-lg">
              {/* Article Metadata */}
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Article Info</h2>
                <dl className="divide-y divide-border font-body text-body-sm">
                  <div className="py-xs flex items-center justify-between gap-sm">
                    <dt className="text-text-secondary">Author</dt>
                    <dd className="font-label text-label-md text-on-surface">{post.author.name}</dd>
                  </div>
                  <div className="py-xs flex items-center justify-between gap-sm">
                    <dt className="text-text-secondary">Published</dt>
                    <dd className="font-mono text-mono-xs text-on-surface tabular-nums">{post.date}</dd>
                  </div>
                  <div className="py-xs flex items-center justify-between gap-sm">
                    <dt className="text-text-secondary">Read time</dt>
                    <dd className="font-mono text-mono-xs text-primary tabular-nums">{post.readTime}</dd>
                  </div>
                  <div className="py-xs flex items-center justify-between gap-sm">
                    <dt className="text-text-secondary">Views</dt>
                    <dd className="font-mono text-mono-xs text-on-surface tabular-nums">{post.views.replace(' views','')}</dd>
                  </div>
                </dl>
              </section>

              {/* Tools Mentioned */}
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Tools Mentioned</h2>
                <div className="divide-y divide-border">
                  {[
                    { name: 'Excalidraw', meta: 'MIT Open Source · Free' },
                    { name: 'Val Town', meta: 'Freemium · 100k req/mo' },
                    { name: 'tldraw', meta: 'Open Source · Free' },
                    { name: 'Fontshare', meta: 'Free Commercial Fonts' },
                  ].map((t) => (
                    <Link key={t.name} to="/lists" className="flex items-center justify-between gap-sm py-xs first:pt-0 last:pb-0 group">
                      <div className="flex items-center gap-sm min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-surface-elevated border border-border shrink-0 flex items-center justify-center font-mono text-mono-xs text-primary">{t.name.charAt(0)}</div>
                        <div className="min-w-0">
                          <p className="font-label text-label-md text-on-surface group-hover:text-primary transition-colors truncate">{t.name}</p>
                          <p className="font-mono text-mono-xs text-text-secondary truncate">{t.meta}</p>
                        </div>
                      </div>
                      <span className="font-mono text-mono-xs text-text-secondary group-hover:text-primary shrink-0">↗</span>
                    </Link>
                  ))}
                </div>
              </section>

              {/* Newsletter */}
              <section className="bg-surface border border-border rounded-2xl p-md space-y-sm">
                <h2 className="font-label text-label-md text-on-surface">Monthly Field Notes</h2>
                <p className="font-body text-body-sm text-text-secondary text-pretty">One short email a month with newly verified free tools.</p>
                <Link to="/blog" className="w-full inline-flex items-center justify-center py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors">
                  Subscribe
                </Link>
              </section>
            </aside>

          </div>
        </div>
      </div>
    </main>
  );
}
