import { useEffect, useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { api } from '../../utils/api.js';
import Spinner from '../../components/common/Spinner.jsx';
import { resourceLogo } from '../../utils/image.js';

const empty = { id:'', name:'', domain:'', url:'', category_id:'design', category_label:'Design', type:'Website', pricing:'Free', pricing_detail:'', description:'', logo:'', status:'published', is_new:false, featured:false };

export default function AdminResourcesPage() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [drawer, setDrawer] = useState(null); // null | {mode:'edit'|'add', item:{}}
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true); setError('');
    try { const data = await api('/api/resources'); setRows(data.items || []); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => rows.filter((r) => `${r.name} ${r.domain} ${r.category_label||''}`.toLowerCase().includes(q.toLowerCase())), [rows,q]);

  const remove = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    try { await api(`/api/resources/${id}`, { method:'DELETE' }); setRows((p)=>p.filter(x=>x.id!==id)); }
    catch (e) { alert(e.message); }
  };

  const save = async () => {
    if (!drawer) return;
    setSaving(true);
    try {
      const b = { ...drawer.item, domain: drawer.item.domain || (drawer.item.url||'').replace(/^https?:\/\//,'').replace(/\/.*$/,'') };
      if (drawer.mode === 'add') {
        const data = await api('/api/resources', { method:'POST', body: JSON.stringify(b) });
        setRows((p)=>[data.item, ...p]);
      } else {
        const data = await api(`/api/resources/${drawer.item.id}`, { method:'PUT', body: JSON.stringify(b) });
        setRows((p)=>p.map(x=>x.id===data.item.id?data.item:x));
      }
      setDrawer(null);
    } catch (e) { alert(e.message); }
    finally { setSaving(false); }
  };

  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <div className="flex items-center justify-between gap-md flex-wrap">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search resources..." className="w-full bg-background border border-border rounded-full pl-9 pr-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0 outline-none" />
        </div>
        <button type="button" onClick={()=>setDrawer({mode:'add', item:{...empty, id:`res-${Date.now()}`}})} className="inline-flex items-center gap-xs bg-primary text-on-primary hover:bg-primary-hover px-md py-2 rounded-full font-label text-label-md">
          <Plus className="w-4 h-4" strokeWidth={1.5} /><span>Add Resource</span>
        </button>
      </div>

      {error && <p className="font-mono text-mono-xs text-badge-new">{error}</p>}
      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-border font-mono text-mono-xs text-text-secondary uppercase">
                <th className="py-3 px-lg font-medium">Resource</th>
                <th className="py-3 px-md font-medium">Category</th>
                <th className="py-3 px-md font-medium">Type</th>
                <th className="py-3 px-md font-medium">Pricing</th>
                <th className="py-3 px-md font-medium">Status</th>
                <th className="py-3 px-lg font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-body text-body-sm">
              {loading ? (
                <tr><td colSpan="6" className="py-10 px-lg"><div className="flex items-center gap-sm"><Spinner /><span className="font-mono text-mono-xs text-text-secondary">Loading resources...</span></div></td></tr>
              ) : filtered.map((r) => (
                <tr key={r.id} className="hover:bg-surface-elevated">
                  <td className="py-3.5 px-lg">
                    <div className="flex items-center gap-sm min-w-0">
                      <img src={resourceLogo(r)} alt="" className="w-8 h-8 rounded-lg border border-border bg-white object-contain p-1" loading="lazy" onError={(e)=>{ e.currentTarget.style.display='none'; }} />
                      <div className="min-w-0"><p className="font-label text-label-md text-on-surface truncate">{r.name}</p><p className="font-mono text-mono-xs text-text-secondary truncate">{r.domain || r.url}</p></div>
                    </div>
                  </td>
                  <td className="py-3.5 px-md text-text-secondary">{r.category_label || r.category_id}</td>
                  <td className="py-3.5 px-md text-text-secondary">{r.type}</td>
                  <td className="py-3.5 px-md text-text-secondary">{r.pricing}</td>
                  <td className="py-3.5 px-md"><span className={`font-mono text-mono-xs px-2 py-0.5 rounded-full border ${r.status==='published' ? 'bg-accent-surface text-on-accent-surface border-border' : 'bg-background text-text-secondary border-border'}`}>{r.status}</span></td>
                  <td className="py-3.5 px-lg">
                    <div className="flex items-center justify-end gap-xs">
                      <button type="button" onClick={()=>setDrawer({mode:'edit', item:{...r, tags: Array.isArray(r.tags)?r.tags:[]}})} className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-text-secondary hover:text-on-surface"><Pencil className="w-4 h-4" strokeWidth={1.5} /></button>
                      <button type="button" onClick={()=>remove(r.id)} className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-text-secondary hover:text-badge-new"><Trash2 className="w-4 h-4" strokeWidth={1.5} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {drawer && (
        <div className="fixed inset-0 z-[60]">
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/70" onClick={()=>setDrawer(null)} />
          <aside className="absolute top-0 right-0 h-full w-full max-w-xl bg-surface border-l border-border overflow-y-auto">
            <div className="sticky top-0 bg-surface border-b border-border p-lg flex items-center justify-between">
              <div><p className="font-mono text-mono-xs text-text-secondary">{drawer.mode==='add'?'Create':'Edit'} resource</p><h2 className="font-display text-headline-sm text-on-surface">{drawer.item.name || 'New Resource'}</h2></div>
              <button type="button" onClick={()=>setDrawer(null)} className="w-9 h-9 rounded-full border border-border bg-background flex items-center justify-center text-text-secondary hover:text-on-surface"><X className="w-4 h-4" strokeWidth={1.5} /></button>
            </div>
            <div className="p-lg space-y-md">
              {[['name','Name'],['id','ID / Slug'],['url','Website URL'],['domain','Domain'],['category_label','Category'],['type','Type'],['pricing','Pricing'],['logo','Logo URL'],['preview','Preview URL']].map(([k,label]) => (
                <label key={k} className="block space-y-1.5">
                  <span className="font-label text-label-md text-on-surface">{label}</span>
                  <input value={drawer.item[k] || ''} onChange={(e)=>setDrawer(d=>({...d, item:{...d.item,[k]:e.target.value}}))} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" />
                </label>
              ))}
              <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Description</span><textarea value={drawer.item.description||''} onChange={(e)=>setDrawer(d=>({...d,item:{...d.item,description:e.target.value}}))} rows={4} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" /></label>
              <div className="flex gap-md flex-wrap">
                <label className="flex items-center gap-sm font-label text-label-md"><input type="checkbox" checked={!!drawer.item.is_new} onChange={(e)=>setDrawer(d=>({...d,item:{...d.item,is_new:e.target.checked}}))} className="rounded border-border text-primary focus:ring-0" />New</label>
                <label className="flex items-center gap-sm font-label text-label-md"><input type="checkbox" checked={!!drawer.item.featured} onChange={(e)=>setDrawer(d=>({...d,item:{...d.item,featured:e.target.checked}}))} className="rounded border-border text-primary focus:ring-0" />Featured</label>
                <select value={drawer.item.status||'published'} onChange={(e)=>setDrawer(d=>({...d,item:{...d.item,status:e.target.value}}))} className="bg-background border border-border rounded-xl px-md py-2 font-label text-label-md text-on-surface"><option value="published">Published</option><option value="draft">Draft</option></select>
              </div>
              <div className="flex justify-end gap-sm pt-sm">
                <button type="button" onClick={()=>setDrawer(null)} className="px-lg py-2 rounded-full bg-surface-elevated border border-border font-label text-label-md">Cancel</button>
                <button type="button" onClick={save} disabled={saving} className="px-lg py-2 rounded-full bg-primary text-on-primary font-label text-label-md disabled:opacity-60">{saving?'Saving...':'Save Resource'}</button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
