import { useEffect, useMemo, useState } from 'react';
import { Pencil, Search, Trash2, Upload, X } from 'lucide-react';
import { api } from '../../utils/api.js';
import Spinner from '../../components/common/Spinner.jsx';

export default function AdminAISkillsPage() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [drawer, setDrawer] = useState(null);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);

  const load = async () => {
    setLoading(true); setError('');
    try { const d = await api('/api/ai-skills/admin/all'); setRows(d.items || []); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => rows.filter((r) => {
    const text = `${r.skill_name} ${r.author_org || ''} ${r.primary_category || ''}`.toLowerCase();
    const okQ = text.includes(q.toLowerCase());
    const okS = statusFilter === 'all' ? true : r.status === statusFilter;
    return okQ && okS;
  }), [rows, q, statusFilter]);

  const save = async () => {
    if (!drawer) return;
    setSaving(true);
    try {
      const d = await api('/api/ai-skills/' + drawer.item.id, { method: 'PUT', body: JSON.stringify(drawer.item) });
      setRows((p) => p.map((x) => (x.id === d.item.id ? d.item : x)));
      setDrawer(null);
    } catch (e) { alert(e.message); } finally { setSaving(false); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try { await api('/api/ai-skills/' + id, { method: 'DELETE' }); setRows((p) => p.filter((x) => x.id !== id)); }
    catch (e) { alert(e.message); }
  };

  const importCatalog = async () => {
    if (!window.confirm('Import skills from research/ai-agent-skills-catalog.json as pending review? Existing slugs will be skipped.')) return;
    setImporting(true);
    try {
      const d = await api('/api/ai-skills/import-catalog', { method: 'POST', body: JSON.stringify({}) });
      alert(`Imported: ${d.inserted}, skipped: ${d.skipped}, total in catalog: ${d.total}`);
      await load();
    } catch (e) { alert(e.message); } finally { setImporting(false); }
  };

  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <div className="flex items-center justify-between gap-md flex-wrap">
        <div>
          <p className="font-mono text-mono-xs text-text-secondary">AI Agent Skills</p>
          <h1 className="font-display text-headline-sm text-on-surface">Skills review queue</h1>
          <p className="font-body text-body-sm text-text-secondary mt-1">Review researched skills before publishing. Keep entries factual and sourced.</p>
        </div>
        <button type="button" onClick={importCatalog} disabled={importing} className="inline-flex items-center gap-xs bg-primary text-on-primary hover:bg-primary-hover px-md py-2 rounded-full font-label text-label-md disabled:opacity-60">
          <Upload className="w-4 h-4" strokeWidth={1.5} /><span>{importing ? 'Importing...' : 'Import catalog'}</span>
        </button>
      </div>

      <div className="flex gap-sm flex-wrap items-center">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search skills..." className="w-full bg-background border border-border rounded-full pl-9 pr-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0 outline-none" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-background border border-border rounded-full px-md py-2 font-body text-body-sm text-on-surface">
          <option value="all">All statuses</option>
          <option value="pending_review">Pending review</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {error && <p className="font-mono text-mono-xs text-badge-new">{error}</p>}
      <section className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead>
              <tr className="border-b border-border font-mono text-mono-xs text-text-secondary uppercase">
                <th className="py-3 px-lg font-medium">Skill</th>
                <th className="py-3 px-md font-medium">Category</th>
                <th className="py-3 px-md font-medium">Source</th>
                <th className="py-3 px-md font-medium">Verification</th>
                <th className="py-3 px-md font-medium">Status</th>
                <th className="py-3 px-lg font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-body text-body-sm">
              {loading ? (
                <tr><td colSpan="6" className="py-10 px-lg"><div className="flex items-center gap-sm"><Spinner /><span className="font-mono text-mono-xs text-text-secondary">Loading skills...</span></div></td></tr>
              ) : filtered.map((r) => (
                <tr key={r.id} className="hover:bg-surface-elevated">
                  <td className="py-3.5 px-lg">
                    <p className="font-label text-label-md text-on-surface">{r.skill_name}</p>
                    <p className="font-mono text-mono-xs text-text-secondary truncate max-w-[420px]">{r.author_org || 'Unknown author'} · {r.slug}</p>
                  </td>
                  <td className="py-3.5 px-md text-text-secondary">{r.primary_category || '—'}</td>
                  <td className="py-3.5 px-md text-text-secondary">{r.source_type || '—'}</td>
                  <td className="py-3.5 px-md text-text-secondary">{r.verification_status || '—'}</td>
                  <td className="py-3.5 px-md"><span className="font-mono text-mono-xs px-2 py-0.5 rounded-full border border-border bg-background text-text-secondary">{r.status}</span></td>
                  <td className="py-3.5 px-lg">
                    <div className="flex items-center justify-end gap-xs">
                      <button type="button" onClick={() => setDrawer({ item: { ...r } })} className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-text-secondary hover:text-on-surface"><Pencil className="w-4 h-4" strokeWidth={1.5} /></button>
                      <button type="button" onClick={() => remove(r.id)} className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-text-secondary hover:text-badge-new"><Trash2 className="w-4 h-4" strokeWidth={1.5} /></button>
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
          <button type="button" aria-label="Close" className="absolute inset-0 bg-black/70" onClick={() => setDrawer(null)} />
          <aside className="absolute top-0 right-0 h-full w-full max-w-2xl bg-surface border-l border-border overflow-y-auto">
            <div className="sticky top-0 bg-surface border-b border-border p-lg flex items-center justify-between">
              <div><p className="font-mono text-mono-xs text-text-secondary">Review skill</p><h2 className="font-display text-headline-sm text-on-surface">{drawer.item.skill_name || 'Skill'}</h2></div>
              <button type="button" onClick={() => setDrawer(null)} className="w-9 h-9 rounded-full border border-border bg-background flex items-center justify-center text-text-secondary hover:text-on-surface"><X className="w-4 h-4" strokeWidth={1.5} /></button>
            </div>
            <div className="p-lg space-y-md">
              {[['skill_name','Name'],['slug','Slug'],['author_org','Author / org'],['primary_category','Primary category'],['license_name','License'],['official_repo_url','Official repo URL'],['skill_url','Skill URL'],['skill_md_url','SKILL.md URL']].map(([k,label]) => (
                <label key={k} className="block space-y-1.5">
                  <span className="font-label text-label-md text-on-surface">{label}</span>
                  <input value={drawer.item[k] || ''} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, [k]: e.target.value } }))} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" />
                </label>
              ))}
              <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Short description</span><textarea value={drawer.item.short_description || ''} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, short_description: e.target.value } }))} rows={3} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" /></label>
              <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Install instructions</span><textarea value={drawer.item.install_instructions || ''} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, install_instructions: e.target.value } }))} rows={4} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" /></label>
              <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Security notes</span><textarea value={drawer.item.security_notes || ''} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, security_notes: e.target.value } }))} rows={3} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" /></label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
                <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Status</span><select value={drawer.item.status || 'pending_review'} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, status: e.target.value } }))} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface"><option value="pending_review">pending_review</option><option value="published">published</option><option value="draft">draft</option><option value="rejected">rejected</option></select></label>
                <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Verification</span><select value={drawer.item.verification_status || 'pending_review'} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, verification_status: e.target.value } }))} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface"><option value="pending_review">pending_review</option><option value="source_checked">source_checked</option><option value="license_verified">license_verified</option><option value="verified">verified</option><option value="rejected">rejected</option></select></label>
                <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Source type</span><select value={drawer.item.source_type || 'official'} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, source_type: e.target.value } }))} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface"><option value="official">official</option><option value="community">community</option><option value="awesome_list">awesome_list</option><option value="marketplace">marketplace</option></select></label>
              </div>
              <label className="flex items-center gap-sm font-body text-body-sm text-on-surface"><input type="checkbox" checked={!!drawer.item.is_featured} onChange={(e) => setDrawer((d) => ({ ...d, item: { ...d.item, is_featured: e.target.checked } }))} /> Featured</label>
              <div className="flex gap-sm pt-sm">
                <button type="button" onClick={save} disabled={saving} className="bg-primary text-on-primary hover:bg-primary-hover px-lg py-2.5 rounded-full font-label text-label-md disabled:opacity-60">{saving ? 'Saving...' : 'Save changes'}</button>
                <button type="button" onClick={() => setDrawer(null)} className="bg-background border border-border text-on-surface px-lg py-2.5 rounded-full font-label text-label-md hover:bg-surface-elevated">Cancel</button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
