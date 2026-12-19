import { Link } from 'react-router-dom';

export default function AdminResourceDetailPage() {
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="bg-surface border border-border rounded-2xl p-lg flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-md">
          <img src="/images/sites/excalidraw.png" alt="Excalidraw" className="w-14 h-14 rounded-xl object-cover border border-border bg-surface-elevated" />
          <div>
            <div className="flex items-center gap-sm">
              <h1 className="font-display text-headline-md text-on-surface">Excalidraw</h1>
              <span className="font-mono text-mono-xs px-2 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">Published</span>
            </div>
            <p className="font-mono text-mono-xs text-text-secondary mt-xs">excalidraw.com · Design · Open Source</p>
          </div>
        </div>
        <div className="font-mono text-mono-xs text-text-secondary">Last indexed Dec 18, 2026</div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-md">
        {[
          { label: 'Card Clicks', value: '4,820', change: '+22.4% vs 30d' },
          { label: 'Website Visits', value: '3,190', change: '+19.8% vs 30d' },
          { label: 'Saves', value: '812', change: '+14.1% vs 30d' },
          { label: 'CTR', value: '66.2%', change: '+3.4% vs avg' },
        ].map((k) => (
          <div key={k.label} className="bg-surface border border-border rounded-2xl p-md space-y-xs">
            <span className="font-label text-label-md text-text-secondary">{k.label}</span>
            <p className="font-display text-headline-md text-on-surface tabular-nums">{k.value}</p>
            <p className="font-mono text-mono-xs text-primary tabular-nums">{k.change}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        <div className="lg:col-span-8 bg-surface border border-border rounded-2xl p-lg space-y-md">
          <h2 className="font-display text-headline-sm text-on-surface">Clicks Over Time</h2>
          <svg viewBox="0 0 720 200" className="w-full h-52" role="img" aria-label="Excalidraw clicks over time">
            <line x1="40" y1="20" x2="700" y2="20" stroke="#292F29" strokeDasharray="4 4"></line>
            <line x1="40" y1="70" x2="700" y2="70" stroke="#292F29" strokeDasharray="4 4"></line>
            <line x1="40" y1="120" x2="700" y2="120" stroke="#292F29" strokeDasharray="4 4"></line>
            <line x1="40" y1="170" x2="700" y2="170" stroke="#292F29"></line>
            <path d="M40 130 L134 115 L228 118 L322 90 L416 94 L510 68 L604 48 L700 32 L700 170 L40 170 Z" fill="#B8F36B" fillOpacity="0.08"></path>
            <path d="M40 130 L134 115 L228 118 L322 90 L416 94 L510 68 L604 48 L700 32" fill="none" stroke="#B8F36B" strokeWidth="2.5"></path>
            <circle cx="700" cy="32" r="4" fill="#B8F36B"></circle>
          </svg>
        </div>

        <div className="lg:col-span-4 bg-surface border border-border rounded-2xl p-lg space-y-md">
          <h2 className="font-display text-headline-sm text-on-surface">Clicks by Source Page</h2>
          <div className="space-y-md">
            {[
              { name: 'Homepage', value: '44% (2,120)', w: 'w-[44%]', bar: 'bg-primary', val: 'text-primary' },
              { name: 'All Lists', value: '32% (1,542)', w: 'w-[32%]', bar: 'bg-primary/70', val: 'text-text-secondary' },
              { name: 'Resource Detail', value: '15% (723)', w: 'w-[15%]', bar: 'bg-text-secondary', val: 'text-text-secondary' },
              { name: 'Category Page', value: '9% (435)', w: 'w-[9%]', bar: 'bg-text-muted', val: 'text-text-secondary' },
            ].map((r) => (
              <div key={r.name} className="space-y-1">
                <div className="flex justify-between font-body text-body-sm"><span>{r.name}</span><span className={`font-mono text-mono-xs tabular-nums ${r.val}`}>{r.value}</span></div>
                <div className="h-2 rounded-full bg-background"><div className={`h-full rounded-full ${r.bar} ${r.w}`}></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
        <h2 className="font-display text-headline-sm text-on-surface">Recent Activity</h2>
        <div className="divide-y divide-border font-body text-body-sm">
          <div className="py-2.5 flex items-center justify-between gap-md"><span>Outbound click to <span className="font-mono text-mono-xs text-primary">excalidraw.com</span> from Homepage</span><span className="font-mono text-mono-xs text-text-secondary shrink-0">2m ago</span></div>
          <div className="py-2.5 flex items-center justify-between gap-md"><span>Saved by reader <span className="font-mono text-mono-xs text-on-surface">@ananyap_</span></span><span className="font-mono text-mono-xs text-text-secondary shrink-0">11m ago</span></div>
          <div className="py-2.5 flex items-center justify-between gap-md"><span>Featured in <span className="font-mono text-mono-xs text-on-surface">Visual Thinking &amp; Whiteboards</span></span><span className="font-mono text-mono-xs text-text-secondary shrink-0">3h ago</span></div>
        </div>
      </section>
    </main>
  );
}
