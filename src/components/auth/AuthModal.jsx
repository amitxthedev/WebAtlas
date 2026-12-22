import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function AuthModal() {
  const { authOpen, closeAuth, user, loginWithGoogle } = useAuth();
  const btnRef = useRef(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!authOpen || !GOOGLE_CLIENT_ID || user) return;
    let cancelled = false;
    const init = () => {
      if (cancelled || !window.google?.accounts?.id || !btnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          setError('');
          setBusy(true);
          try {
            await loginWithGoogle({ credential: response.credential }, true);
            closeAuth();
          } catch (err) {
            setError(err.message || 'Google sign-in failed');
          } finally {
            if (!cancelled) setBusy(false);
          }
        },
      });
      btnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(btnRef.current, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', width: 320 });
    };
    const existing = document.querySelector('script[data-google-gsi]');
    if (existing) {
      if (window.google?.accounts?.id) init(); else existing.addEventListener('load', init, { once: true });
      return () => { cancelled = true; existing.removeEventListener('load', init); };
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true; script.defer = true; script.dataset.googleGsi = 'true';
    script.onload = init;
    document.head.appendChild(script);
    return () => { cancelled = true; };
  }, [authOpen, user, loginWithGoogle, closeAuth]);

  useEffect(() => {
    if (!authOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') closeAuth(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [authOpen, closeAuth]);

  if (!authOpen) return null;
  return (
    <div className="fixed inset-0 z-[400] flex items-center justify-center px-4">
      <button type="button" aria-label="Close sign in" className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeAuth} />
      <div role="dialog" aria-modal="true" aria-label="Sign in" className="relative w-full max-w-md rounded-2xl border border-border/70 bg-surface-card/95 backdrop-blur-xl p-gutter-xl shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-gutter-lg">
          <div className="flex items-center gap-3">
            <img src="/images/brand-logo-final.png" alt="WebAtlas" className="h-9 w-auto object-contain" />
          </div>
          <button type="button" onClick={closeAuth} aria-label="Close" className="w-9 h-9 rounded-lg border border-border/70 bg-surface-elevated/50 text-on-surface-secondary hover:text-on-surface inline-flex items-center justify-center">
            <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
        <h2 className="font-headline text-headline-sm text-on-surface">Sign in to WebAtlas</h2>
        <p className="text-body-sm text-on-surface-secondary mt-2">Save products, submit websites, and manage your account.</p>
        <div className="mt-gutter-xl flex flex-col items-center gap-gutter-md">
          {GOOGLE_CLIENT_ID ? (
            <div ref={btnRef} className="min-h-[44px]" />
          ) : (
            <p className="text-body-sm text-on-surface-secondary">Google sign-in is not configured.</p>
          )}
          {busy && <p className="font-mono text-mono-sm text-on-surface-secondary">Signing in...</p>}
          {error && <p className="text-body-sm text-red-400" role="alert">{error}</p>}
        </div>
        <p className="text-body-sm text-on-surface-secondary mt-gutter-xl text-center">By continuing, you agree to our Terms and Privacy Policy.</p>
      </div>
    </div>
  );
}
