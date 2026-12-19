import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { buildConsent, readConsent, writeConsent } from '../utils/consentStorage.js';
import { applyConsent } from '../utils/consentManager.js';
import { registerConfiguredScripts } from '../utils/consentScripts.js';

const ConsentContext = createContext(null);

export function ConsentProvider({ children }) {
  const [consent, setConsent] = useState(() => readConsent());
  const [bannerOpen, setBannerOpen] = useState(() => !readConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    registerConfiguredScripts();
    const existing = readConsent();
    if (existing) {
      setConsent(existing);
      setBannerOpen(false);
      applyConsent(existing.categories);
    } else {
      setBannerOpen(true);
      applyConsent({ necessary: true, functional: false, analytics: false, marketing: false });
    }
  }, []);

  const persistAndApply = useCallback((next) => {
    writeConsent(next);
    setConsent(next);
    setBannerOpen(false);
    setPreferencesOpen(false);
    applyConsent(next.categories);
  }, []);

  const acceptAll = useCallback(() => {
    persistAndApply(buildConsent({ functional: true, analytics: true, marketing: true, status: 'accepted_all' }));
  }, [persistAndApply]);

  const rejectAll = useCallback(() => {
    persistAndApply(buildConsent({ functional: false, analytics: false, marketing: false, status: 'rejected_all' }));
  }, [persistAndApply]);

  const savePreferences = useCallback((categories) => {
    persistAndApply(buildConsent({
      functional: !!categories.functional,
      analytics: !!categories.analytics,
      marketing: !!categories.marketing,
      status: 'custom',
    }));
  }, [persistAndApply]);

  const openPreferences = useCallback(() => {
    setPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setPreferencesOpen(false);
    // If no decision was ever made, keep banner visible.
    if (!readConsent()) setBannerOpen(true);
  }, []);

  const openBanner = useCallback(() => setBannerOpen(true), []);

  const value = useMemo(() => ({
    consent,
    categories: consent?.categories || { necessary: true, functional: false, analytics: false, marketing: false },
    hasDecision: !!consent,
    bannerOpen,
    preferencesOpen,
    acceptAll,
    rejectAll,
    savePreferences,
    openPreferences,
    closePreferences,
    openBanner,
  }), [consent, bannerOpen, preferencesOpen, acceptAll, rejectAll, savePreferences, openPreferences, closePreferences, openBanner]);

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsentContext() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error('useConsentContext must be used within ConsentProvider');
  return ctx;
}
