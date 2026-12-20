import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Eye } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import { api } from '../../../utils/api';
import { useAuth } from '../../../context/AuthContext';

export default function AdminBlogEditPage() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api(`/api/admin/blogs/by-slug/${encodeURIComponent(slug)}`)
      .then((d) => { if (alive) { const p=d.item; setForm({ ...p, tags: Array.isArray(p.tags)?p.tags.join(', '):(p.tags||''), published_at: p.published_at ? new Date(p.published_at).toISOString().slice(0,16) : '' }); } })
      .catch((e) => { if (alive) setError(e.message || 'Failed to load'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [slug]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const save = async (nextStatus) => {
    if (!form) return;
    setSaving(true); setError('');
    try {
      const finalStatus = nextStatus || form.status;
      const autoDate = (finalStatus === 'published' || finalStatus === 'scheduled')
        ? (form.published_at || new Date().toISOString())
        : (form.published_at || null);
      const payload = {
        ...form,
        status: finalStatus,
        author_name: user?.name || form.author_name || '',
        author_role: 'Admin',
        author_avatar: user?.avatar_url || form.author_avatar || '',
        tags: String(form.tags||'').split(',').map(s=>s.trim()).filter(Boolean),
        published_at: autoDate,
      };
      const d = await api(`/api/admin/blogs/${form.id}`, { method: 'PUT', body: JSON.stringify(payload) });
      nav(`/admin/blogs/${d.item.slug}/edit`, { replace: true });
      setForm((f)=>({ ...f, ...d.item, tags: Array.isArray(d.item.tags)?d.item.tags.join(', '):(d.item.tags||''), published_at: d.item.published_at ? new Date(d.item.published_at).toISOString().slice(0,16) : '' }));
    } catch (e) { setError(e.message || 'Failed to save'); }
    finally { setSaving(false); }
  };

  return (
    <AdminBlogShell breadcrumb="Edit Post" title={form?.title ? `Edit: ${form.title.slice(0,42)}${form.title.length>42?'…':''}` : 'Edit Blog Post'} actions={(
      <>
        {form?.slug && <Link to={`/admin/blogs/${form.slug}`} className="hidden sm:inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-background font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap"><Eye className="w-4 h-4" strokeWidth={1.5} /><span>Preview</span></Link>}
        <button type="button" disabled={saving || !form} onClick={() => save('draft')} className="px-md py-2 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">Save Draft</button>
        <button type="button" disabled={saving || !form} onClick={() => save('published')} className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap">{saving ? 'Saving...' : 'Update / Publish'}</button>
      </>
    )}>
      {loading && <div className="bg-surface border border-border rounded-2xl p-lg font-mono text-mono-xs text-text-secondary">Loading...</div>}
      {error && <div className="mb-md bg-badge-new/10 border border-badge-new/30 text-badge-new rounded-xl px-md py-sm font-body text-body-sm">{error}</div>}
      {form && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-8 space-y-lg">
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <div className="space-y-xs"><label className="block font-label text-label-md text-on-surface">Post Title</label><input value={form.title||''} onChange={set('title')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2.5 font-display text-headline-sm text-on-surface focus:border-primary focus:ring-0" /></div>
              <div className="space-y-xs"><label className="block font-label text-label-md text-on-surface">URL Slug</label><div className="flex items-center bg-background border border-border rounded-xl overflow-hidden focus-within:border-primary"><span className="px-md py-2 font-mono text-mono-xs text-text-secondary bg-surface-elevated border-r border-border">/blog/</span><input value={form.slug||''} onChange={set('slug')} type="text" className="flex-1 bg-transparent border-0 px-md py-2 font-mono text-mono-xs text-on-surface focus:ring-0" /></div></div>
              <div className="space-y-xs"><label className="block font-label text-label-md text-on-surface">Subtitle / Excerpt</label><textarea value={form.excerpt||''} onChange={set('excerpt')} rows={2} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
            </section>
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <label className="block font-label text-label-md text-on-surface">Content</label>
              <textarea value={form.content||''} onChange={set('content')} rows={18} className="w-full bg-background border border-border rounded-xl px-md py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-0" />
            </section>
          </div>
          <aside className="lg:col-span-4 space-y-lg">
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <div className="flex items-center justify-between"><h2 className="font-display text-headline-sm text-on-surface">Publishing</h2><span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">{form.status}</span></div>
              <div className="space-y-sm">
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Status</label><select value={form.status||'draft'} onChange={set('status')} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0"><option value="published">Published</option><option value="draft">Draft</option><option value="scheduled">Scheduled</option></select></div>
                <div>
                  <label className="block font-label text-label-md text-text-secondary mb-1">Publish Date &amp; Time</label>
                  <input value={form.published_at ? new Date(form.published_at).toLocaleString() : 'Auto-set on publish'} readOnly disabled className="w-full bg-surface-elevated border border-border rounded-xl px-md py-2 font-mono text-mono-xs text-text-secondary opacity-100" />
                  <p className="font-mono text-mono-xs text-text-secondary mt-1">Automatically set when published.</p>
                </div>
                <div>
                  <label className="block font-label text-label-md text-text-secondary mb-1">Author</label>
                  <div className="flex items-center gap-sm bg-surface-elevated border border-border rounded-xl px-md py-2">
                    {(form.author_avatar || user?.avatar_url) ? <img src={form.author_avatar || user?.avatar_url} alt={form.author_name || 'Author'} className="w-8 h-8 rounded-full object-cover border border-border" referrerPolicy="no-referrer" /> : <div className="w-8 h-8 rounded-full bg-accent-surface border border-border" />}
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-on-surface truncate">{form.author_name || user?.name || 'Admin'}</p>
                      <p className="font-mono text-mono-xs text-text-secondary truncate">{form.author_role || 'Admin'}</p>
                    </div>
                  </div>
                  <p className="font-mono text-mono-xs text-text-secondary mt-1">Fetched from your Google account (not editable).</p>
                </div>
              </div>
            </section>
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <h2 className="font-display text-headline-sm text-on-surface">Organization</h2>
              <div className="space-y-sm">
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Category</label><select value={form.category||''} onChange={set('category')} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0"><option>Developer</option><option>Design</option><option>Productivity</option><option>Indie Web</option></select></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Tags</label><input value={form.tags||''} onChange={set('tags')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Cover Image URL</label><input value={form.cover_image||''} onChange={set('cover_image')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Author Avatar URL</label><input value={form.author_avatar||''} onChange={set('author_avatar')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Read Time</label><input value={form.read_time||''} onChange={set('read_time')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
              </div>
            </section>
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <h2 className="font-display text-headline-sm text-on-surface">SEO &amp; Social</h2>
              <div className="space-y-sm">
                <div><label className="block font-label text-label-md text-text-secondary mb-1">SEO Title</label><input value={form.seo_title||''} onChange={set('seo_title')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Meta Description</label><textarea value={form.seo_description||''} onChange={set('seo_description')} rows={3} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
              </div>
            </section>
          </aside>
        </div>
      )}
    </AdminBlogShell>
  );
}
