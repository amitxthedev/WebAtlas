import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';

export default function AdminSiteHealthPage() {
  const [rows, setRows] = useState([]);
  useEffect(()=>{ (async()=>{ try{ const d=await api('/api/admin/broken-links'); setRows(d.items||[]);} catch{} })(); },[]);
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="p-lg border-b border-border flex items-center justify-between"><h2 className="font-display text-headline-sm text-on-surface">Flagged URLs &amp; Warnings</h2><span className="font-mono text-mono-xs text-text-secondary">{rows.length} items</span></div>
        <div className="overflow-x-auto"><table className="w-full text-left border-collapse min-w-[820px]"><thead><tr className="border-b border-border font-mono text-mono-xs text-text-secondary uppercase"><th className="py-3 px-lg font-medium">Resource &amp; URL</th><th className="py-3 px-md font-medium">Status Code</th><th className="py-3 px-md font-medium">Issue</th><th className="py-3 px-md font-medium">Last Checked</th></tr></thead><tbody className="divide-y divide-border font-body text-body-sm">{rows.map((r,i)=>(<tr key={i} className="hover:bg-surface-elevated"><td className="py-4 px-lg"><p className="font-label text-label-md text-on-surface">{r.name}</p><p className="font-mono text-mono-xs text-text-secondary">{r.url}</p></td><td className="py-4 px-md font-mono text-mono-xs text-text-secondary">{r.code}</td><td className="py-4 px-md text-text-secondary">{r.issue}</td><td className="py-4 px-md font-mono text-mono-xs text-text-secondary whitespace-nowrap">{r.checked ? new Date(r.checked).toLocaleString() : '—'}</td></tr>))}{rows.length===0 && <tr><td colSpan="4" className="py-8 px-lg font-mono text-mono-xs text-text-secondary">No monitored links yet.</td></tr>}</tbody></table></div>
      </section>
    </main>
  );
}
