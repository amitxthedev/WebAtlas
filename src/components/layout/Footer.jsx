import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useConsent } from '../../hooks/useConsent.js';
import { useData } from '../../context/DataContext';

export default function Footer() {
  const { openPreferences } = useConsent();
  const { resources, categories, collections } = useData();
  const featuredSites = (resources.filter((r) => r.featured).length ? resources.filter((r) => r.featured) : resources).slice(0, 6);
  const newThisWeek = [...resources].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 6);
  const footerCollections = collections.slice(0, 5);
  const footerCommunities = resources.filter((r) => r.category === 'communities-forums' || r.categoryLabel === 'Communities & Forums').slice(0, 3);
  const footerCategories = categories.filter((c) => c.id !== 'all').slice(0, 6);
  return (
    <footer id="submit" className="bg-black py-2xl lg:py-3xl">
      <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
        {/* Top Brand & Action Band */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-xl pb-2xl border-b border-dashed border-border/80">
          <div className="max-w-md space-y-md">
            <div className="flex items-center">
              <Link to="/" className="inline-flex items-center" aria-label="WebAtlas home">
                <BrandLogo className="h-7 w-auto" />
              </Link>
            </div>
            <p className="font-body text-body-sm text-text-secondary text-pretty">
              An editorial gateway to the internet. Useful websites, independent tools, and communities worth knowing—indexed without ads or algorithmic feeds.
            </p>
            <div className="space-y-2xs pt-xs">
              <p className="font-body text-body-sm text-text-secondary">
                Curated by <span className="text-on-surface">WebAtlas Editorial</span>
              </p>
              <p className="font-mono text-mono-xs text-text-secondary">
                Updated weekly · Hand-tested links
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-md md:pt-xs">
            <Link to="/new" className="inline-flex items-center gap-xs bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated px-md py-1.5 rounded-full font-label text-label-md transition-colors duration-[150ms]">
              <span>Weekly Digest</span>
            </Link>
            <Link to="/submit" className="group inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-[150ms]">
              <span>Submit Resource</span>
              <span className="w-6 h-6 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>

        {/* 6-Column Directory Index */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-lg gap-y-xl py-2xl border-b border-dashed border-border/80">
          <div className="space-y-md">
            <h3 className="font-label text-label-lg text-on-background">Explore</h3>
            <ul className="space-y-sm">
              <li><Link to="/trending" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Popular Sites</Link></li>
              <li><Link to="/daily" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Hidden Discoveries</Link></li>
              <li>
                <Link to="/new" className="inline-flex items-center gap-xs font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">
                  <span>Recently Added</span>
                  <span className="bg-red-600 text-white font-mono text-mono-xs px-1.5 py-0.5 rounded leading-none">NEW</span>
                </Link>
              </li>
              <li><Link to="/collections" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Curated Collections</Link></li>
              <li><Link to="/communities" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Communities</Link></li>
              <li><a href="#voices" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Reader Notes</a></li>
            </ul>
          </div>

          <div className="space-y-md">
            <h3 className="font-label text-label-lg text-on-background">Categories</h3>
            <ul className="space-y-sm">
              {footerCategories.map((c) => (
                <li key={c.id}><Link to={`/categories/${c.id}`} className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">{c.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="space-y-md">
            <h3 className="font-label text-label-lg text-on-background">Featured Sites</h3>
            <ul className="space-y-sm">
              {featuredSites.map((r) => (
                <li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">{r.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="space-y-md">
            <h3 className="font-label text-label-lg text-on-background">New This Week</h3>
            <ul className="space-y-sm">
              {newThisWeek.map((r) => (
                <li key={r.id}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-xs font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">
                    <span>{r.name}</span>
                    <span className="bg-red-600 text-white font-mono text-mono-xs px-1.5 py-0.5 rounded leading-none">NEW</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-md">
            <h3 className="font-label text-label-lg text-on-background">Collections</h3>
            <ul className="space-y-sm">
              {footerCollections.map((c) => (
                <li key={c.id}><Link to={`/collections/${c.id}`} className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">{c.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="space-y-lg">
            <div className="space-y-md">
              <h3 className="font-label text-label-lg text-on-background">Directory</h3>
              <ul className="space-y-sm">
                <li><Link to="/about" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">About</Link></li>
                <li><Link to="/blog" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Blog</Link></li>
                <li><Link to="/contributors" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Contributors</Link></li>
                <li><Link to="/contact" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Contact</Link></li>
                <li><Link to="/submit" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Submit a Site</Link></li>
                <li><Link to="/editorial-notes" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Editorial Notes</Link></li>
                <li><Link to="/changelog" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">Changelog</Link></li>
              </ul>
            </div>
            <div className="space-y-md">
              <h3 className="font-label text-label-lg text-on-background">Communities</h3>
              <ul className="space-y-sm">
                {footerCommunities.map((r) => (
                  <li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer" className="font-body text-body-sm text-text-secondary hover:text-on-background transition-colors">{r.name}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm pt-lg">
          <p className="font-mono text-mono-xs text-text-secondary">WebAtlas · Independent Internet Directory</p>
          <div className="flex items-center gap-md flex-wrap">
            <Link to="/privacy" className="font-mono text-mono-xs text-text-secondary hover:text-on-background transition-colors underline underline-offset-2 decoration-border hover:decoration-text-secondary">Privacy</Link>
            <Link to="/terms" className="font-mono text-mono-xs text-text-secondary hover:text-on-background transition-colors underline underline-offset-2 decoration-border hover:decoration-text-secondary">Terms</Link>
            <Link to="/cookies" className="font-mono text-mono-xs text-text-secondary hover:text-on-background transition-colors underline underline-offset-2 decoration-border hover:decoration-text-secondary">Cookies</Link>
            <button type="button" onClick={openPreferences} className="font-mono text-mono-xs text-text-secondary hover:text-on-background transition-colors underline underline-offset-2 decoration-border hover:decoration-text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">
              Cookie Settings
            </button>
            <p className="font-mono text-mono-xs text-text-secondary">Curated with care. No tracking.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

