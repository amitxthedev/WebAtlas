export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-md bg-white/[0.06] ${className}`} />;
}

export function ResourceCardSkeleton() {
  return (
    <div className="p-gutter-lg rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
      <div className="flex items-start gap-gutter-md sm:gap-gutter-lg min-w-0 flex-1">
        <Skeleton className="shrink-0 w-14 h-14 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex items-center gap-gutter-sm">
            <Skeleton className="h-3 w-6" />
            <Skeleton className="h-4 w-40 max-w-[60%]" />
          </div>
          <Skeleton className="h-3.5 w-full max-w-[520px]" />
          <Skeleton className="h-3.5 w-4/5 max-w-[420px]" />
          <div className="flex items-center gap-2 pt-1">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end gap-gutter-sm shrink-0">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <Skeleton className="w-20 h-10 rounded-lg" />
      </div>
    </div>
  );
}

export function ResourceGridCardSkeleton() {
  return (
    <div className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl p-gutter-lg h-full flex flex-col justify-between gap-md">
      <div className="space-y-md">
        <div className="flex items-start justify-between gap-md">
          <div className="flex items-center gap-md min-w-0 flex-1">
            <Skeleton className="w-11 h-11 rounded-md shrink-0" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-36 max-w-[80%]" />
              <Skeleton className="h-3 w-28 max-w-[70%]" />
            </div>
          </div>
          <Skeleton className="w-9 h-9 rounded-lg shrink-0" />
        </div>
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-3/4" />
      </div>
      <div className="flex items-center justify-between gap-sm">
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
}

export function SideCardSkeleton({ lines = 4 }) {
  return (
    <div className="rounded-xl bg-surface-card/65 backdrop-blur-xl border border-border/70 p-gutter-lg space-y-gutter-md">
      <Skeleton className="h-5 w-28" />
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <Skeleton className="h-3.5 w-2/3" />
            <Skeleton className="h-3 w-8" />
          </div>
        ))}
      </div>
    </div>
  );
}
