import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function GoogleOneTap() {
  const { user, loading, loginWithGoogle } = useAuth();
  const location = useLocation();
  const promptedRef = useRef(false);
  const loginRef = useRef(loginWithGoogle);
  loginRef.current = loginWithGoogle;

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    if (loading || user) return;
    // Avoid conflicting with explicit sign-in screens that render their own Google button.
    if (location.pathname === '/admin/login' || location.pathname === '/signin' || location.pathname === '/account' || location.pathname === '/profile') return;
    if (promptedRef.current) return;

    let cancelled = false;

    const init = () => {
      if (cancelled || promptedRef.current) return;
      if (!window.google?.accounts?.id) return;
      promptedRef.current = true;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          if (!response?.credential) return;
          try {
            await loginRef.current({ credential: response.credential }, true);
          } catch {
            // Silent fail: user can still use the manual sign-in button.
          }
        },
        auto_select: false,
        cancel_on_tap_outside: true,
        context: 'signin',
      });
      window.google.accounts.id.prompt(() => {
        // No-op: prompt may be skipped by Google (cooldown, unregistered origin, etc.).
      });
    };

    const existing = document.querySelector('script[data-google-gsi]');
    if (existing) {
      if (window.google?.accounts?.id) init();
      else existing.addEventListener('load', init, { once: true });
      return () => {
        cancelled = true;
        existing.removeEventListener('load', init);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.googleGsi = 'true';
    script.onload = init;
    document.head.appendChild(script);
    return () => {
      cancelled = true;
    };
  }, [user, loading, location.pathname]);

  return null;
}
