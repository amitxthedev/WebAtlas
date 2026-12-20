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

      <form onSubmit={submit} className="bg-surface-elevated border border-border rounded-2xl p-4 grid md:grid-cols-2 gap-3">
        <label className="text-sm text-text-secondary">Search query
          <input className="mt-1 w-full px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.search_query} onChange={e=>setForm({...form,search_query:e.target.value})} required />
        </label>
        <label className="text-sm text-text-secondary">AI platform
          <select className="mt-1 w-full px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.ai_platform} onChange={e=>setForm({...form,ai_platform:e.target.value})}>
            {['ChatGPT Search','Perplexity','Google AI Overviews','Google AI Mode','Gemini','Copilot','Other'].map(p=><option key={p} value={p}>{p}</option>)}
          </select>
        </label>
        <label className="text-sm text-text-secondary">Checked date
          <input type="date" className="mt-1 w-full px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.checked_at} onChange={e=>setForm({...form,checked_at:e.target.value})} required />
        </label>
        <label className="text-sm text-text-secondary">Landing page (optional)
          <input className="mt-1 w-full px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.landing_page} onChange={e=>setForm({...form,landing_page:e.target.value})} placeholder="/lists or https://..." />
        </label>
        <label className="text-sm text-text-secondary">Citation URL (optional)
          <input className="mt-1 w-full px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.citation_url} onChange={e=>setForm({...form,citation_url:e.target.value})} placeholder="https://..." />
        </label>
        <label className="text-sm text-text-secondary">Cited competitor (optional)
          <input className="mt-1 w-full px-3 py-2 rounded-lg bg-background border border-border text-on-surface" value={form.cited_competitor} onChange={e=>setForm({...form,cited_competitor:e.target.value})} />
        </label>
        <label className="text-sm text-text-secondary md:col-span-2">Notes
          <textarea className="mt-1 w-full px-3 py-2 rounded-lg bg-background border border-border text-on-surface" rows={3} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="What was shown, who was cited, context..." />
        </label>
        <label className="flex items-center gap-2 text-sm text-on-surface">
          <input type="checkbox" checked={form.webatlas_mentioned} onChange={e=>setForm({...form,webatlas_mentioned:e.target.checked})} />
          WebAtlas mentioned/cited
        </label>
        <div className="md:col-span-2 flex items-center gap-3">
          <button disabled={saving} className="px-4 py-2 rounded-full bg-primary text-on-primary text-sm font-medium disabled:opacity-60">{saving ? 'Saving...' : 'Add entry'}</button>
          {error && <span className="text-sm text-red-400">{error}</span>}
        </div>
      </form>

      <div className="bg-surface-elevated border border-border rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-text-secondary border-b border-border">
            <th className="p-3">Date</th><th className="p-3">Platform</th><th className="p-3">Query</th><th className="p-3">Mentioned</th><th className="p-3">Citation</th><th className="p-3">Competitor</th><th className="p-3">Notes</th><th className="p-3"></th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td className="p-3 text-text-secondary" colSpan={8}>Loading...</td></tr>
            : items.length === 0 ? <tr><td className="p-3 text-text-secondary" colSpan={8}>No entries yet.</td></tr>
            : items.map((it) => (
              <tr key={it.id} className="border-b border-border/50 align-top">
                <td className="p-3 whitespace-nowrap">{String(it.checked_at).slice(0,10)}</td>
                <td className="p-3">{it.ai_platform}</td>
                <td className="p-3">{it.search_query}</td>
                <td className="p-3">{it.webatlas_mentioned ? 'Yes' : 'No'}</td>
                <td className="p-3 max-w-[220px] truncate">{it.citation_url ? <a className="text-primary underline" href={it.citation_url} target="_blank" rel="noreferrer">{it.citation_url}</a> : '-'}</td>
                <td className="p-3">{it.cited_competitor || '-'}</td>
                <td className="p-3 max-w-[260px] whitespace-pre-wrap">{it.notes || '-'}</td>
                <td className="p-3"><button onClick={()=>remove(it.id)} className="text-red-400 hover:underline">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
