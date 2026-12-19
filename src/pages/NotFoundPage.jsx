import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage({
  title = 'Page not found',
  message = 'The page you’re looking for doesn’t exist or has been moved.',
  backTo = '/',
  backLabel = 'Go home',
}) {
  return (
    <main className="bg-surface">
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-3xl min-h-[60vh] flex items-center">
          <div className="max-w-xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider mb-md">404</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight mb-md">{title}</h1>
            <p className="font-body text-body-lg text-text-secondary mb-xl text-pretty">{message}</p>
            <Link
              to={backTo}
              className="group inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover pl-lg pr-2 py-2 rounded-full font-label text-label-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-[150ms]"
            >
              <span>{backLabel}</span>
              <span className="w-7 h-7 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
