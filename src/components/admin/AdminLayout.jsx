import { useEffect, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../utils/api.js';
import { Activity, BarChart3, Bell, FileText, Globe, Inbox, Layers, LayoutDashboard, Menu, Radar, ScrollText, Search, Settings, Sparkles, Tag, Users, X } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import RouteLoadingBar from '../common/RouteLoadingBar.jsx';

const navItemsBase = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  { label: 'Resources', to: '/admin/resources', icon: Globe, badgeKey: 'resources' },
  { label: 'AI Skills', to: '/admin/ai-skills', icon: Sparkles, badgeKey: 'ai_skills' },
  { label: 'Blogs', to: '/admin/blogs', icon: FileText, badgeKey: 'blogs' },
  { label: 'Submissions', to: '/admin/submissions', icon: Inbox, badgeKey: 'submissions', accent: true },
  { label: 'Collections', to: '/admin/collections', icon: Layers },
  { label: 'Categories', to: '/admin/categories', icon: Tag },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Site Health', to: '/admin/broken-links', icon: Activity },
  { label: 'Audit Log', to: '/admin/audit-log', icon: ScrollText },
  { label: 'Search Insights', to: '/admin/search-insights', icon: Search },
  { label: 'GEO Monitoring', to: '/admin/geo-monitoring', icon: Radar },
  { label: 'Site Settings', to: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
  const [counts, setCounts] = useState({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    api('/api/admin/counts')
      .then((d) => setCounts((d && (d.counts || d)) || {}))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setIsDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isDrawerOpen]);

  const navItems = navItemsBase.map((item) => ({
    ...item,
    badge: item.badgeKey ? (counts[item.badgeKey] || 0) : 0,
  }));

  const closeDrawer = () => setIsDrawerOpen(false);
  const pendingCount = counts.submissions || 0;
  const pageLabel = navItems.find((item) => item.end ? location.pathname === item.to : location.pathname.startsWith(item.to))?.label || 'Admin';

  return (
    <div className="min-h-screen bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      <RouteLoadingBar />
      <div className="min-h-screen bg-background">
        <div
          className={`fixed inset-0 z-40 bg-black/70 lg:hidden transition-opacity duration-[150ms] ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          aria-hidden={!isDrawerOpen}
          onClick={closeDrawer}
        />

        {/* Left Sidebar (fixed) */}
        <aside
          id="admin-sidebar"
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border flex flex-col justify-between min-h-screen transition-transform duration-[150ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        >
          <div>
            <div className="h-16 px-lg flex items-center justify-between border-b border-border">
              <Link to="/admin" className="flex items-center gap-sm min-w-0">
                <BrandLogo className="h-6 w-auto" />
                <span className="font-mono text-mono-xs uppercase tracking-wider px-2 py-0.5 rounded-sm bg-accent-surface text-on-accent-surface border border-border">Admin</span>
              </Link>
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={closeDrawer}
                className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-on-surface"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Admin Navigation" className="p-md space-y-xs overflow-y-auto max-h-[calc(100vh-140px)]">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-md py-2.5 rounded-xl font-label text-label-md transition-colors ${
                        isActive
                          ? 'bg-accent-surface text-primary border border-border'
                          : 'text-text-secondary hover:text-on-surface hover:bg-surface-elevated border border-transparent'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-sm min-w-0">
                          <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.badge > 0 ? (
                          <span className={`font-mono text-mono-xs px-1.5 py-0.5 rounded-full tabular-nums ${item.accent ? 'bg-primary text-on-primary' : (isActive ? 'text-primary' : 'text-text-secondary')}`}>
                            {item.badge}
                          </span>
                        ) : null}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="p-md border-t border-border">
            <div className="flex items-center justify-between gap-sm p-sm rounded-xl bg-surface-elevated border border-border">
              <div className="flex items-center gap-sm min-w-0">
                <div className="w-8 h-8 rounded-full bg-accent-surface border border-border flex items-center justify-center font-display text-body-sm text-primary shrink-0 overflow-hidden">
                  {user?.avatar_url ? <img src={user.avatar_url} alt={user?.name || 'Admin'} className="w-full h-full object-cover" /> : (user?.name?.charAt(0) || 'A')}
                </div>
                <div className="min-w-0">
                  <p className="font-label text-label-md text-on-surface truncate">{user?.name || 'Amit Raj'}</p>
                  <p className="font-mono text-mono-xs text-text-secondary truncate">{user?.email || 'admin@webatlas'}</p>
                </div>
              </div>
              <Link to="/blog" title="View Public Blog" className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-on-surface hover:bg-surface shrink-0">
                <Globe className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="min-w-0 lg:pl-64 flex flex-col min-h-screen">
          <header className="sticky top-0 z-30 h-16 bg-surface/95 backdrop-blur-md border-b border-border px-md lg:px-xl flex items-center justify-between gap-md">
            <div className="flex items-center gap-md min-w-0">
              <button
                type="button"
                aria-label="Open navigation"
                onClick={() => setIsDrawerOpen(true)}
                className="lg:hidden w-9 h-9 rounded-lg border border-border bg-surface-elevated flex items-center justify-center text-on-surface"
              >
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-xs font-mono text-mono-xs text-text-secondary">
                  <span>WebAtlas Admin</span><span>/</span><span className="text-on-surface">{pageLabel}</span>
                </div>
                <h1 className="font-display text-headline-sm text-on-surface truncate">{pageLabel}</h1>
              </div>
            </div>
            <div className="flex items-center gap-sm">
              <Link to="/admin/blogs/new" className="hidden sm:inline-flex items-center gap-xs bg-primary text-on-primary hover:bg-primary-hover px-md py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap">
                <FileText className="w-4 h-4" strokeWidth={1.5} />
                <span>New Blog</span>
              </Link>
              <Link to="/admin/submissions?status=pending" aria-label="Notifications" className="relative w-9 h-9 rounded-full border border-border bg-background text-text-secondary hover:text-on-surface flex items-center justify-center">
                <Bell className="w-4 h-4" strokeWidth={1.5} />
                {pendingCount > 0 && <span className="w-2 h-2 rounded-full bg-primary absolute top-1.5 right-2"></span>}
              </Link>
              <div className="w-9 h-9 rounded-full bg-accent-surface border border-border flex items-center justify-center font-display text-body-sm text-primary shrink-0 overflow-hidden">
                {user?.avatar_url ? <img src={user.avatar_url} alt={user?.name || 'Admin'} className="w-full h-full object-cover" /> : (user?.name?.charAt(0) || 'A')}
              </div>
            </div>
          </header>

          <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
