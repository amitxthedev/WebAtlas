import { Link, NavLink } from 'react-router-dom';
import { Bookmark, Compass, Flame, FolderOpen, LayoutGrid, PlusCircle, TrendingUp, Trophy } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useSaved } from '../../context/SavedContext';

const navItems = [
  { label: 'Feed', to: '/', icon: Flame, end: true },
  { label: 'Trending', to: '/trending', icon: TrendingUp },
  { label: 'Categories', to: '/lists', icon: LayoutGrid },
  { label: 'Collections', to: '/collections', icon: FolderOpen },
  { label: 'Challenges', to: '/daily', icon: Trophy, dot: true },
  { label: 'Saved', to: '/saved', icon: Bookmark, saved: true },
];

const categoryLinks = [
  { label: 'AI Applications', to: '/categories/ai-ml' },
  { label: 'Developer Tools', to: '/categories/developer-tools' },
  { label: 'Productivity', to: '/categories/productivity' },
  { label: 'Design & UI', to: '/categories/design-ui' },
  { label: 'Learning', to: '/categories/learning-courses' },
];

export default function LeftSidebar() {
  const { resources } = useData();
  const { savedIds } = useSaved();

  return (
    <aside className="hidden lg:flex fixed top-16 left-0 bottom-0 w-[240px] z-20 flex-col border-r border-border/60 bg-surface/80 backdrop-blur-xl" aria-label="Discovery navigation">
      <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-xl">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-on-surface-secondary uppercase px-gutter-md mb-gutter-xs">Discovery</span>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-gutter-md py-gutter-sm rounded-lg font-label text-label-md flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-surface-elevated/70 border border-border/70 text-on-surface'
                      : 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40 border border-transparent'
                  }`
                }
              >
                <span className="inline-flex items-center gap-gutter-sm">
                  <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  {item.label}
                </span>
                {item.saved ? (
                  <span className="font-mono text-mono-sm text-on-surface-secondary">{savedIds.length}</span>
                ) : item.end ? (
                  <span className="font-mono text-mono-sm text-on-surface-secondary">{resources.length || 0}</span>
                ) : item.dot ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" aria-hidden="true" />
                ) : null}
              </NavLink>
            );
          })}
        </div>

        <div className="pt-gutter-xl mt-gutter-xl border-t border-border/50 flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-on-surface-secondary uppercase px-gutter-md mb-gutter-xs">Categories</span>
          {categoryLinks.map((c) => (
            <NavLink
              key={c.to}
              to={c.to}
              className={({ isActive }) =>
                `px-gutter-md py-1.5 rounded-md text-body-sm transition-colors ${
                  isActive ? 'text-on-surface bg-surface-elevated/40' : 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/30'
                }`
              }
            >
              {c.label}
            </NavLink>
          ))}
          <Link to="/categories" className="px-gutter-md py-1.5 rounded-md text-body-sm text-electric-blue hover:text-neon-cyan transition-colors mt-1">
            View all categories
          </Link>
        </div>

        <div className="pt-gutter-xl mt-gutter-xl border-t border-border/50">
          <Link to="/submit" className="w-full inline-flex items-center justify-center gap-gutter-sm h-10 rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md hover:bg-on-surface/90 transition-colors">
            <PlusCircle className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            <span>Submit a website</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
