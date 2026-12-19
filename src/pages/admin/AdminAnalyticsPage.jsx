import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';

export default function AdminAnalyticsPage() {
  const [summary, setSummary] = useState(null);
  const [top, setTop] = useState([]);
  useEffect(()=>{ (async()=>{ try{ const [s,t]=await Promise.all([api('/api/analytics/summary'), api('/api/analytics/top-searches')]); setSummary(s); setTop(t.items||[]);} catch{} })(); },[]);
  const cards = [['Total Clicks', summary?.totalClicks ?? '—'], ['Total Searches', summary?.totalSearches ?? '—'], ['Total Resources', summary?.totalResources ?? '—'], ['Pending Submissions', summary?.pendingSubmissions ?? '—']];
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-md">{cards.map(([label,val])=>(<div key={label} className="bg-surface border border-border rounded-2xl p-md space-y-xs"><span className="font-label text-label-md text-text-secondary">{label}</span><p className="font-display text-headline-md text-on-surface tabular-nums">{val}</p></div>))}</section>
      <section className="bg-surface border border-border rounded-2xl p-lg space-y-md"><h2 className="font-display text-headline-sm text-on-surface">Top Searches</h2><div className="divide-y divide-border">{top.map((q,i)=>(<div key={i} className="py-3 flex items-center justify-between"><p className="font-label text-label-md text-on-surface">{q.query}</p><p className="font-mono text-mono-xs text-primary">{q.count} searches</p></div>))}{top.length===0 && <p className="font-mono text-mono-xs text-text-secondary py-3">No search data yet.</p>}</div></section>
    </main>
  );
}
