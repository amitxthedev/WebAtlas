import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BarChart3, Bell, FileText, Globe, Inbox, Layers, LayoutDashboard, Menu, Settings, Tag, Users, X, ExternalLink } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  { label: 'Resources', to: '/admin/resources', icon: Globe, badge: '148' },
  { label: 'Blogs', to: '/admin/blogs', icon: FileText, badge: '6' },
  { label: 'Submissions', to: '/admin/submissions', icon: Inbox, badge: '4', accent: true },
  { label: 'Collections', to: '/admin/collections', icon: Layers },
  { label: 'Categories', to: '/admin/categories', icon: Tag },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export default function AdminBlogShell({ breadcrumb = 'Blogs', title = 'Blogs', actions = null, children }) {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const close = () => setOpen(false);

  return (
    <div className="min-h-screen bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      <div className="min-h-screen flex bg-background">
        <div className={`fixed inset-0 z-40 bg-black/70 lg:hidden ${open ? '' : 'hidden'}`} onClick={close} />

        {/* Left Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border flex flex-col justify-between min-h-screen transition-transform duration-[150ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
          <div>
            <div className="h-16 px-lg flex items-center justify-between border-b border-border">
              <Link to="/admin" className="flex items-center gap-sm min-w-0">
                <BrandLogo className="h-6 w-auto" />
                <span className="font-mono text-mono-sm text-on-surface-secondary px-2 py-0.5 rounded-sm bg-accent-surface text-on-accent-surface border border-border">Admin</span>
              </Link>
              <button type="button" aria-label="Close sidebar" onClick={close} className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-on-surface">
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
            <nav aria-label="Admin Navigation" className="p-md space-y-xs">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isBlog = item.to === '/admin/blogs';
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={() => `flex items-center justify-between px-md py-2.5 rounded-xl font-label text-label-md transition-colors ${isBlog ? 'bg-accent-surface text-primary border border-border' : 'text-text-secondary hover:text-on-surface hover:bg-surface-elevated border border-transparent'}`}
                  >
                    <span className="flex items-center gap-sm"><Icon className="w-4 h-4" strokeWidth={1.5} /><span>{item.label}</span></span>
                    {item.badge ? (
                      item.accent ? <span className="font-mono text-mono-xs px-1.5 py-0.5 rounded-full bg-primary text-on-primary tabular-nums">{item.badge}</span>
                      : <span className={`font-mono text-mono-xs tabular-nums ${isBlog ? 'text-primary' : 'text-text-secondary'}`}>{item.badge}</span>
                    ) : null}
                  </NavLink>
                );
              })}
            </nav>
          </div>
          <div className="p-md border-t border-border">
            <div className="flex items-center justify-between gap-sm p-sm rounded-xl bg-surface-elevated border border-border">
              <div className="flex items-center gap-sm min-w-0">
                <img src={user?.avatar_url || 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=96&h=96&fit=crop&crop=face&auto=format&q=70'} alt={user?.name || 'Amit Raj'} className="w-8 h-8 rounded-full object-cover border border-border shrink-0" />
                <div className="min-w-0">
                  <p className="font-label text-label-md text-on-surface truncate">{user?.name || 'Amit Raj'}</p>
                  <p className="font-mono text-mono-xs text-text-secondary truncate">Founder, WebAtlas</p>
                </div>
              </div>
              <Link to="/blog" title="View Public Blog" className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-on-surface hover:bg-surface shrink-0">
                <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col lg:pl-64">
          <header className="fixed top-0 right-0 left-0 lg:left-64 z-30 h-16 bg-surface/95 backdrop-blur-md border-b border-border px-md lg:px-xl flex items-center justify-between gap-md">
            <div className="flex items-center gap-md min-w-0">
              <button type="button" aria-label="Open navigation" onClick={() => setOpen(true)} className="lg:hidden w-9 h-9 rounded-lg border border-border bg-surface-elevated flex items-center justify-center text-on-surface">
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-xs font-mono text-mono-xs text-text-secondary">
                  <span>WebAtlas Admin</span><span>/</span><span className="text-on-surface">{breadcrumb}</span>
                </div>
                <h1 className="font-display text-headline-sm text-on-surface truncate">{title}</h1>
              </div>
            </div>
            <div className="flex items-center gap-sm">
              {actions}
              <Link to="/admin/submissions?status=pending" aria-label="Notifications" className="relative w-9 h-9 rounded-full border border-border bg-background text-text-secondary hover:text-on-surface flex items-center justify-center">
                <Bell className="w-4 h-4" strokeWidth={1.5} />
                <span className="w-2 h-2 rounded-full bg-primary absolute top-1.5 right-2"></span>
              </Link>
              <img src={user?.avatar_url || 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=96&h=96&fit=crop&crop=face&auto=format&q=70'} alt={user?.name || 'Amit Raj'} className="w-9 h-9 rounded-full object-cover border border-border shrink-0" />
            </div>
          </header>

          <div className="flex-1 pt-16">
            <div className="p-md lg:p-xl max-w-[1440px] w-full mx-auto">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
