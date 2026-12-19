import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';

export default function AdminSearchInsightsPage() {
  const [data, setData] = useState({ top: [], zero: [] });
  useEffect(()=>{ (async()=>{ try{ const d=await api('/api/admin/search-insights'); setData({ top: d.top||[], zero: d.zero||[] }); } catch{} })(); },[]);
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
        <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-lg space-y-md">
          <h2 className="font-display text-headline-sm text-on-surface">Top Queries</h2>
          <div className="divide-y divide-border font-body text-body-sm">{data.top.map((q,i)=>(<div key={i} className="py-3 flex items-center justify-between"><div><p className="font-label text-label-md text-on-surface">{q.query}</p><p className="font-mono text-mono-xs text-text-secondary">Avg results: {q.avg_results ?? '—'}</p></div><p className="font-mono text-mono-xs text-primary tabular-nums">{q.searches} searches</p></div>))}{data.top.length===0 && <p className="font-mono text-mono-xs text-text-secondary py-3">No search data yet.</p>}</div>
        </div>
        <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-lg space-y-md">
          <h2 className="font-display text-headline-sm text-on-surface">Zero-Result Opportunities</h2>
          <div className="divide-y divide-border font-body text-body-sm">{data.zero.map((q,i)=>(<div key={i} className="py-3 flex items-center justify-between"><p className="font-label text-label-md text-on-surface">{q.query}</p><p className="font-mono text-mono-xs text-text-secondary tabular-nums">{q.searches} searches · 0 matches</p></div>))}{data.zero.length===0 && <p className="font-mono text-mono-xs text-text-secondary py-3">No zero-result queries yet.</p>}</div>
        </div>
      </section>
    </main>
  );
}
