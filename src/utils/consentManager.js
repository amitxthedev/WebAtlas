import { readConsent } from './consentStorage.js';

const listeners = new Set();
let activeCategories = { necessary: true, functional: false, analytics: false, marketing: false };
let loaded = new Set();

const registry = {
  functional: [],
  analytics: [],
  marketing: [],
};

function notify() {
  const snapshot = getConsentState();
  listeners.forEach((fn) => fn(snapshot));
}

export function getConsentState() {
  const stored = readConsent();
  return {
    consent: stored,
    categories: stored ? { ...stored.categories } : { ...activeCategories },
    hasDecision: !!stored,
  };
}

export function subscribeConsent(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function registerConsentScript({ id, category, src, type = 'script', attrs = {}, init }) {
  if (!id || !registry[category]) return;
  if (registry[category].some((s) => s.id === id)) return;
  registry[category].push({ id, category, src, type, attrs, init });
}

function loadScript(entry) {
  if (loaded.has(entry.id)) return Promise.resolve();
  if (typeof entry.init === 'function') {
    loaded.add(entry.id);
    try { entry.init(); } catch (e) { console.error('[consent] init failed', entry.id, e); }
    return Promise.resolve();
  }
  if (!entry.src) return Promise.resolve();
  if (document.querySelector(`script[data-consent-id="${entry.id}"]`)) { loaded.add(entry.id); return Promise.resolve(); }
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.async = true;
    s.src = entry.src;
    s.dataset.consentId = entry.id;
    s.dataset.consentCategory = entry.category;
    Object.entries(entry.attrs || {}).forEach(([k, v]) => s.setAttribute(k, v));
    s.onload = () => { loaded.add(entry.id); resolve(); };
    s.onerror = () => { console.error('[consent] failed to load', entry.id); resolve(); };
    document.head.appendChild(s);
  });
}

export function applyConsent(categories) {
  activeCategories = {
    necessary: true,
    functional: !!categories?.functional,
    analytics: !!categories?.analytics,
    marketing: !!categories?.marketing,
  };

  // Load only categories that are granted. Never load before consent.
  ['functional', 'analytics', 'marketing'].forEach((cat) => {
    if (activeCategories[cat]) {
      registry[cat].forEach((entry) => { loadScript(entry); });
    }
  });

  // For categories revoked after being granted in-session, we cannot reliably unload third-party scripts.
  // We expose state so integrations can disable themselves; page reload is the safest full stop.
  window.__WEBATLAS_CONSENT__ = { ...activeCategories };
  notify();
}

export function getRegistry() {
  return registry;
}
