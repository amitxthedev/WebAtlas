import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, LogOut, Shield, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSaved } from '../context/SavedContext';
import SEO from '../components/SEO';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function AccountPage() {
  const { user, loading, loginWithGoogle, logout, isAdmin } = useAuth();
  const { savedIds } = useSaved();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';
  const btnRef = useRef(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || user) return;
    let cancelled = false;
    const init = () => {
      if (cancelled || !window.google?.accounts?.id || !btnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          setError('');
          setBusy(true);
          try {
            const u = await loginWithGoogle({ credential: response.credential }, true);
            navigate(u?.role === 'admin' ? '/admin' : from, { replace: true });
          } catch (err) {
            setError(err.message || 'Google sign-in failed');
          } finally {
            if (!cancelled) setBusy(false);
          }
        },
      });
      btnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(btnRef.current, {
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        width: 320,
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
  }, [user, loginWithGoogle, navigate, from]);

  return (
    <main className="bg-surface">
      <SEO title="Account" description="Your WebAtlas account." path="/account" noindex={true} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl min-h-[60vh]">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="max-w-5xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider mb-sm">Account</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight mb-md">
              {user ? 'Your profile' : 'Sign in'}
            </h1>
            <p className="font-body text-body-md text-text-secondary mb-xl max-w-2xl">
              {user ? 'Manage your WebAtlas account and quickly get back to your saved resources.' : 'Save resources and keep your personal index in one place.'}
            </p>

            {loading ? (
              <div className="border border-dashed border-border/80 rounded-2xl bg-surface/30 p-xl">
                <p className="font-mono text-mono-xs text-text-secondary">Checking session...</p>
              </div>
            ) : user ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
                <div className="lg:col-span-7 border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl">
                  <div className="flex items-start gap-md">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.name || 'Profile'} className="w-16 h-16 rounded-full object-cover border border-border bg-surface-elevated shrink-0" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                        <UserRound className="w-7 h-7" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-sm flex-wrap">
                        <p className="font-display text-headline-md text-on-background truncate">{user.name || 'WebAtlas user'}</p>
                        <span className={`font-mono text-mono-xs px-2 py-0.5 rounded-full border ${isAdmin ? 'text-primary border-primary/30 bg-primary/5' : 'text-text-secondary border-border bg-surface'}`}>
                          {isAdmin ? 'Admin' : 'Member'}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-text-secondary mt-1 break-all">{user.email}</p>
                      <p className="font-mono text-mono-xs text-text-muted mt-3">Signed in with Google</p>
                    </div>
                  </div>

                  <div className="mt-xl pt-lg border-t border-dashed border-border/80 flex flex-wrap gap-sm">
                    <Link to="/saved" className="inline-flex items-center justify-center gap-xs h-10 px-md rounded-full border border-border bg-surface font-label text-label-md text-on-surface hover:border-text-muted transition-colors">
                      <Bookmark className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>Saved resources</span>
                    </Link>
                    <Link to="/submit" className="inline-flex items-center justify-center h-10 px-md rounded-full border border-border bg-surface font-label text-label-md text-on-surface hover:border-text-muted transition-colors">
                      Submit a resource
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" className="inline-flex items-center justify-center gap-xs h-10 px-md rounded-full border border-primary/30 bg-primary/5 font-label text-label-md text-primary hover:bg-primary/10 transition-colors">
                        <Shield className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                        <span>Admin panel</span>
                      </Link>
                    )}
                    <button type="button" onClick={logout} className="inline-flex items-center justify-center gap-xs h-10 px-md rounded-full bg-surface-elevated border border-border font-label text-label-md text-text-secondary hover:text-on-surface hover:border-text-muted transition-colors">
                      <LogOut className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-md">
                  <div className="rounded-2xl border border-border bg-surface p-lg">
                    <p className="font-mono text-mono-xs text-text-muted uppercase tracking-wider mb-2">Your library</p>
                    <p className="font-display text-display-sm text-primary">{savedIds.length}</p>
                    <p className="font-body text-body-sm text-text-secondary mt-1">Saved {savedIds.length === 1 ? 'resource' : 'resources'} in your personal index.</p>
                    <Link to="/saved" className="inline-flex mt-md font-label text-label-md text-primary hover:underline underline-offset-4">Open saved resources</Link>
                  </div>
                  <div className="rounded-2xl border border-dashed border-border/80 bg-surface/20 p-lg">
                    <p className="font-mono text-mono-xs text-text-muted uppercase tracking-wider mb-2">Privacy</p>
                    <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                      WebAtlas uses Google Sign-In only to authenticate your account. You can manage cookie preferences anytime.
                    </p>
                    <div className="flex gap-md mt-md flex-wrap">
                      <Link to="/privacy" className="font-label text-label-md text-primary hover:underline underline-offset-4">Privacy Policy</Link>
                      <Link to="/cookies" className="font-label text-label-md text-primary hover:underline underline-offset-4">Cookie Policy</Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-md">
                <div className="border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl space-y-md">
                  {!GOOGLE_CLIENT_ID && (
                    <div className="p-md rounded-xl bg-background border border-border">
                      <p className="font-label text-label-md text-on-surface">Google sign-in not configured</p>
                      <p className="font-mono text-mono-xs text-text-secondary mt-1">Set <span className="text-primary">VITE_GOOGLE_CLIENT_ID</span> to enable Google sign-in.</p>
                    </div>
                  )}
                  <div className="flex justify-center min-h-[44px]" ref={btnRef} />
                  {busy && <p className="font-mono text-mono-xs text-text-secondary text-center">Signing in...</p>}
                  {error && <p className="font-mono text-mono-xs text-badge-new text-center">{error}</p>}
                  <p className="font-body text-body-sm text-text-muted text-center">Google One Tap may also appear automatically. You can use this button anytime as a fallback.</p>
                </div>
                <p className="font-body text-body-sm text-text-muted mt-lg text-center">
                  Admin? <Link to="/admin/login" className="text-primary hover:underline underline-offset-4">Go to admin sign-in</Link>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
