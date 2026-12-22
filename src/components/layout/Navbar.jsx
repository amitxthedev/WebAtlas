import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bookmark, Compass, FolderOpen, LayoutGrid, Menu, Plus, Search, Trophy, X } from 'lucide-react';
import { useSaved } from '../../context/SavedContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { resourceLogo } from '../../utils/image';

const navItems = [
  { label: 'Discover', to: '/', icon: Compass, end: true },
  { label: 'Categories', to: '/lists', icon: LayoutGrid },
  { label: 'Collections', to: '/collections', icon: FolderOpen },
  { label: 'Trending', to: '/trending', icon: Trophy },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  const { savedIds } = useSaved();
  const { user, openAuth } = useAuth();
  const { resources } = useData();
  const navigate = useNavigate();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e) => { if (e.key === 'Escape') setSearchOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); };
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return resources.slice(0, 6);
    return resources.filter((r) => [r.name, r.description, r.domain, r.categoryLabel, r.type, r.pricing].filter(Boolean).some((v) => String(v).toLowerCase().includes(term))).slice(0, 8);
  }, [q, resources]);

  const go = (id) => { setSearchOpen(false); setQ(''); navigate(`/resource/${id}`); };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] h-16 bg-surface/75 backdrop-blur-xl px-page-mobile lg:px-page-desktop border-b border-border/40">
        <div className="max-w-[1344px] mx-auto h-full flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-2xl min-w-0">
            <Link to="/" className="flex items-center gap-gutter-sm text-on-surface shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-sm" aria-label="WebAtlas home" onClick={close}>
              <img src="/images/brand-logo-final.png" alt="WebAtlas" className="h-8 w-auto object-contain" />
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-surface-elevated/55 backdrop-blur-xl border border-border/70">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `group px-3.5 py-1.5 rounded-full font-label text-label-sm inline-flex items-center gap-1.5 transition-all duration-200 active:scale-[0.97] whitespace-nowrap ${isActive ? 'bg-ink-primary text-on-ink-primary shadow-sm' : 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/60'}`}>
                    <Icon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.8} aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
            <button type="button" aria-label="Search websites" onClick={() => setSearchOpen(true)} className="hidden md:flex items-center h-9 w-44 lg:w-56 xl:w-64 px-gutter-md rounded-lg bg-surface-elevated/60 backdrop-blur-md border border-border/70 text-on-surface-secondary gap-gutter-sm hover:border-border-strong transition-colors min-w-0">
              <Search className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span className="text-body-sm text-on-surface-secondary flex-1 text-left truncate">Search websites...</span>
              <kbd className="font-mono text-mono-sm text-on-surface-secondary hidden xl:inline">Ctrl K</kbd>
            </button>

            <button type="button" aria-label="Search" onClick={() => setSearchOpen(true)} className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-elevated/60 backdrop-blur-md border border-border/70 text-on-surface-secondary hover:text-on-surface shrink-0">
              <Search className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            </button>

            <Link to="/submit" className="group h-9 px-gutter-md sm:px-gutter-lg rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md hover:bg-on-surface/90 active:scale-[0.97] transition-all duration-200 shadow-sm inline-flex items-center gap-gutter-xs whitespace-nowrap" onClick={close}>
              <Plus className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" strokeWidth={2.2} aria-hidden="true" />
              <span>Submit<span className="hidden sm:inline"> a Website</span></span>
            </Link>

            <button type="button" aria-label="Saved projects" onClick={() => { close(); navigate('/saved'); }} className="relative h-9 w-9 rounded-lg bg-surface-elevated/60 backdrop-blur-md border border-border/70 text-on-surface-secondary hover:text-on-surface hover:border-border-strong inline-flex items-center justify-center transition-colors shrink-0">
              <Bookmark className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              {savedIds.length > 0 && <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-neon-cyan" />}
            </button>

            {user ? (
              <Link to="/account" aria-label="Account" className="hidden sm:flex items-center gap-gutter-xs shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue" onClick={close}>
                {user?.avatar_url ? (
                  <img src={user.avatar_url} alt={user.name || 'Account'} className="w-8 h-8 rounded-full object-cover border border-border-strong hover:border-electric-blue transition-colors" referrerPolicy="no-referrer" />
                ) : (
                  <span className="w-8 h-8 rounded-full bg-surface-elevated border border-border-strong text-on-surface-secondary hover:text-on-surface hover:border-electric-blue transition-colors inline-flex items-center justify-center font-mono text-mono-sm">{(user?.name || 'U').charAt(0).toUpperCase()}</span>
                )}
              </Link>
            ) : (
              <button type="button" aria-label="Sign in" onClick={() => { close(); openAuth(); }} className="hidden sm:flex w-8 h-8 rounded-full bg-surface-elevated border border-border-strong text-on-surface-secondary hover:text-on-surface hover:border-electric-blue transition-colors items-center justify-center font-mono text-mono-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue">
                U
              </button>
            )}

            <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)} className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-elevated/60 backdrop-blur-md border border-border/70 text-on-surface shrink-0">
              {open ? <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" /> : <Menu className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-[300]">
          <button type="button" aria-label="Close search" className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
          <div className="relative max-w-2xl mx-auto mt-[10vh] px-page-mobile">
            <div className="rounded-xl border border-border/80 bg-surface-card/95 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-gutter-sm px-gutter-lg h-14 border-b border-border/60">
                <Search className="w-4 h-4 text-on-surface-secondary shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search websites, tools, categories..." aria-label="Search websites" className="w-full bg-transparent border-0 p-0 text-body-md text-on-surface placeholder-on-surface-secondary focus:ring-0" />
                <button type="button" onClick={() => setSearchOpen(false)} className="text-on-surface-secondary hover:text-on-surface font-mono text-mono-sm px-2 py-1 rounded border border-border/70">Esc</button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-2">
                {results.length === 0 ? (
                  <p className="px-gutter-md py-gutter-xl text-body-sm text-on-surface-secondary">No results found.</p>
                ) : (
                  results.map((r) => (
                    <button key={r.id} type="button" onClick={() => go(r.id)} className="w-full flex items-center gap-gutter-md px-gutter-md py-gutter-md rounded-lg hover:bg-surface-elevated/70 text-left transition-colors">
                      <img src={resourceLogo(r)} alt="" className="w-8 h-8 rounded-md object-contain bg-surface-elevated border border-border/60 p-1 shrink-0" loading="lazy" />
                      <div className="min-w-0 flex-1">
                        <p className="font-label text-label-md text-on-surface truncate">{r.name}</p>
                        <p className="text-body-sm text-on-surface-secondary truncate">{r.description || r.domain}</p>
                      </div>
                      <span className="font-mono text-mono-sm text-on-surface-secondary shrink-0 hidden sm:inline">{r.categoryLabel || r.type}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`lg:hidden fixed inset-0 z-[200] ${open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!open}>
        <button type="button" aria-label="Close menu overlay" onClick={close} className={`absolute inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
        <div id="mobile-menu" className={`absolute top-0 left-0 bottom-0 w-[min(86vw,340px)] bg-surface border-r border-border shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="h-16 px-page-mobile flex items-center justify-between border-b border-border/80">
            <Link to="/" onClick={close} aria-label="WebAtlas home" className="flex items-center gap-gutter-sm">
              <img src="/images/brand-logo-final.png" alt="WebAtlas" className="h-8 w-auto object-contain" />
            </Link>
            <button type="button" aria-label="Close menu" onClick={close} className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border/70 bg-surface-elevated/60 text-on-surface">
              <X className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="p-gutter-lg flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} end={item.end} onClick={close} className={({isActive}) => `flex items-center gap-gutter-sm font-label text-label-md px-gutter-md py-3 rounded-lg transition-colors ${isActive ? 'text-on-surface bg-surface-elevated/70 border border-border/70' : 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40'}`}>
                  <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            <NavLink to="/saved" onClick={close} className={({isActive}) => `flex items-center gap-gutter-sm font-label text-label-md px-gutter-md py-3 rounded-lg transition-colors ${isActive ? 'text-on-surface bg-surface-elevated/70 border border-border/70' : 'text-on-surface-secondary hover:text-on-surface hover:bg-surface-elevated/40'}`}>
              <Bookmark className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Saved</span>
            </NavLink>
          </nav>
          <div className="absolute left-0 right-0 bottom-0 p-gutter-lg border-t border-border bg-surface space-y-sm">
            <Link to="/submit" onClick={close} className="w-full inline-flex items-center justify-center gap-xs h-10 px-md rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md">
              <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              Submit a Website
            </Link>
            {user ? (
              <Link to="/account" onClick={close} className="w-full inline-flex items-center justify-center gap-xs h-10 px-md rounded-full border border-border/70 bg-surface-elevated/60 font-label text-label-md text-on-surface">
                {user.name || 'Account'}
              </Link>
            ) : (
              <button type="button" onClick={() => { close(); openAuth(); }} className="w-full inline-flex items-center justify-center gap-xs h-10 px-md rounded-full border border-border/70 bg-surface-elevated/60 font-label text-label-md text-on-surface">
                Sign in
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
