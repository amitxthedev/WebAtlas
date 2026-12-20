import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';

const empty = { search_query:'', ai_platform:'ChatGPT Search', webatlas_mentioned:false, citation_url:'', cited_competitor:'', landing_page:'', notes:'', checked_at: new Date().toISOString().slice(0,10) };

export default function AdminGeoMonitoringPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true); setError('');
    try { const r = await api('/api/geo-monitoring'); setItems(r.items || []); }
    catch (e) { setError(e.message || 'Failed to load'); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault(); setSaving(true); setError('');
    try { await api('/api/geo-monitoring', { method:'POST', body: JSON.stringify(form) }); setForm({ ...empty, checked_at: new Date().toISOString().slice(0,10) }); await load(); }
    catch (e2) { setError(e2.message || 'Failed to save'); }
    finally { setSaving(false); }
  }
  async function remove(id) {
    if (!confirm('Delete this entry?')) return;
    try { await api(`/api/geo-monitoring/${id}`, { method:'DELETE' }); setItems((xs) => xs.filter((x) => x.id !== id)); }
    catch (e) { setError(e.message || 'Failed to delete'); }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl text-on-surface">GEO Monitoring</h1>
        <p className="text-sm text-text-secondary mt-1">Manually track AI search mentions/citations. Do not fabricate data.</p>
      </div>

      <form onSubmit={submit} className="bg-surface-elevated border border-border rounded-2xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        <label className="text-sm text-text-secondary min-w-0">Search query
          <input className="mt-1 w-full min-w-0 px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.search_query} onChange={e=>setForm({...form,search_query:e.target.value})} required />
        </label>
        <label className="text-sm text-text-secondary min-w-0">AI platform
          <select className="mt-1 w-full min-w-0 px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.ai_platform} onChange={e=>setForm({...form,ai_platform:e.target.value})}>
            {['ChatGPT Search','Perplexity','Google AI Overviews','Google AI Mode','Gemini','Copilot','Other'].map(p=><option key={p} value={p}>{p}</option>)}
          </select>
        </label>
        <label className="text-sm text-text-secondary min-w-0">Checked date
          <input type="date" className="mt-1 w-full min-w-0 px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.checked_at} onChange={e=>setForm({...form,checked_at:e.target.value})} required />
        </label>
        <label className="text-sm text-text-secondary min-w-0">Landing page (optional)
          <input className="mt-1 w-full min-w-0 px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.landing_page} onChange={e=>setForm({...form,landing_page:e.target.value})} placeholder="/lists or https://..." />
        </label>
        <label className="text-sm text-text-secondary min-w-0">Citation URL (optional)
          <input className="mt-1 w-full min-w-0 px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.citation_url} onChange={e=>setForm({...form,citation_url:e.target.value})} placeholder="https://..." />
        </label>
        <label className="text-sm text-text-secondary min-w-0">Cited competitor (optional)
          <input className="mt-1 w-full min-w-0 px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.cited_competitor} onChange={e=>setForm({...form,cited_competitor:e.target.value})} />
        </label>
        <label className="text-sm text-text-secondary md:col-span-2 min-w-0">Notes
          <textarea className="mt-1 w-full min-w-0 px-3 py-2 rounded-lg bg-background border border-border text-on-surface" rows={3} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="What was shown, who was cited, context..." />
        </label>
        <label className="flex items-center gap-2 text-sm text-on-surface md:col-span-2">
          <input type="checkbox" checked={form.webatlas_mentioned} onChange={e=>setForm({...form,webatlas_mentioned:e.target.checked})} />
          WebAtlas mentioned/cited
        </label>
        <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3">
          <button disabled={saving} className="w-full sm:w-auto px-4 py-2 rounded-full bg-primary text-on-primary text-sm font-medium disabled:opacity-60">{saving ? 'Saving...' : 'Add entry'}</button>
          {error && <span className="text-sm text-red-400">{error}</span>}
        </div>
      </form>

      <div className="bg-surface-elevated border border-border rounded-2xl overflow-hidden">
        <div className="md:hidden divide-y divide-border/60">
          {loading ? <div className="p-4 text-sm text-text-secondary">Loading...</div>
          : items.length === 0 ? <div className="p-4 text-sm text-text-secondary">No entries yet.</div>
          : items.map((it) => (
            <div key={it.id} className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-on-surface break-words">{it.search_query}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{String(it.checked_at).slice(0,10)} · {it.ai_platform}</p>
                </div>
                <span className={`shrink-0 text-xs px-2 py-1 rounded-full border ${it.webatlas_mentioned ? 'text-green-400 border-green-500/30 bg-green-500/10' : 'text-text-secondary border-border bg-background'}`}>{it.webatlas_mentioned ? 'Mentioned' : 'No mention'}</span>
              </div>
              <div className="text-xs text-text-secondary space-y-1">
                <p><span className="text-on-surface/80">Competitor:</span> <span className="break-words">{it.cited_competitor || '-'}</span></p>
                <p><span className="text-on-surface/80">Landing:</span> <span className="break-all">{it.landing_page || '-'}</span></p>
                <p><span className="text-on-surface/80">Citation:</span> {it.citation_url ? <a className="text-primary underline break-all" href={it.citation_url} target="_blank" rel="noreferrer">{it.citation_url}</a> : <span>-</span>}</p>
                {it.notes ? <p className="whitespace-pre-wrap break-words"><span className="text-on-surface/80">Notes:</span> {it.notes}</p> : null}
              </div>
              <button onClick={()=>remove(it.id)} className="text-xs text-red-400 hover:underline">Delete</button>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead><tr className="text-left text-text-secondary border-b border-border">
              <th className="p-3">Date</th><th className="p-3">Platform</th><th className="p-3">Query</th><th className="p-3">Mentioned</th><th className="p-3">Citation</th><th className="p-3">Competitor</th><th className="p-3">Notes</th><th className="p-3"></th>
            </tr></thead>
            <tbody>
              {loading ? <tr><td className="p-3 text-text-secondary" colSpan={8}>Loading...</td></tr>
              : items.length === 0 ? <tr><td className="p-3 text-text-secondary" colSpan={8}>No entries yet.</td></tr>
              : items.map((it) => (
                <tr key={it.id} className="border-b border-border/50 align-top">
                  <td className="p-3 whitespace-nowrap">{String(it.checked_at).slice(0,10)}</td>
                  <td className="p-3 whitespace-nowrap">{it.ai_platform}</td>
                  <td className="p-3 min-w-[180px] break-words">{it.search_query}</td>
                  <td className="p-3">{it.webatlas_mentioned ? 'Yes' : 'No'}</td>
                  <td className="p-3 min-w-[180px] max-w-[260px] break-all">{it.citation_url ? <a className="text-primary underline" href={it.citation_url} target="_blank" rel="noreferrer">{it.citation_url}</a> : '-'}</td>
                  <td className="p-3 min-w-[140px] break-words">{it.cited_competitor || '-'}</td>
                  <td className="p-3 min-w-[220px] whitespace-pre-wrap break-words">{it.notes || '-'}</td>
                  <td className="p-3"><button onClick={()=>remove(it.id)} className="text-red-400 hover:underline">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
