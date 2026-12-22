import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useConsent } from '../../hooks/useConsent.js';

const explore = [
  { label: 'Discover', to: '/' },
  { label: 'Categories', to: '/lists' },
  { label: 'Collections', to: '/collections' },
  { label: 'Trending', to: '/trending' },
];

const product = [
  { label: 'Submit a website', to: '/submit' },
  { label: 'Challenges', to: '/daily' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
];

const legal = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Cookies', to: '/cookies' },
];

export default function Footer() {
  const { openPreferences } = useConsent();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-auto border-t border-border/40 bg-surface/60 backdrop-blur-xl">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent" />
      <div className="max-w-[1344px] mx-auto px-page-mobile lg:px-page-desktop py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 text-on-surface">
              <span className="w-9 h-9 rounded-xl bg-ink-primary text-on-ink-primary flex items-center justify-center font-mono text-mono-md font-bold">W</span>
              <div>
                <p className="font-headline text-headline-sm text-on-surface leading-none">WebAtlas</p>
                <p className="font-mono text-mono-sm text-on-surface-secondary mt-1">Showcase</p>
              </div>
            </Link>
            <p className="text-body-sm text-on-surface-secondary max-w-sm leading-relaxed">
              A curated place to discover useful websites, tools, and products across the internet.
            </p>
            <a href="https://webatlas.top" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-secondary hover:text-on-surface transition-colors">
              <span>webatlas.top</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <p className="font-mono text-mono-sm text-on-surface-secondary uppercase tracking-[0.08em]">Explore</p>
              <ul className="mt-4 space-y-3">
                {explore.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-body-sm text-on-surface-secondary hover:text-on-surface transition-colors">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-mono-sm text-on-surface-secondary uppercase tracking-[0.08em]">Product</p>
              <ul className="mt-4 space-y-3">
                {product.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-body-sm text-on-surface-secondary hover:text-on-surface transition-colors">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-mono-sm text-on-surface-secondary uppercase tracking-[0.08em]">Legal</p>
              <ul className="mt-4 space-y-3">
                {legal.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-body-sm text-on-surface-secondary hover:text-on-surface transition-colors">{item.label}</Link>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={openPreferences} className="text-body-sm text-on-surface-secondary hover:text-on-surface transition-colors text-left">Cookie settings</button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-mono-sm text-on-surface-secondary">© {year} WebAtlas. All rights reserved.</p>
          <p className="font-mono text-mono-sm text-on-surface-secondary">Built for discovering the web.</p>
        </div>
      </div>
    </footer>
  );
}
