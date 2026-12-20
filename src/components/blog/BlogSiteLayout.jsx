import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';

const navItems = [
  { label: 'Explore', to: '/explore' },
  { label: 'All Lists', to: '/lists' },
  { label: 'Blog', to: '/blog' },
  { label: 'Communities', to: '/communities' },
  { label: 'Collections', to: '/collections' },
];

export default function BlogSiteLayout() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="min-h-screen bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary overflow-x-hidden">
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
                end={item.to === '/blog'}
                className={({ isActive }) =>
                  `font-label text-label-md transition-colors duration-[150ms] whitespace-nowrap ${
                    isActive ? 'text-primary' : 'text-text-secondary hover:text-on-background'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-sm shrink-0">
            <Link
              to="/admin/blogs"
              className="hidden md:inline-flex items-center gap-xs h-9 px-md rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface font-label text-label-md transition-colors whitespace-nowrap"
              onClick={close}
            >
              <span>Admin</span>
            </Link>

            <Link
              to="/submit"
              data-component-id="button-with-icon"
              data-component-type="button"
              data-component-variant="with-icon"
              className="group hidden sm:inline-flex items-center justify-center gap-xs h-9 px-md rounded-full bg-primary text-on-primary hover:bg-primary-hover shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] font-label text-label-md transition-all duration-[150ms] whitespace-nowrap"
              onClick={close}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:rotate-90" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
              <span>Submit Resource</span>
            </Link>

            <button
              id="mobile-menu-btn"
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface text-on-surface shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              {open ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><path d="M4 12h16"></path><path d="M4 18h16"></path><path d="M4 6h16"></path></svg>
              )}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!open} className="lg:hidden border-t border-border bg-surface px-md py-md">
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-sm">
            <Link to="/" onClick={close} className="font-label text-label-md text-on-surface py-xs">Home</Link>
            <Link to="/lists" onClick={close} className="font-label text-label-md text-text-secondary py-xs">All Lists</Link>
            <Link to="/blog" onClick={close} className="font-label text-label-md text-primary py-xs">Blog</Link>
            <Link to="/admin/blogs" onClick={close} className="font-label text-label-md text-text-secondary py-xs">Admin Blogs</Link>
          </nav>
        </div>
      </header>

      <div className="pt-16">
        <Outlet />
      </div>

      <footer className="bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-lg flex flex-col sm:flex-row items-center justify-between gap-md">
          <div className="flex items-center gap-md">
            <BrandLogo className="h-6 w-auto opacity-90" />
            <span className="font-mono text-mono-xs text-text-secondary">Human-curated free web resources</span>
          </div>
          <div className="flex items-center gap-lg font-label text-label-md text-text-secondary">
            <Link to="/lists" className="hover:text-on-surface transition-colors">Directory</Link>
            <Link to="/blog" className="text-on-surface">Blog</Link>
            <Link to="/admin/blogs" className="hover:text-on-surface transition-colors">Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
