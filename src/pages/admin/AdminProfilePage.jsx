import { useAuth } from '../../context/AuthContext';

export default function AdminProfilePage() {
  const { user, logout } = useAuth();
  return (
    <main className="flex-1 p-md lg:p-xl max-w-4xl w-full mx-auto space-y-lg">
      <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
        <h2 className="font-display text-headline-sm text-on-surface">Personal Profile</h2>
        <div className="flex flex-wrap items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <img src={user?.avatar_url || '/images/curator_avatar_1.jpg'} alt={user?.name || 'Admin'} className="w-16 h-16 rounded-full object-cover border border-border" />
            <div>
              <p className="font-label text-label-lg text-on-surface">{user?.name || 'Admin'}</p>
              <p className="font-mono text-mono-xs text-text-secondary">{user?.email || ''} · Role: {user?.role || 'admin'}</p>
            </div>
          </div>
          <button type="button" onClick={logout} className="px-md py-1.5 rounded-full bg-badge-new text-on-badge-new font-label text-label-md hover:opacity-90">Sign out</button>
        </div>
      </section>

      <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
        <h2 className="font-display text-headline-sm text-on-surface">Authentication</h2>
        <div className="p-md rounded-xl bg-background border border-dashed border-border space-y-xs">
          <p className="font-label text-label-md text-on-surface">Google OAuth only</p>
          <p className="font-body text-body-sm text-text-secondary">This admin account uses Google sign-in. Password and 2FA are managed by your Google account.</p>
        </div>
      </section>

      <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-headline-sm text-on-surface">Active Session</h2>
        </div>
        <div className="divide-y divide-border font-body text-body-sm">
          <div className="py-3 flex items-center justify-between gap-md">
            <div><p className="font-label text-label-md text-on-surface">Current browser session</p><p className="font-mono text-mono-xs text-text-secondary">Signed in with Google · {user?.email || ''}</p></div>
            <span className="font-mono text-mono-xs px-2 py-0.5 rounded-full bg-accent-surface text-primary border border-border">Active</span>
          </div>
        </div>
      </section>
    </main>
  );
}
