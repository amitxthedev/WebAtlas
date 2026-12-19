export default function CookieCategory({ id, title, description, checked, disabled, lockedLabel, onChange }) {
  return (
    <div className="flex items-start justify-between gap-md py-md border-b border-border last:border-b-0">
      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-sm flex-wrap">
          <label htmlFor={id} className="font-label text-label-lg text-on-surface">{title}</label>
          {lockedLabel && (
            <span className="font-mono text-mono-xs px-2 py-0.5 rounded-sm bg-accent-surface text-on-accent-surface border border-border">{lockedLabel}</span>
          )}
        </div>
        <p id={`${id}-desc`} className="font-body text-body-sm text-text-secondary pr-sm">{description}</p>
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={`${id}-desc`}
        aria-label={`${title} cookies`}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-[150ms] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${disabled ? 'cursor-not-allowed opacity-80' : 'cursor-pointer'} ${checked ? 'bg-primary border-primary' : 'bg-background border-border'}`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full transition-transform duration-[150ms] ${checked ? 'translate-x-6 bg-on-primary' : 'translate-x-1 bg-text-secondary'}`} />
      </button>
    </div>
  );
}
