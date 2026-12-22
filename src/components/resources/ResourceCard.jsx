import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import { useSaved } from '../../context/SavedContext';
import { resourceLogo } from '../../utils/image';

export default function ResourceCard({ resource, showDate = false, className = '' }) {
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(resource.id);

  return (
    <article
      className={`rounded-xl border border-border bg-surface p-lg h-full flex flex-col justify-between gap-md hover:border-text-muted transition-colors duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] ${className}`}
    >
      <div className="flex items-start justify-between gap-md">
        <div className="flex items-center gap-md min-w-0">
          <Link to={`/resource/${resource.id}`} className="shrink-0" aria-label={`Open ${resource.name}`}>
            <img
              src={resourceLogo(resource)}
              alt={`${resource.name} icon`}
              className="w-10 h-10 rounded-md object-contain border border-border bg-white p-1"
              loading="lazy"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-xs">
              <Link to={`/resource/${resource.id}`} className="min-w-0">
                <h3 className="font-display text-headline-sm text-on-surface truncate hover:text-primary transition-colors duration-[150ms]">
                  {resource.name}
                </h3>
              </Link>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${resource.name} website`}
                className="text-text-secondary hover:text-on-surface shrink-0 transition-colors duration-[150ms]"
              >
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
            <p className="font-mono text-mono-xs text-text-secondary truncate">
              {resource.domain}{showDate && resource.date ? ` · ${resource.date}` : ''}
            </p>
          </div>
        </div>
        {resource.isNew && (
          <span className="font-mono text-mono-sm text-on-surface-secondary bg-badge-new text-on-badge-new px-2 py-0.5 rounded-sm shrink-0">
            New
          </span>
        )}
      </div>

      <p className="font-body text-body-sm text-text-secondary text-pretty">
        {resource.description}
      </p>

      <div className="flex items-center justify-between pt-xs">
        <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full">
          {resource.pricing}
        </span>
        <button
          type="button"
          aria-label={saved ? `Unsave ${resource.name}` : `Save ${resource.name}`}
          aria-pressed={saved}
          onClick={() => toggleSaved(resource.id)}
          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-[150ms] ${
            saved
              ? 'border-primary text-primary bg-background'
              : 'border-border bg-background text-text-secondary hover:text-on-surface hover:border-text-muted'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
    </article>
  );
}
