export const CONSENT_STORAGE_KEY = 'webatlas_cookie_consent';
export const CONSENT_VERSION = 1;

export const DEFAULT_CONSENT = {
  version: CONSENT_VERSION,
  status: 'pending',
  timestamp: null,
  categories: {
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  },
};

function isObject(v) {
  return v && typeof v === 'object' && !Array.isArray(v);
}

export function normalizeConsent(input) {
  if (!isObject(input)) return null;
  const c = isObject(input.categories) ? input.categories : {};
  const status = ['accepted_all', 'rejected_all', 'custom'].includes(input.status) ? input.status : null;
  if (!status) return null;
  if (Number(input.version) !== CONSENT_VERSION) return null;
  const ts = typeof input.timestamp === 'string' && !Number.isNaN(Date.parse(input.timestamp)) ? input.timestamp : null;
  if (!ts) return null;
  return {
    version: CONSENT_VERSION,
    status,
    timestamp: ts,
    categories: {
      necessary: true,
      functional: !!c.functional,
      analytics: !!c.analytics,
      marketing: !!c.marketing,
    },
  };
}

export function readConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    return normalizeConsent(JSON.parse(raw));
  } catch {
    // Corrupted/invalid JSON or storage access issue: treat as no valid consent.
    try { localStorage.removeItem(CONSENT_STORAGE_KEY); } catch {}
    return null;
  }
}

export function writeConsent(consent) {
  const normalized = normalizeConsent(consent);
  if (!normalized) return false;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(normalized));
    return true;
  } catch {
    return false;
  }
}

export function clearConsent() {
  try { localStorage.removeItem(CONSENT_STORAGE_KEY); } catch {}
}

export function buildConsent({ functional = false, analytics = false, marketing = false, status }) {
  const categories = {
    necessary: true,
    functional: !!functional,
    analytics: !!analytics,
    marketing: !!marketing,
  };
  const resolvedStatus = status || ((categories.functional && categories.analytics && categories.marketing) ? 'accepted_all' : (!categories.functional && !categories.analytics && !categories.marketing) ? 'rejected_all' : 'custom');
  return {
    version: CONSENT_VERSION,
    status: resolvedStatus,
    timestamp: new Date().toISOString(),
    categories,
  };
}

export function hasValidConsent() {
  return !!readConsent();
}
