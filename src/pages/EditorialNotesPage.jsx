import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, PenLine } from 'lucide-react';
import SEO from '../components/SEO';

const notes = [
  {
    id: 'how-we-pick',
    date: 'December 19, 2026',
    readTime: '3 min read',
    tag: 'Editorial',
    title: 'How we pick resources for WebAtlas',
    excerpt: 'A good directory is less about adding everything and more about knowing what to leave out.',
    body: [
      'Every resource on WebAtlas is reviewed before it gets listed. We look for tools and websites that are genuinely useful, clearly presented, and respectful of the person using them.',
      'We prefer products with a clear purpose over pages packed with promises. A small, well-made tool often earns a place faster than a big platform with noisy marketing.',
      'We also pay attention to trust signals: is the site maintained, is pricing clear, does it work the way it claims, and would we recommend it to a friend? If the answer is no, it does not belong in the catalog.',
    ],
  },
  {
    id: 'calm-discovery',
    date: 'December 15, 2026',
    readTime: '2 min read',
    tag: 'Philosophy',
    title: 'The case for calm discovery',
    excerpt: 'The web does not need another feed. It needs better maps.',
    body: [
      'Most discovery today is driven by algorithms optimized for attention. That can be useful, but it often pushes the loudest things to the front and buries the most useful ones.',
      'WebAtlas takes a different approach. We organize links by category and collection, write short human descriptions, and keep the interface quiet so you can focus on choosing.',
      'The goal is not to keep you scrolling. The goal is to help you find what you need and get on with your work.',
    ],
  },
  {
    id: 'collections',
    date: 'December 10, 2026',
    readTime: '2 min read',
    tag: 'Guide',
    title: 'Using collections when you do not know the name',
    excerpt: 'Sometimes you know the mood, the workflow, or the problem — but not the exact tool.',
    body: [
      'Collections are small themed lists for moments when search is too specific. Instead of typing a product name, you can browse by intent: tools for students, zero-tracking utilities, quiet writing spaces, and more.',
      'Each collection is meant to be tight enough to be useful. We would rather show 20 good options than 200 forgettable ones.',
      'If you think a collection is missing, send us a suggestion. The best collections usually come from real workflows.',
    ],
  },
  {
    id: 'submissions',
    date: 'December 5, 2026',
    readTime: '2 min read',
    tag: 'Community',
    title: 'What makes a good submission',
    excerpt: 'A strong submission helps us review faster and keeps the directory sharp.',
    body: [
      'When you submit a resource, tell us what it does and who it is for. A one-line pitch is helpful, but a short explanation of the real use case is even better.',
      'We especially love independent projects, niche utilities, thoughtful communities, and tools that solve a problem without wasting attention.',
      'If a site is commercial, that is fine. It just needs to be honest, useful, and worth recommending on its own merits.',
    ],
  },
];

export default function EditorialNotesPage() {
  const [openId, setOpenId] = useState(notes[0]?.id || null);

  return (
    <main className="bg-surface">
      <SEO title="Editorial Notes" description="Read WebAtlas editorial notes and curation principles." path="/editorial-notes" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="max-w-3xl space-y-md mb-2xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider inline-flex items-center gap-xs">
              <PenLine className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Editorial Notes</span>
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight text-balance">
              Notes on curation, discovery, and the web.
            </h1>
            <p className="font-body text-body-lg text-text-secondary text-pretty max-w-2xl">
              Short essays and updates from the WebAtlas editorial desk.
            </p>
          </div>

          <div className="max-w-4xl border border-dashed border-border/80 rounded-2xl overflow-hidden bg-surface/20">
            {notes.map((note, idx) => {
              const open = openId === note.id;
              return (
                <article key={note.id} className={`${idx !== notes.length - 1 ? 'border-b border-dashed border-border/80' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : note.id)}
                    className="w-full text-left p-lg sm:p-xl hover:bg-surface/40 transition-colors duration-[150ms]"
                    aria-expanded={open}
                    aria-controls={`note-${note.id}`}
                  >
                    <div className="flex items-start justify-between gap-md">
                      <div className="space-y-sm min-w-0">
                        <div className="flex items-center gap-sm flex-wrap">
                          <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">{note.tag}</span>
                          <span className="font-mono text-mono-xs text-text-muted">{note.date}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-mono-xs text-text-muted">
                            <Clock className="w-3 h-3" strokeWidth={1.5} aria-hidden="true" />
                            {note.readTime}
                          </span>
                        </div>
                        <h2 className="font-display text-headline-md text-on-background tracking-tight">{note.title}</h2>
                        <p className="font-body text-body-md text-text-secondary max-w-2xl">{note.excerpt}</p>
                      </div>
                      <span className={`mt-1 shrink-0 w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center text-text-secondary transition-transform duration-[150ms] ${open ? 'rotate-90' : ''}`} aria-hidden="true">
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </button>
                  {open && (
                    <div id={`note-${note.id}`} className="px-lg sm:px-xl pb-lg sm:pb-xl -mt-1">
                      <div className="max-w-2xl space-y-md border-t border-dashed border-border/60 pt-md">
                        {note.body.map((para) => (
                          <p key={para} className="font-body text-body-md text-text-secondary leading-relaxed">{para}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="max-w-4xl mt-xl border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl flex flex-col sm:flex-row sm:items-center justify-between gap-md">
            <div>
              <p className="font-label text-label-lg text-on-surface">Have a resource we should feature?</p>
              <p className="font-body text-body-sm text-text-secondary mt-1">The best editorial picks start as community suggestions.</p>
            </div>
            <Link to="/submit" className="group inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-[150ms] self-start sm:self-auto">
              <span>Submit a resource</span>
              <span className="w-6 h-6 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
