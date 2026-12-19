import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import CookieCategory from './CookieCategory.jsx';
import { useConsent } from '../../hooks/useConsent.js';

const CATEGORIES = [
  {
    key: 'necessary',
    title: 'Strictly Necessary',
    description: 'Required for essential website functionality, security, authentication and saving your privacy preferences.',
    locked: true,
  },
  {
    key: 'functional',
    title: 'Functional Cookies',
    description: 'Help remember your preferences and provide enhanced website functionality.',
  },
  {
    key: 'analytics',
    title: 'Analytics Cookies',
    description: 'Help us understand website traffic, popular resources and how visitors interact with WebAtlas.',
  },
  {
    key: 'marketing',
    title: 'Marketing Cookies',
    description: 'Allow advertising and affiliate partners to measure campaign performance and deliver relevant marketing.',
  },
];

export default function CookiePreferencesModal() {
  const { preferencesOpen, closePreferences, categories, savePreferences, acceptAll, rejectAll } = useConsent();
  const [draft, setDraft] = useState(categories);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (preferencesOpen) {
      setDraft({ ...categories, necessary: true });
      // focus close button
      setTimeout(() => closeRef.current?.focus(), 0);
    }
  }, [preferencesOpen, categories]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closePreferences();
      }
      if (e.key === 'Tab') {
        const root = dialogRef.current;
        if (!root) return;
        const focusables = root.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const items = Array.from(focusables).filter((el) => !el.hasAttribute('disabled'));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [preferencesOpen, closePreferences]);

  if (!preferencesOpen) return null;

  const setCategory = (key, value) => {
    if (key === 'necessary') return;
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-md" aria-hidden={false}>
      <button type="button" aria-label="Close privacy preferences" className="absolute inset-0 bg-black/70" onClick={closePreferences} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-preferences-title"
        aria-describedby="cookie-preferences-desc"
        className="relative w-full sm:max-w-2xl bg-surface border border-border rounded-t-2xl sm:rounded-2xl shadow-xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="px-lg py-lg border-b border-border flex items-start justify-between gap-md">
          <div className="space-y-1">
            <p className="font-mono text-mono-xs text-primary">PRIVACY</p>
            <h2 id="cookie-preferences-title" className="font-display text-headline-md text-on-surface">Privacy preferences</h2>
            <p id="cookie-preferences-desc" className="font-body text-body-sm text-text-secondary max-w-xl">Choose which types of cookies and similar technologies WebAtlas can use.</p>
          </div>
          <button ref={closeRef} type="button" aria-label="Close preferences" onClick={closePreferences} className="w-9 h-9 rounded-full border border-border bg-background text-text-secondary hover:text-on-surface hover:border-text-muted flex items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-lg overflow-y-auto">
          {CATEGORIES.map((cat) => (
            <CookieCategory
              key={cat.key}
              id={`cookie-cat-${cat.key}`}
              title={cat.title}
              description={cat.description}
              checked={cat.key === 'necessary' ? true : !!draft[cat.key]}
              disabled={!!cat.locked}
              lockedLabel={cat.locked ? 'Always enabled' : null}
              onChange={(val) => setCategory(cat.key, val)}
            />
          ))}
        </div>

        <div className="px-lg py-lg border-t border-border bg-surface">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
            <p className="font-mono text-mono-xs text-text-secondary">You can change these choices later in the footer.</p>
            <div className="flex flex-col sm:flex-row gap-sm sm:items-center">
              <button type="button" onClick={rejectAll} className="px-md py-2 rounded-full border border-border bg-background text-on-surface hover:border-text-muted font-label text-label-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                Reject Optional
              </button>
              <button type="button" onClick={() => savePreferences(draft)} className="px-md py-2 rounded-full border border-primary/40 bg-accent-surface text-on-accent-surface hover:border-primary font-label text-label-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                Save My Preferences
              </button>
              <button type="button" onClick={acceptAll} className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface">
                Accept All
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
