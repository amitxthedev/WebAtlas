import { useConsent } from '../../hooks/useConsent.js';

export default function CookieConsentBanner() {
  const { bannerOpen, preferencesOpen, acceptAll, rejectAll, openPreferences, hasDecision } = useConsent();

  if (!bannerOpen || preferencesOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] px-md pb-md sm:pb-lg pointer-events-none">
      <section
        aria-label="Cookie consent"
        aria-describedby="cookie-banner-desc"
        className="pointer-events-auto mx-auto max-w-4xl bg-surface-elevated border border-border rounded-2xl shadow-xl"
      >
        <div className="p-md sm:p-lg flex flex-col lg:flex-row lg:items-end gap-md lg:gap-lg">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex items-center gap-sm">
              <span className="font-mono text-mono-xs text-primary">PRIVACY</span>
              {!hasDecision && <span className="font-mono text-mono-xs text-text-secondary">Cookie choices</span>}
            </div>
            <h2 className="font-display text-headline-sm text-on-surface">Your privacy matters.</h2>
            <p id="cookie-banner-desc" className="font-body text-body-sm text-text-secondary max-w-2xl">
              WebAtlas uses essential cookies to keep the platform working. With your permission, we also use optional cookies to understand how people discover and use our resources and improve your experience.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-sm shrink-0">
            <button
              type="button"
              onClick={rejectAll}
              className="px-md py-2 rounded-full border border-border bg-background text-on-surface hover:border-text-muted font-label text-label-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Reject All
            </button>
            <button
              type="button"
              onClick={openPreferences}
              className="px-md py-2 rounded-full border border-border bg-surface text-on-surface hover:border-text-muted font-label text-label-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
            >
              Accept All
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
