import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';

export default function AdminAuditLogPage() {
  const [rows, setRows] = useState([]);
  useEffect(()=>{ (async()=>{ try{ const d=await api('/api/admin/audit-log'); setRows(d.items||[]);} catch{} })(); },[]);
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead><tr className="border-b border-border font-mono text-mono-xs text-text-secondary uppercase"><th className="py-3 px-lg font-medium">Actor</th><th className="py-3 px-md font-medium">Action</th><th className="py-3 px-md font-medium">Target</th><th className="py-3 px-md font-medium">Details</th><th className="py-3 px-lg font-medium text-right">Timestamp</th></tr></thead>
            <tbody className="divide-y divide-border font-body text-body-sm">
              {rows.map((r,i)=>(<tr key={r.id||i} className="hover:bg-surface-elevated"><td className="py-3.5 px-lg font-label text-label-md text-on-surface">{r.actor}</td><td className="py-3.5 px-md"><span className="font-mono text-mono-xs px-2 py-0.5 rounded-full bg-accent-surface text-primary border border-border">{r.action}</span></td><td className="py-3.5 px-md font-label text-label-md text-on-surface">{r.target}</td><td className="py-3.5 px-md text-text-secondary">{r.details}</td><td className="py-3.5 px-lg text-right font-mono text-mono-xs text-text-secondary">{r.time ? new Date(r.time).toLocaleString() : '—'}</td></tr>))}
              {rows.length===0 && <tr><td colSpan="5" className="py-8 px-lg font-mono text-mono-xs text-text-secondary">No audit entries yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
