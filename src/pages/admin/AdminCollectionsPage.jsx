import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { api } from '../../utils/api.js';
import Spinner from '../../components/common/Spinner.jsx';

export default function AdminCollectionsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ id:'', title:'', description:'', image:'', featured:false, status:'published' });
  const [mode, setMode] = useState('add');
  const load = async () => {
    setLoading(true); setError('');
    try { const d = await api('/api/collections'); setRows(d.items || []); }
    catch (e) { setError(e.message || 'Failed to load collections'); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const openAdd = () => { setMode('add'); setForm({ id:`col-${Date.now()}`, title:'', description:'', image:'', featured:false, status:'published' }); setOpen(true); };
  const openEdit = (r) => { setMode('edit'); setForm({ ...r }); setOpen(true); };
  const save = async () => { if(mode==='add') await api('/api/collections',{method:'POST', body: JSON.stringify(form)}); else await api(`/api/collections/${form.id}`,{method:'PUT', body: JSON.stringify(form)}); setOpen(false); load(); };
  const del = async (id) => { if(!confirm('Delete collection?')) return; await api(`/api/collections/${id}`,{method:'DELETE'}); load(); };
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <div className="flex items-center justify-end"><button type="button" onClick={openAdd} className="inline-flex items-center gap-xs bg-primary text-on-primary hover:bg-primary-hover px-md py-2 rounded-full font-label text-label-md"><Plus className="w-4 h-4" strokeWidth={1.5} /><span>Add Collection</span></button></div>
      {error && <p className="font-mono text-mono-xs text-badge-new">{error}</p>}
      <section className="bg-surface border border-border rounded-2xl overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-left border-collapse min-w-[860px]"><thead><tr className="border-b border-border font-mono text-mono-xs text-text-secondary uppercase"><th className="py-3 px-lg font-medium">Collection</th><th className="py-3 px-md font-medium">Items</th><th className="py-3 px-md font-medium">Status</th><th className="py-3 px-md font-medium">Featured</th><th className="py-3 px-lg font-medium text-right">Actions</th></tr></thead><tbody className="divide-y divide-border font-body text-body-sm">
        {loading ? (
          <tr><td colSpan="5" className="py-10 px-lg"><div className="flex items-center gap-sm"><Spinner /><span className="font-mono text-mono-xs text-text-secondary">Loading collections...</span></div></td></tr>
        ) : rows.map((r)=>(
          <tr key={r.id} className="hover:bg-surface-elevated">
            <td className="py-3.5 px-lg">
              <div className="flex items-center gap-sm min-w-0">
                {r.image ? <img src={r.image} alt="" className="w-12 h-9 rounded-lg border border-border bg-background object-cover shrink-0" loading="lazy" /> : <div className="w-12 h-9 rounded-lg border border-border bg-background shrink-0 flex items-center justify-center"><Spinner size={14} /></div>}
                <div className="min-w-0"><p className="font-label text-label-md text-on-surface">{r.title}</p><p className="font-mono text-mono-xs text-text-secondary truncate max-w-[420px]">{r.description}</p></div>
              </div>
            </td>
            <td className="py-3.5 px-md font-mono text-mono-xs text-text-secondary">{r.count ?? '-'}</td>
            <td className="py-3.5 px-md font-mono text-mono-xs text-text-secondary">{r.status}</td>
            <td className="py-3.5 px-md font-mono text-mono-xs text-text-secondary">{r.featured ? 'Yes':'No'}</td>
            <td className="py-3.5 px-lg text-right"><div className="inline-flex gap-xs"><button type="button" onClick={()=>openEdit(r)} className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md">Edit</button><button type="button" onClick={()=>del(r.id)} className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary">Delete</button></div></td>
          </tr>
        ))}
        {!loading && rows.length===0 && <tr><td colSpan="5" className="py-8 px-lg font-mono text-mono-xs text-text-secondary">No collections yet.</td></tr>}
      </tbody></table></div></section>
      {open && <div className="fixed inset-0 z-[60] flex items-center justify-center p-md bg-black/75"><div className="w-full max-w-lg bg-surface border border-border rounded-2xl p-lg space-y-md"><div className="flex items-center justify-between"><h2 className="font-display text-headline-sm text-on-surface">{mode==='add'?'Add':'Edit'} Collection</h2><button type="button" onClick={()=>setOpen(false)} className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-text-secondary"><X className="w-4 h-4" strokeWidth={1.5} /></button></div>{[['title','Title'],['image','Image URL']].map(([k,label])=>(<label key={k} className="block space-y-1.5"><span className="font-label text-label-md">{label}</span><input value={form[k]||''} onChange={(e)=>setForm(p=>({...p,[k]:e.target.value}))} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" /></label>))}<label className="block space-y-1.5"><span className="font-label text-label-md">Description</span><textarea value={form.description||''} onChange={(e)=>setForm(p=>({...p,description:e.target.value}))} rows={3} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" /></label><div className="flex gap-md items-center"><label className="flex items-center gap-sm font-label text-label-md"><input type="checkbox" checked={!!form.featured} onChange={(e)=>setForm(p=>({...p,featured:e.target.checked}))} className="rounded border-border text-primary focus:ring-0" />Featured</label><select value={form.status} onChange={(e)=>setForm(p=>({...p,status:e.target.value}))} className="bg-background border border-border rounded-xl px-md py-2 font-label text-label-md"><option value="published">Published</option><option value="draft">Draft</option></select></div><div className="flex justify-end gap-sm pt-sm"><button type="button" onClick={()=>setOpen(false)} className="px-lg py-2 rounded-full bg-surface-elevated border border-border font-label text-label-md">Cancel</button><button type="button" onClick={save} className="px-lg py-2 rounded-full bg-primary text-on-primary font-label text-label-md">Save Collection</button></div></div></div>}
    </main>
  );
}
