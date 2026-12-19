import { registerConsentScript } from './consentManager.js';

/**
 * Consent-aware third-party script integration points.
 *
 * IMPORTANT:
 * - Do not add real analytics/ads IDs here.
 * - Optional scripts load ONLY after matching consent is granted.
 * - If an ID is not configured, we register nothing (no fake scripts).
 */

export function registerConfiguredScripts() {
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  const gtmId = import.meta.env.VITE_GTM_ID;

  if (gtmId) {
    registerConsentScript({
      id: 'gtm',
      category: 'analytics',
      init: () => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        const s = document.createElement('script');
        s.async = true;
        s.dataset.consentId = 'gtm';
        s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
        document.head.appendChild(s);
      },
    });
  }

  if (gaId) {
    registerConsentScript({
      id: 'ga4',
      category: 'analytics',
      init: () => {
        const s = document.createElement('script');
        s.async = true;
        s.dataset.consentId = 'ga4';
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
        document.head.appendChild(s);
        window.dataLayer = window.dataLayer || [];
        function gtag(){ window.dataLayer.push(arguments); }
        window.gtag = window.gtag || gtag;
        window.gtag('js', new Date());
        window.gtag('config', gaId, { anonymize_ip: true });
      },
    });
  }

  // Marketing/affiliate integrations: register here when configured.
  // Example (do not enable without real ID/config):
  // registerConsentScript({ id: 'meta-pixel', category: 'marketing', init: () => { ... } });
}
