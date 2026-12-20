import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, Wrench, Layout, Shield } from 'lucide-react';
import SEO from '../components/SEO';

const entries = [
  {
    date: '2026-12-19',
    label: 'December 19, 2026',
    title: 'A fuller directory and smoother browsing',
    type: 'Release',
    icon: Sparkles,
    items: [
      'Expanded the catalog with a broader set of curated resources across design, development, AI, learning, media, and more.',
      'Added collection images and clearer collection counts so browsing by theme feels more visual.',
      'Improved resource cards and previews with better logos and image fallbacks.',
      'Added loading states across key pages for a calmer experience on slower connections.',
    ],
  },
  {
    date: '2026-12-18',
    label: 'December 18, 2026',
    title: 'Accounts, privacy controls, and editorial polish',
    type: 'Update',
    icon: Shield,
    items: [
      'Introduced Google Sign-In for saving and personalizing your WebAtlas experience.',
      'Added cookie consent controls with clear preferences for necessary, analytics, and marketing technologies.',
      'Refined the homepage with editorial sections, community notes, and cleaner navigation.',
      'Improved admin workflows for reviewing submissions and managing the catalog.',
    ],
  },
  {
    date: '2026-12-10',
    label: 'December 10, 2026',
    title: 'Collections and discovery improvements',
    type: 'Update',
    icon: Layout,
    items: [
      'Launched curated collections to help you discover resources by mood and use case.',
      'Added category browsing, trending, new resources, and daily discovery views.',
      'Improved resource detail pages with clearer descriptions, tags, and related picks.',
    ],
  },
  {
    date: '2026-12-01',
    label: 'December 1, 2026',
    title: 'WebAtlas foundation',
    type: 'Milestone',
    icon: Wrench,
    items: [
      'Published the first version of the WebAtlas directory.',
      'Built the core resource catalog, category structure, and submission flow.',
      'Set the editorial direction: useful links, no noise, no algorithmic feed.',
    ],
  },
];

function typeStyles(type) {
  if (type === 'Release') return 'text-primary border-primary/30 bg-primary/5';
  if (type === 'Milestone') return 'text-badge-new border-badge-new/30 bg-badge-new/5';
  return 'text-text-secondary border-border bg-surface';
}

export default function ChangelogPage() {
  return (
    <main className="bg-surface">
      <SEO title="Changelog" description="See what is new and updated on WebAtlas." path="/changelog" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="max-w-3xl space-y-md mb-2xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Changelog</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight text-balance">
              What’s new in WebAtlas.
            </h1>
            <p className="font-body text-body-lg text-text-secondary text-pretty max-w-2xl">
              Product updates, catalog improvements, and small fixes that make the directory better.
            </p>
          </div>

          <div className="max-w-4xl space-y-0">
            {entries.map((entry, idx) => {
              const Icon = entry.icon;
              return (
                <article key={entry.date + entry.title} className="grid grid-cols-1 md:grid-cols-12 gap-md md:gap-lg py-xl border-t border-dashed border-border/80">
                  <div className="md:col-span-3">
                    <p className="font-mono text-mono-xs text-text-muted uppercase tracking-wider">{entry.label}</p>
                  </div>
                  <div className="md:col-span-9 space-y-md">
                    <div className="flex items-start gap-sm">
                      <div className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-primary shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <div className="space-y-2 min-w-0">
                        <div className="flex items-center gap-sm flex-wrap">
                          <h2 className="font-display text-headline-sm text-on-background">{entry.title}</h2>
                          <span className={`font-mono text-mono-xs px-2 py-0.5 rounded-full border ${typeStyles(entry.type)}`}>{entry.type}</span>
                        </div>
                      </div>
                    </div>
                    <ul className="space-y-2 pl-0">
                      {entry.items.map((item) => (
                        <li key={item} className="flex items-start gap-sm font-body text-body-sm text-text-secondary leading-relaxed">
                          <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="max-w-4xl mt-xl border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl flex flex-col sm:flex-row sm:items-center justify-between gap-md">
            <div>
              <p className="font-label text-label-lg text-on-surface">Looking for newly added resources?</p>
              <p className="font-body text-body-sm text-text-secondary mt-1">The New page shows the latest additions to the directory.</p>
            </div>
            <Link to="/new" className="group inline-flex items-center gap-sm bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md transition-all duration-[150ms] self-start sm:self-auto">
              <span>See new resources</span>
              <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
