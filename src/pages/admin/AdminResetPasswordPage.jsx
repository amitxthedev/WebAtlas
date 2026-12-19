import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound } from 'lucide-react';

export default function AdminResetPasswordPage() {
  return (
    <main className="min-h-screen flex flex-col justify-between p-md lg:p-xl bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
        <Link to="/admin/login" className="inline-flex items-center gap-sm text-text-secondary hover:text-on-surface font-label text-label-md transition-colors">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          <span>Back to Sign In</span>
        </Link>
      </div>
      <section className="w-full max-w-md mx-auto my-xl">
        <div className="bg-surface border border-border rounded-2xl p-xl space-y-lg text-center">
          <div className="w-11 h-11 rounded-2xl bg-accent-surface border border-border flex items-center justify-center mx-auto text-primary">
            <KeyRound className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <h1 className="font-display text-headline-md text-on-surface">Google sign-in only</h1>
          <p className="font-body text-body-sm text-text-secondary">WebAtlas admin uses Google OAuth. Password reset is not used. Sign in with your approved Google account.</p>
          <Link to="/admin/login" className="inline-flex items-center justify-center gap-sm bg-primary text-on-primary hover:bg-primary-hover py-2.5 px-lg rounded-full font-label text-label-lg transition-colors">Continue to Google Sign In</Link>
        </div>
      </section>
      <footer className="text-center font-mono text-mono-xs text-text-secondary">WebAtlas Editorial Directory · Account Recovery</footer>
    </main>
  );
}
