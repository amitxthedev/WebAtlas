import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass, Eye, HandHeart, ShieldCheck } from 'lucide-react';
import { useData } from '../context/DataContext';
import SEO from '../components/SEO';

const principles = [
  {
    icon: HandHeart,
    title: 'Hand-picked, not scraped',
    body: 'Every resource is reviewed by a human before it appears in the directory. We look for usefulness, clarity, and craft — not hype.',
  },
  {
    icon: Eye,
    title: 'Calm by default',
    body: 'No algorithmic feed, no engagement bait, no dark patterns. WebAtlas is built to feel like a well-kept reference shelf.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-respecting',
    body: 'We avoid tracking by default. Analytics, when used, should be privacy-safe and optional. Your browsing is your business.',
  },
  {
    icon: Compass,
    title: 'Built for discovery',
    body: 'Categories, collections, and editorial notes help you find the right tool for the job — or stumble on something unexpectedly useful.',
  },
];

export default function AboutPage() {
  const { resources, categories, collections } = useData();
  const resourceCount = resources.length;
  const categoryCount = categories.filter((c) => c.id !== 'all').length;
  const collectionCount = collections.length;

  return (
    <main className="bg-surface">
      <SEO title="About WebAtlas" description="Learn how WebAtlas curates useful websites, free tools, and digital resources." path="/about" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="max-w-3xl space-y-md mb-2xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">About WebAtlas</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight text-balance">
              A quieter way to discover the web.
            </h1>
            <p className="font-body text-body-lg text-text-secondary text-pretty max-w-2xl">
              WebAtlas is an editorial directory of useful websites, tools, and communities. We collect the kind of links you actually want to keep — the ones worth bookmarking, sharing, and coming back to.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border/60 border border-dashed border-border/80 rounded-2xl overflow-hidden mb-2xl">
            <div className="bg-surface p-lg">
              <p className="font-display text-display-sm text-primary">{resourceCount || '—'}</p>
              <p className="font-mono text-mono-xs text-text-secondary mt-1 uppercase tracking-wider">Resources indexed</p>
            </div>
            <div className="bg-surface p-lg">
              <p className="font-display text-display-sm text-primary">{categoryCount || '—'}</p>
              <p className="font-mono text-mono-xs text-text-secondary mt-1 uppercase tracking-wider">Categories</p>
            </div>
            <div className="bg-surface p-lg">
              <p className="font-display text-display-sm text-primary">{collectionCount || '—'}</p>
              <p className="font-mono text-mono-xs text-text-secondary mt-1 uppercase tracking-wider">Curated collections</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl mb-2xl">
            <div className="lg:col-span-5 space-y-sm">
              <h2 className="font-display text-headline-lg text-on-background tracking-tight">Why this exists</h2>
            </div>
            <div className="lg:col-span-7 space-y-md">
              <p className="font-body text-body-md text-text-secondary leading-relaxed">
                The web is full of incredible tools and small, thoughtful websites — but finding them usually means wading through ads, SEO spam, and algorithmic feeds. Good links get buried. Useful projects stay invisible.
              </p>
              <p className="font-body text-body-md text-text-secondary leading-relaxed">
                WebAtlas is our answer: a curated index where every entry earns its place. We focus on resources that are practical, well-made, and genuinely helpful for designers, developers, students, researchers, and curious builders.
              </p>
              <p className="font-body text-body-md text-text-secondary leading-relaxed">
                Think of it as a public bookmark shelf — organized with care, kept up to date, and free to browse.
              </p>
            </div>
          </div>

          <div className="border-t border-dashed border-border/80 pt-2xl mb-2xl">
            <div className="max-w-xl space-y-xs mb-xl">
              <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Our principles</p>
              <h2 className="font-display text-headline-lg text-on-background tracking-tight">What we care about</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              {principles.map((p) => {
                const Icon = p.icon;
                return (
                  <article key={p.title} className="rounded-2xl border border-border bg-surface p-lg space-y-sm">
                    <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-headline-sm text-on-surface">{p.title}</h3>
                    <p className="font-body text-body-sm text-text-secondary leading-relaxed">{p.body}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl flex flex-col md:flex-row md:items-center justify-between gap-lg">
            <div className="space-y-xs max-w-xl">
              <h2 className="font-display text-headline-md text-on-background tracking-tight">Know a site worth adding?</h2>
              <p className="font-body text-body-md text-text-secondary">We welcome suggestions from the community. If a resource is useful and thoughtfully made, we want to see it.</p>
            </div>
            <div className="flex items-center gap-sm shrink-0">
              <Link to="/submit" className="group inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-[150ms]">
                <span>Submit a resource</span>
                <span className="w-6 h-6 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-surface text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
