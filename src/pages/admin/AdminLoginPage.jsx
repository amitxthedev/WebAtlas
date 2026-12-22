import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';
import { useAuth } from '../../context/AuthContext';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function AdminLoginPage() {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/admin';
  const btnRef = useRef(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    const existing = document.querySelector('script[data-google-gsi]');
    const init = () => {
      if (!window.google?.accounts?.id || !btnRef.current) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          setError('');
          setLoading(true);
          try {
            const user = await loginWithGoogle({ credential: response.credential }, true);
            navigate(user.role === 'admin' ? from : '/', { replace: true });
          } catch (err) {
            setError(err.message || 'Google login failed');
          } finally {
            setLoading(false);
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
    if (existing) { init(); return; }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.googleGsi = 'true';
    script.onload = init;
    document.head.appendChild(script);
  }, [loginWithGoogle, navigate, from]);

  return (
    <main className="min-h-screen flex flex-col justify-between p-md lg:p-xl bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-sm text-text-secondary hover:text-on-surface font-label text-label-md transition-colors">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          <span>Back to WebAtlas</span>
        </Link>
        <span className="font-mono text-mono-xs px-2.5 py-1 rounded-full bg-surface border border-border text-text-secondary">/admin/login · Protected</span>
      </div>

      <section className="w-full max-w-md mx-auto my-xl">
        <div className="bg-surface border border-border rounded-2xl p-xl space-y-lg">
          <div className="space-y-sm text-center">
            <div className="inline-flex items-center gap-sm justify-center">
              <BrandLogo className="h-7 w-auto" />
              <span className="font-mono text-mono-sm text-on-surface-secondary px-2 py-0.5 rounded-sm bg-accent-surface text-on-accent-surface border border-border">Admin</span>
            </div>
            <h1 className="font-display text-headline-md text-on-surface pt-xs">Sign in to WebAtlas Admin</h1>
            <p className="font-body text-body-sm text-text-secondary">Access is restricted to verified curators and directory administrators.</p>
          </div>

          <div className="p-sm rounded-xl bg-background border border-dashed border-border flex items-center gap-sm">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} />
            <p className="font-mono text-mono-xs text-text-secondary">Google OAuth only · Protected session · Redirects after verification.</p>
          </div>

          <div className="space-y-md">
            {!GOOGLE_CLIENT_ID && (
              <div className="p-md rounded-xl bg-background border border-border">
                <p className="font-label text-label-md text-on-surface">Google sign-in not configured</p>
                <p className="font-mono text-mono-xs text-text-secondary mt-1">Set <span className="text-primary">VITE_GOOGLE_CLIENT_ID</span> in your frontend env and <span className="text-primary">GOOGLE_CLIENT_ID</span> in server env.</p>
              </div>
            )}
            <div className="flex justify-center min-h-[44px]" ref={btnRef} />
            {loading && <p className="font-mono text-mono-xs text-text-secondary text-center">Signing in...</p>}
            {error && <p className="font-mono text-mono-xs text-badge-new text-center">{error}</p>}
          </div>

          <p className="font-body text-body-sm text-text-secondary text-center">
            Use your approved Google account. Admin access is granted by server-side admin email allowlist.
          </p>
        </div>
      </section>

      <footer className="text-center font-mono text-mono-xs text-text-secondary">
        WebAtlas Editorial Directory · Admin Authentication
      </footer>
    </main>
  );
}
