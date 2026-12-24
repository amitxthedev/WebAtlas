import { Link } from 'react-router-dom';
import { ArrowLeft, Settings2 } from 'lucide-react';
import { useConsent } from '../hooks/useConsent.js';
import SEO from '../components/SEO';

const rows = [
  {
    name: 'Necessary',
    required: 'Always on',
    purpose: 'Core site functionality, security, and remembering your cookie choice.',
    examples: 'Consent preference (webatlas_cookie_consent_v1), session/auth token when you sign in.',
  },
  {
    name: 'Analytics',
    required: 'Optional',
    purpose: 'Helps us understand which pages and resources are useful so we can improve the directory.',
    examples: 'Privacy-safe analytics scripts, loaded only after you allow analytics.',
  },
  {
    name: 'Marketing',
    required: 'Optional',
    purpose: 'Used for marketing or embedded third-party content when enabled.',
    examples: 'Marketing/embedded scripts, loaded only after you allow marketing.',
  },
];

export default function CookiePolicyPage() {
  const { openPreferences, consent } = useConsent();

  return (
    <main className="bg-surface">
      <SEO title="Cookie Policy" description="WebAtlas cookie policy." path="/cookies" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="max-w-3xl mb-xl space-y-md">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Legal</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Cookie Policy</h1>
            <p className="font-body text-body-md text-text-secondary max-w-2xl">
              WebAtlas uses local storage and similar technologies to work properly and to respect your choices. Optional technologies are off until you allow them.
            </p>
            <p className="font-mono text-mono-xs text-text-muted">Last updated: December 19, 2026</p>
          </div>

          <div className="max-w-3xl space-y-lg">
            <div className="border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl flex flex-col sm:flex-row sm:items-center justify-between gap-md">
              <div className="space-y-1">
                <p className="font-label text-label-lg text-on-surface">Your cookie preferences</p>
                <p className="font-body text-body-sm text-text-secondary">
                  {consent ? `Saved choice: analytics ${consent.analytics ? 'on' : 'off'}, marketing ${consent.marketing ? 'on' : 'off'}.` : 'No choice saved yet. You can accept, reject, or customize.'}
                </p>
              </div>
              <button type="button" onClick={openPreferences} className="inline-flex items-center justify-center gap-xs h-10 px-md rounded-full border border-border bg-surface text-on-surface hover:border-text-muted font-label text-label-md transition-colors self-start sm:self-auto">
                <Settings2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Manage preferences</span>
              </button>
            </div>

            <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden bg-surface/20">
              <div className="grid grid-cols-1">
                {rows.map((row, idx) => (
                  <section key={row.name} className={`p-lg sm:p-xl ${idx !== rows.length - 1 ? 'border-b border-dashed border-border/80' : ''}`}>
                    <div className="flex items-center gap-sm mb-sm flex-wrap">
                      <h2 className="font-display text-headline-sm text-on-background">{row.name}</h2>
                      <span className={`font-mono text-mono-xs px-2 py-0.5 rounded-full border ${row.required === 'Always on' ? 'text-primary border-primary/30 bg-primary/5' : 'text-text-secondary border-border bg-surface'}`}>{row.required}</span>
                    </div>
                    <div className="space-y-2">
                      <p className="font-body text-body-sm text-text-secondary leading-relaxed"><span className="text-on-surface">Purpose:</span> {row.purpose}</p>
                      <p className="font-body text-body-sm text-text-secondary leading-relaxed"><span className="text-on-surface">Examples:</span> {row.examples}</p>
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <div className="max-w-3xl space-y-sm">
              <h2 className="font-display text-headline-sm text-on-background">How to change your choice</h2>
              <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                You can update your preferences at any time using the <button type="button" onClick={openPreferences} className="text-primary hover:underline underline-offset-4">Cookie Settings</button> control. Rejecting optional cookies will keep analytics and marketing technologies disabled.
              </p>
              <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                You can also clear site data in your browser settings. Note that clearing local storage may sign you out and reset your saved preferences.
              </p>
            </div>
          </div>

          <div className="max-w-3xl mt-xl flex flex-wrap gap-md font-body text-body-sm">
            <Link to="/privacy" className="text-primary hover:underline underline-offset-4">Privacy Policy</Link>
            <Link to="/terms" className="text-primary hover:underline underline-offset-4">Terms of Use</Link>
            <Link to="/contact" className="text-primary hover:underline underline-offset-4">Contact</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
