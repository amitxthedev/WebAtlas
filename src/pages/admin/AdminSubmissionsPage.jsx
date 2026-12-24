import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';
import Spinner from '../../components/common/Spinner.jsx';

export default function AdminSubmissionsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true); setError('');
    try { const data = await api('/api/submissions'); setItems(data.items || []); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const setStatus = async (id, status) => {
    try { const data = await api(`/api/submissions/${id}`, { method:'PUT', body: JSON.stringify({ status }) }); setItems((p)=>p.map(x=>x.id===id?data.item:x)); }
    catch (e) { alert(e.message); }
  };

  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      {error && <p className="font-mono text-mono-xs text-badge-new">{error}</p>}
      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[860px]">
            <thead>
              <tr className="border-b border-border font-mono text-mono-xs text-text-secondary uppercase">
                <th className="py-3 px-lg font-medium">Resource</th>
                <th className="py-3 px-md font-medium">Category</th>
                <th className="py-3 px-md font-medium">Submitted By</th>
                <th className="py-3 px-md font-medium">Status</th>
                <th className="py-3 px-lg font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-body text-body-sm">
              {loading ? (
                <tr><td colSpan="5" className="py-10 px-lg"><div className="flex items-center gap-sm"><Spinner /><span className="font-mono text-mono-xs text-text-secondary">Loading submissions...</span></div></td></tr>
              ) : items.map((s) => (
                <tr key={s.id} className="hover:bg-surface-elevated">
                  <td className="py-3.5 px-lg"><p className="font-label text-label-md text-on-surface">{s.name}</p><p className="font-mono text-mono-xs text-text-secondary">{s.url}</p></td>
                  <td className="py-3.5 px-md text-text-secondary">{s.category || '—'}</td>
                  <td className="py-3.5 px-md text-text-secondary">{s.submitted_by || s.email || '—'}</td>
                  <td className="py-3.5 px-md"><span className={`font-mono text-mono-xs px-2 py-0.5 rounded-full border ${s.status==='approved' ? 'bg-accent-surface text-on-accent-surface border-border' : s.status==='rejected' ? 'bg-background text-text-secondary border-border' : 'bg-surface-elevated text-on-surface border-border'}`}>{s.status}</span></td>
                  <td className="py-3.5 px-lg text-right">
                    <div className="inline-flex gap-xs">
                      <button type="button" onClick={()=>setStatus(s.id,'approved')} className="px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-md">Approve</button>
                      <button type="button" onClick={()=>setStatus(s.id,'rejected')} className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary">Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && items.length === 0 && <tr><td colSpan="5" className="py-8 px-lg text-text-secondary font-mono text-mono-xs">No submissions yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
