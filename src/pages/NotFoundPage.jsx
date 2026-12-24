import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFoundPage({
  title = 'Page not found',
  message = "The page you're looking for doesn't exist or has been moved.",
  backTo = '/',
  backLabel = 'Go home',
}) {
  return (
    <main className="bg-surface">
      <SEO title={title} description={message} path="/404" noindex={true} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-3xl min-h-[60vh] flex items-center">
          <div className="max-w-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider mb-sm">404</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight mb-md">{title}</h1>
            <p className="font-body text-body-lg text-text-secondary mb-xl">{message}</p>
            <div className="flex flex-wrap items-center gap-sm">
              <Link to={backTo} className="inline-flex items-center gap-sm h-12 px-xl rounded-full bg-primary text-on-primary font-label text-label-lg btn-primary-animated">
                <span>{backLabel}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link to="/search" className="inline-flex items-center gap-sm h-12 px-xl rounded-full border border-border bg-surface text-on-surface hover:border-text-muted font-label text-label-lg transition-colors duration-[150ms]">
                <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Search resources</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
