import { useEffect, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../utils/api.js';
import { Activity, BarChart3, Bell, Globe, Inbox, Layers, LayoutDashboard, Menu, Radar, ScrollText, Search, Settings, Tag, Users, X } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import RouteLoadingBar from '../common/RouteLoadingBar.jsx';

const navItemsBase = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  { label: 'Resources', to: '/admin/resources', icon: Globe, badgeKey: 'resources' },
  { label: 'Submissions', to: '/admin/submissions', icon: Inbox, badgeKey: 'submissions', accent: true },
  { label: 'Collections', to: '/admin/collections', icon: Layers },
  { label: 'Categories', to: '/admin/categories', icon: Tag },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Site Health', to: '/admin/broken-links', icon: Activity },
  { label: 'Audit Log', to: '/admin/audit-log', icon: ScrollText },
  { label: 'Search Insights', to: '/admin/search-insights', icon: Search },
  { label: 'GEO Monitoring', to: '/admin/geo-monitoring', icon: Radar },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

const pageTitles = {
  '/admin': 'Overview',
  '/admin/analytics': 'Analytics',
  '/admin/resources': 'Resources',
  '/admin/submissions': 'Submissions',
  '/admin/collections': 'Collections',
  '/admin/categories': 'Categories',
  '/admin/users': 'Users & Curators',
  '/admin/settings': 'Settings',
  '/admin/resource-detail': 'Resource Detail',
  '/admin/notifications': 'Notifications',
  '/admin/broken-links': 'Site Health',
  '/admin/audit-log': 'Audit Log',
  '/admin/search-insights': 'Search Insights',
  '/admin/geo-monitoring': 'GEO Monitoring',
  '/admin/profile': 'Profile & Account',
  '/admin/error-states': 'Error State',
};

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [counts, setCounts] = useState({ resources: null, submissions: null });
  useEffect(() => { (async () => { try { const [sum, subs] = await Promise.all([api('/api/analytics/summary'), api('/api/submissions')]); setCounts({ resources: sum?.totalResources ?? 0, submissions: sum?.pendingSubmissions ?? (subs?.items||[]).filter(s=>s.status==='pending').length ?? 0 }); } catch { setCounts({ resources: null, submissions: null }); } })(); }, []);
  const navItems = navItemsBase.map((item) => item.badgeKey ? { ...item, badge: counts[item.badgeKey] == null ? '' : String(counts[item.badgeKey]) } : item);
  const location = useLocation();
  const { user } = useAuth();
  const title = pageTitles[location.pathname] || 'Overview';
  const adminName = user?.name || 'Admin';
  const adminRole = 'Lead Curator';
  const adminAvatar = user?.avatar || 'https://www.gravatar.com/avatar/?d=mp&s=80';

  const Sidebar = ({ mobile = false }) => (
    <div className="flex flex-col justify-between min-h-full h-full">
      <div>
        <div className="h-16 px-lg flex items-center justify-between border-b border-border">
          <Link to="/admin" className="flex items-center gap-sm min-w-0" onClick={() => mobile && setOpen(false)}>
            <BrandLogo className="h-6 w-auto" />
            <span className="font-mono text-mono-xs uppercase tracking-wider px-2 py-0.5 rounded-sm bg-accent-surface text-on-accent-surface border border-border">Admin</span>
          </Link>
          {mobile && (
            <button type="button" aria-label="Close sidebar" onClick={() => setOpen(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-on-surface hover:bg-surface-elevated">
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          )}
        </div>

        <nav aria-label="Admin Navigation" className="p-md space-y-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => mobile && setOpen(false)}
                className={({ isActive }) => `flex items-center justify-between px-md py-2.5 rounded-xl border font-label text-label-md transition-colors ${isActive ? 'bg-accent-surface text-primary border-border' : 'text-text-secondary hover:text-on-surface hover:bg-surface-elevated border-transparent'}`}
              >
                <span className="flex items-center gap-sm min-w-0">
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && <span className={`font-mono text-mono-xs ${item.accent ? 'px-1.5 py-0.5 rounded-full bg-primary text-on-primary' : 'text-text-secondary'}`}>{item.badge}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="p-md border-t border-border">
        <NavLink to="/admin/profile" onClick={() => mobile && setOpen(false)} className="flex items-center gap-sm p-sm rounded-xl bg-surface-elevated border border-border hover:border-text-muted transition-colors">
          <img src={adminAvatar} alt={adminName} referrerPolicy="no-referrer" onError={(e)=>{ e.currentTarget.onerror=null; e.currentTarget.src='https://www.gravatar.com/avatar/?d=mp&s=80'; }} className="w-8 h-8 rounded-full object-cover border border-border bg-surface" />
          <div className="min-w-0">
            <p className="font-label text-label-md text-on-surface truncate">{adminName}</p>
            <p className="font-mono text-mono-xs text-text-secondary truncate">Lead Curator</p>
          </div>
        </NavLink>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      <RouteLoadingBar />
      <div className="min-h-screen flex bg-background">
        <aside className="hidden lg:flex w-64 bg-surface border-r border-border flex-col min-h-screen shrink-0 fixed inset-y-0 left-0 z-40">
          <Sidebar />
        </aside>
        <div className="hidden lg:block w-64 shrink-0" />

        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button type="button" aria-label="Close sidebar overlay" className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
            <aside className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] bg-surface border-r border-border shadow-xl">
              <Sidebar mobile />
            </aside>
          </div>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 h-16 bg-surface/95 backdrop-blur-md border-b border-border px-md lg:px-xl flex items-center justify-between gap-md">
            <div className="flex items-center gap-sm min-w-0">
              <button type="button" aria-label="Open sidebar" onClick={() => setOpen(true)} className="lg:hidden w-9 h-9 rounded-lg border border-border bg-background flex items-center justify-center text-text-secondary hover:text-on-surface">
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-xs font-mono text-mono-xs text-text-secondary">
                  <span>WebAtlas Admin</span>
                  <span>/</span>
                  <span className="text-on-surface truncate">{title}</span>
                </div>
                <h1 className="font-display text-headline-sm text-on-surface truncate">{title}</h1>
              </div>
            </div>

            <div className="flex items-center gap-sm">
              <label className="relative hidden md:block">
                <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
                <input type="search" placeholder="Search admin..." className="w-56 bg-background border border-border rounded-full pl-9 pr-md py-1.5 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0 outline-none" />
              </label>
              <NavLink to="/admin/notifications" aria-label="Notifications" className="relative w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center text-text-secondary hover:text-on-surface">
                <Bell className="w-4 h-4" strokeWidth={1.5} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-primary" />
              </NavLink>
            </div>
          </header>

          <Outlet />
        </div>
      </div>
    </div>
  );
}
