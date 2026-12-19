const fs = require('fs');
let s = fs.readFileSync('src/pages/HomePage.jsx','utf8');

// 1. remove the grid + fade overlay block that I inserted (from grid comment to terrace comment)
const start = s.indexOf(`          {/* Animated Background Grid of Free Website Homepages */}`);
const end = s.indexOf(`          {/* Stepped terrace visual */}`);
if (start < 0 || end < 0) { console.log('NOT FOUND', start, end); process.exit(1); }
s = s.slice(0, start) + s.slice(end);

// 2. replace section opening + ambient bg with Stitch structure
const old = `<section className="relative bg-black overflow-hidden pb-0">
        {/* Ambient hero background */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(245,247,243,0.35) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(184,243,107,0.10),transparent_65%)]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl pt-xl sm:pt-2xl lg:pt-[56px] pb-0">`;
if (!s.includes(old)) { console.log('SECTION NOT FOUND'); process.exit(1); }

const grid = `        {/* Animated Background Grid of Free Website Homepages */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none" aria-hidden="true">
          <div className="flex flex-col gap-md pt-md opacity-40">
            {/* Row 1 (Drifts Left) */}
            <div className="animate-grid-left flex w-max gap-md">
              {[...Array(2)].map((_, set) => (
                <div key={set} className="flex gap-md">
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">excalidraw.com</span></div>
                    <div className="flex-1 flex items-center justify-center gap-sm py-xs"><span className="w-8 h-6 rounded-sm border border-primary/50 border-dashed"></span><span className="w-5 h-px bg-primary/40"></span><span className="w-6 h-6 rounded-full border border-border"></span></div>
                    <div className="flex items-center justify-between"><span className="h-1.5 w-16 rounded-full bg-border"></span><span className="h-1.5 w-6 rounded-full bg-primary/40"></span></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">search.marginalia.nu</span></div>
                    <div className="space-y-1.5 py-xs"><div className="h-3 rounded-sm bg-background border border-border/80 w-full"></div><div className="h-1.5 rounded-full bg-primary/40 w-3/4"></div><div className="h-1.5 rounded-full bg-border w-5/6"></div></div>
                    <div className="h-1.5 w-12 rounded-full bg-border"></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">radio.garden</span></div>
                    <div className="flex-1 flex items-center justify-center"><span className="w-10 h-10 rounded-full border border-primary/50 flex items-center justify-center"><span className="w-2 h-2 rounded-full bg-primary/70"></span></span></div>
                    <div className="flex items-center justify-between"><span className="h-1.5 w-14 rounded-full bg-border"></span><span className="h-1.5 w-8 rounded-full bg-primary/40"></span></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">squoosh.app</span></div>
                    <div className="flex-1 grid grid-cols-2 gap-1.5 py-xs"><div className="rounded-sm bg-background border border-border/70"></div><div className="rounded-sm bg-accent-surface/50 border border-primary/30"></div></div>
                    <div className="h-1.5 w-20 rounded-full bg-border"></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">fontshare.com</span></div>
                    <div className="flex-1 flex items-center justify-between px-xs"><span className="font-display text-lg text-on-surface/50">Aa</span><div className="space-y-1 w-24"><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-primary/40 w-2/3"></div></div></div>
                    <div className="h-1.5 w-14 rounded-full bg-border"></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">realtimecolors.com</span></div>
                    <div className="flex-1 flex items-center gap-1.5 py-xs"><span className="flex-1 h-8 rounded-sm bg-background border border-border"></span><span className="flex-1 h-8 rounded-sm bg-primary/30 border border-primary/40"></span><span className="flex-1 h-8 rounded-sm bg-surface-elevated border border-border"></span></div>
                    <div className="h-1.5 w-16 rounded-full bg-border"></div>
                  </div>
                </div>
              ))}
            </div>
            {/* Row 2 (Drifts Right) */}
            <div className="animate-grid-right flex w-max gap-md">
              {[...Array(2)].map((_, set) => (
                <div key={set} className="flex gap-md">
                  {[
                    { name: 'photopea.com', body: 'photo' },
                    { name: 'cyberchef.org', body: 'code' },
                    { name: 'tldraw.com', body: 'draw' },
                    { name: 'standardebooks.org', body: 'book' },
                    { name: '100r.co', body: 'log' },
                    { name: 'localsend.org', body: 'send' },
                  ].map((card) => (
                    <div key={card.name + set} className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                      <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">{card.name}</span></div>
                      {card.body === 'photo' && <div className="flex-1 grid grid-cols-3 gap-1 py-xs"><div className="rounded-sm bg-background border border-border/70 col-span-2"></div><div className="rounded-sm bg-primary/10 border border-primary/20"></div></div>}
                      {card.body === 'code' && <div className="flex-1 py-xs space-y-1"><div className="h-1.5 rounded-full bg-primary/30 w-2/3"></div><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-border w-4/5"></div><div className="h-1.5 rounded-full bg-primary/20 w-1/2"></div></div>}
                      {card.body === 'draw' && <div className="flex-1 flex items-center justify-center gap-sm py-xs"><span className="w-10 h-7 rounded-sm border border-border rotate-[-6deg]"></span><span className="w-7 h-7 rounded-full border border-primary/40"></span></div>}
                      {card.body === 'book' && <div className="flex-1 flex items-center gap-sm py-xs px-xs"><span className="w-8 h-10 rounded-sm bg-background border border-border"></span><div className="space-y-1 flex-1"><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-border w-3/4"></div><div className="h-1.5 rounded-full bg-primary/30 w-1/2"></div></div></div>}
                      {card.body === 'log' && <div className="flex-1 py-xs space-y-1.5"><div className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-primary/60"></span><span className="h-1.5 rounded-full bg-border w-3/4"></span></div><div className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-primary/60"></span><span className="h-1.5 rounded-full bg-border w-2/3"></span></div><div className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-primary/60"></span><span className="h-1.5 rounded-full bg-border w-4/5"></span></div></div>}
                      {card.body === 'send' && <div className="flex-1 flex items-center justify-center gap-sm py-xs"><span className="w-8 h-8 rounded-lg border border-border bg-background"></span><span className="w-6 h-px bg-primary/50"></span><span className="w-8 h-8 rounded-lg border border-primary/30 bg-accent-surface/40"></span></div>}
                      <div className="h-1.5 w-14 rounded-full bg-border"></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            {/* Row 3 (Drifts Left) */}
            <div className="animate-grid-left flex w-max gap-md" style={{ animationDuration: '52s' }}>
              {[...Array(2)].map((_, set) => (
                <div key={set} className="flex gap-md">
                  {[
                    { name: 'window-swap.com', body: 'window' },
                    { name: 'roadmap.sh', body: 'map' },
                    { name: 'are.na', body: 'arena' },
                    { name: 'val.town', body: 'val' },
                    { name: 'indieweb.org', body: 'indie' },
                    { name: 'lobste.rs', body: 'lob' },
                  ].map((card) => (
                    <div key={card.name + set} className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                      <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">{card.name}</span></div>
                      {card.body === 'window' && <div className="flex-1 py-xs"><div className="h-full rounded-sm bg-background border border-border/70 flex items-end p-1"><span className="h-2 w-8 rounded-full bg-primary/30"></span></div></div>}
                      {card.body === 'map' && <div className="flex-1 flex items-center justify-center gap-1 py-xs"><span className="w-5 h-5 rounded border border-border"></span><span className="w-3 h-px bg-border"></span><span className="w-5 h-5 rounded border border-primary/40 bg-accent-surface/30"></span><span className="w-3 h-px bg-border"></span><span className="w-5 h-5 rounded border border-border"></span></div>}
                      {card.body === 'arena' && <div className="flex-1 grid grid-cols-3 gap-1 py-xs"><div className="rounded-sm bg-background border border-border/70"></div><div className="rounded-sm bg-background border border-border/70"></div><div className="rounded-sm bg-primary/10 border border-primary/20"></div></div>}
                      {card.body === 'val' && <div className="flex-1 py-xs space-y-1 font-mono"><div className="h-1.5 rounded-full bg-primary/30 w-1/2"></div><div className="h-1.5 rounded-full bg-border w-5/6"></div><div className="h-1.5 rounded-full bg-border w-2/3"></div></div>}
                      {card.body === 'indie' && <div className="flex-1 flex items-center justify-center py-xs"><span className="font-display text-lg text-on-surface/40 tracking-tight">IndieWeb</span></div>}
                      {card.body === 'lob' && <div className="flex-1 py-xs space-y-1.5"><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-border w-4/5"></div><div className="h-1.5 rounded-full bg-primary/25 w-2/3"></div></div>}
                      <div className="h-1.5 w-14 rounded-full bg-border"></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grid fade overlay (Stitch) */}
        <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" style={{background: 'radial-gradient(ellipse 56% 52% at 50% 34%, rgba(0, 0, 0, 0.98) 0%, rgba(0, 0, 0, 0.93) 46%, rgba(0, 0, 0, 0.52) 76%, rgba(0, 0, 0, 0.94) 100%), linear-gradient(to bottom, #000000 0%, transparent 14%, transparent 72%, #000000 100%), linear-gradient(to right, #000000 0%, transparent 12%, transparent 88%, #000000 100%)'}}></div>`;

const neu = `<section className="relative overflow-hidden border-t border-b border-border rounded-t-3xl bg-black pb-0">
${grid}

        <div className="relative z-10 max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl pt-xl sm:pt-2xl lg:pt-[56px] pb-0">`;
s = s.replace(old, neu);
fs.writeFileSync('src/pages/HomePage.jsx', s);
console.log('ok');
