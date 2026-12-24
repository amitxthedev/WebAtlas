import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bookmark, Menu, Plus, Search, X } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useSaved } from '../../context/SavedContext';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { label: 'Explore', to: '/explore' },
  { label: 'Categories', to: '/lists' },
  { label: 'Trending', to: '/trending' },
  { label: 'New Resources', to: '/new' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contributors', to: '/contributors' },
  { label: 'Communities', to: '/communities' },
  { label: 'Collections', to: '/collections' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { savedIds } = useSaved();
  const { user } = useAuth();
  const navigate = useNavigate();

  const close = () => setOpen(false);

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-[100] bg-surface/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl h-16 flex items-center justify-between gap-md">
        <Link
          to="/"
          className="flex items-center shrink-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          aria-label="WebAtlas home"
          onClick={close}
        >
          <BrandLogo className="h-7 sm:h-8 w-auto transition-transform duration-[150ms] group-hover:scale-[1.02]" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-label text-label-md transition-colors duration-[150ms] whitespace-nowrap ${
                  isActive ? 'text-on-background' : 'text-text-secondary hover:text-on-background'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-sm shrink-0">
          <button
            type="button"
            aria-label="Search WebAtlas"
            onClick={() => { close(); navigate('/search'); }}
            className="inline-flex items-center gap-sm h-9 px-sm sm:px-md rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-[150ms]"
          >
            <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline font-label text-label-md">Search</span>
            <kbd className="hidden md:inline font-mono text-mono-xs text-text-secondary border border-border rounded-full px-1.5">/</kbd>
          </button>

          <button
            type="button"
            aria-label="Saved resources"
            onClick={() => { close(); navigate('/saved'); }}
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-[150ms]"
          >
            <Bookmark className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            {savedIds.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
            )}
          </button>

          <Link
            to="/submit"
            className="group hidden sm:inline-flex items-center justify-center gap-xs h-9 px-md rounded-full bg-primary text-on-primary hover:bg-primary-hover shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] font-label text-label-md transition-all duration-[150ms] whitespace-nowrap"
            onClick={close}
          >
            <Plus className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:rotate-90" strokeWidth={2} aria-hidden="true" />
            <span>Submit Resource</span>
          </Link>

          <Link
            to="/account"
            className="hidden md:inline-flex items-center justify-center gap-xs h-9 px-md rounded-full border border-border bg-surface/60 text-on-background hover:bg-surface-elevated hover:border-text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] font-label text-label-md transition-all duration-[150ms] whitespace-nowrap"
            onClick={close}
          >
            {user ? (
              <>
                {user.avatar_url ? <img src={user.avatar_url} alt="" className="w-5 h-5 rounded-full object-cover" referrerPolicy="no-referrer" /> : <span className="w-5 h-5 rounded-full bg-primary/20 text-primary inline-flex items-center justify-center text-[10px] font-mono">{(user.name || 'U').charAt(0).toUpperCase()}</span>}
                <span className="max-w-[120px] truncate">{user.name?.split(' ')[0] || 'Account'}</span>
              </>
            ) : 'Sign In'}
          </Link>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface text-on-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            {open ? <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" /> : <Menu className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>
      </div>

          </header>

    {/* Mobile drawer */}
      <div className={`lg:hidden fixed inset-0 z-[200] ${open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!open}>
        <button
          type="button"
          aria-label="Close menu overlay"
          onClick={close}
          className={`absolute inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          id="mobile-menu"
          className={`absolute top-0 left-0 bottom-0 w-[min(86vw,340px)] bg-surface border-r border-border shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${open ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="h-16 px-md flex items-center justify-between border-b border-border/80">
            <Link to="/" onClick={close} aria-label="WebAtlas home" className="inline-flex items-center">
              <BrandLogo className="h-7 w-auto" />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface text-on-surface"
            >
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="p-md flex flex-col gap-1">
            <NavLink to="/" onClick={close} end className={({isActive}) => `font-body text-body-md px-sm py-3 rounded-lg transition-all duration-300 ${open ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'} ${isActive ? 'text-on-background bg-surface-elevated' : 'text-text-secondary hover:text-on-background hover:bg-surface-elevated/60'}`}>Home</NavLink>
            {navItems.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={close}
                style={{ transitionDelay: open ? `${(idx + 1) * 35}ms` : '0ms' }}
                className={({ isActive }) =>
                  `font-body text-body-md px-sm py-3 rounded-lg transition-all duration-300 ${open ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'} ${isActive ? 'text-on-background bg-surface-elevated' : 'text-text-secondary hover:text-on-background hover:bg-surface-elevated/60'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="absolute left-0 right-0 bottom-0 p-md border-t border-border bg-surface space-y-sm">
            <Link to="/submit" onClick={close} className="w-full inline-flex items-center justify-center gap-xs h-10 px-md rounded-full bg-primary text-on-primary font-label text-label-md">
              <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              Submit Resource
            </Link>
            <Link to="/account" onClick={close} className="w-full inline-flex items-center justify-center gap-xs h-10 px-md rounded-full border border-border bg-surface font-label text-label-md text-on-surface">
              {user ? (
                <>
                  {user.avatar_url ? <img src={user.avatar_url} alt="" className="w-5 h-5 rounded-full object-cover" referrerPolicy="no-referrer" /> : null}
                  <span className="truncate">{user.name || 'Account'}</span>
                </>
              ) : 'Sign In'}
            </Link>
          </div>
        </div>
      </div>

    </>
  );
}
