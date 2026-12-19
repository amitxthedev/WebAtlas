import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';

export default function AdminUsersPage() {
  const [rows, setRows] = useState([]);
  const load = async () => { try { const d = await api('/api/admin/users'); setRows(d.items || []); } catch {} };
  useEffect(() => { load(); }, []);
  const patch = async (id, body) => { await api(`/api/admin/users/${id}`, { method:'PATCH', body: JSON.stringify(body) }); load(); };
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead><tr className="border-b border-border font-mono text-mono-xs text-text-secondary uppercase"><th className="py-3 px-lg font-medium">User</th><th className="py-3 px-md font-medium">Joined</th><th className="py-3 px-md font-medium">Role</th><th className="py-3 px-md font-medium">Status</th><th className="py-3 px-lg font-medium text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-border font-body text-body-sm">
              {rows.map((r)=> (
                <tr key={r.id} className="hover:bg-surface-elevated">
                  <td className="py-3.5 px-lg"><div className="flex items-center gap-sm"><img src={r.avatar_url || '/images/curator_avatar_1.jpg'} alt={r.name} className="w-8 h-8 rounded-full object-cover border border-border bg-surface-elevated" /><div><p className="font-label text-label-md text-on-surface">{r.name}</p><p className="font-mono text-mono-xs text-text-secondary">{r.email}</p></div></div></td>
                  <td className="py-3.5 px-md font-mono text-mono-xs text-text-secondary">{r.created_at ? new Date(r.created_at).toLocaleDateString() : '—'}</td>
                  <td className="py-3.5 px-md"><span className={`font-mono text-mono-xs px-2 py-0.5 rounded-full border ${r.role === 'admin' ? 'bg-accent-surface text-primary border-border' : 'bg-background text-text-secondary border-border'}`}>{r.role}</span></td>
                  <td className="py-3.5 px-md"><span className={`font-mono text-mono-xs ${r.status === 'active' ? 'text-primary' : 'text-text-secondary'}`}>{r.status}</span></td>
                  <td className="py-3.5 px-lg text-right"><div className="inline-flex gap-xs"><button type="button" onClick={()=>patch(r.id,{role: r.role==='admin'?'user':'admin'})} className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-on-surface">{r.role==='admin'?'Make User':'Make Admin'}</button><button type="button" onClick={()=>patch(r.id,{status: r.status==='active'?'disabled':'active'})} className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary">{r.status==='active'?'Disable':'Enable'}</button></div></td>
                </tr>
              ))}
              {rows.length===0 && <tr><td colSpan="5" className="py-8 px-lg font-mono text-mono-xs text-text-secondary">No users found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
