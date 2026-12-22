import { Link } from 'react-router-dom';
import { useConsent } from '../../hooks/useConsent.js';

export default function Footer() {
  const { openPreferences } = useConsent();
  return (
    <footer className="relative z-10 bg-surface-secondary/70 backdrop-blur-xl py-gutter-xl px-page-mobile lg:px-page-desktop mt-gutter-xl border-t border-border/40">
      <div className="max-w-[1344px] mx-auto flex flex-col gap-gutter-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <span className="font-headline text-headline-sm text-on-surface">WebAtlas Showcase</span>
            <span className="font-mono text-mono-sm text-on-surface-secondary">showcase.webatlas.top</span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-xl font-label text-label-sm text-on-surface-secondary">
            <Link to="/" className="hover:text-on-surface transition-colors">Discover</Link>
            <Link to="/trending" className="hover:text-on-surface transition-colors">Weekly Challenges</Link>
            <Link to="/submit" className="hover:text-on-surface transition-colors">Submit a Website</Link>
            <Link to="/about" className="hover:text-on-surface transition-colors">About</Link>
            <Link to="/blog" className="hover:text-on-surface transition-colors">Blog</Link>
          </nav>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pt-gutter-md border-t border-border/50">
          <p className="font-mono text-mono-sm text-on-surface-secondary">WebAtlas · Independent Internet Directory</p>
          <div className="flex items-center gap-gutter-md flex-wrap">
            <Link to="/privacy" className="font-mono text-mono-sm text-on-surface-secondary hover:text-on-surface transition-colors">Privacy</Link>
            <Link to="/terms" className="font-mono text-mono-sm text-on-surface-secondary hover:text-on-surface transition-colors">Terms</Link>
            <Link to="/cookies" className="font-mono text-mono-sm text-on-surface-secondary hover:text-on-surface transition-colors">Cookies</Link>
            <button type="button" onClick={openPreferences} className="font-mono text-mono-sm text-on-surface-secondary hover:text-on-surface transition-colors">Cookie Settings</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
