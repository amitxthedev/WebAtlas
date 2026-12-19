import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api.js';

export default function AdminOverviewPage() {
  const [summary, setSummary] = useState(null);
  const [subs, setSubs] = useState([]);
  useEffect(()=>{ (async()=>{ try{ const [s, sub] = await Promise.all([api('/api/analytics/summary'), api('/api/submissions')]); setSummary(s); setSubs((sub.items||[]).slice(0,5)); } catch{} })(); },[]);
  const cards = [
    ['Total Resources', summary?.totalResources ?? '—'],
    ['Pending Submissions', summary?.pendingSubmissions ?? '—'],
    ['Total Clicks', summary?.totalClicks ?? '—'],
    ['Total Searches', summary?.totalSearches ?? '—'],
  ];
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-md">
        {cards.map(([label,val])=>(<div key={label} className="bg-surface border border-border rounded-2xl p-md space-y-xs"><span className="font-label text-label-md text-text-secondary">{label}</span><p className="font-display text-headline-md text-on-surface tabular-nums">{val}</p></div>))}
      </section>
      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="p-lg border-b border-border flex items-center justify-between"><h2 className="font-display text-headline-sm text-on-surface">Recent Submissions</h2><Link to="/admin/submissions" className="font-label text-label-md text-primary hover:underline">View all</Link></div>
        <div className="divide-y divide-border">{subs.map((s)=>(<div key={s.id} className="p-md flex items-center justify-between gap-md"><div><p className="font-label text-label-md text-on-surface">{s.name}</p><p className="font-mono text-mono-xs text-text-secondary">{s.url}</p></div><span className="font-mono text-mono-xs text-text-secondary">{s.status}</span></div>))}{subs.length===0 && <div className="p-lg font-mono text-mono-xs text-text-secondary">No submissions yet.</div>}</div>
      </section>
    </main>
  );
}
