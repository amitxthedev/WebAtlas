import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Eye } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import BlogBlockEditor from '../../../components/admin/BlogBlockEditor';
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
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    api(`/api/admin/blogs/by-slug/${encodeURIComponent(slug)}`)
      .then((d) => setForm({ ...d.item, tags: Array.isArray(d.item.tags) ? d.item.tags.join(', ') : (d.item.tags || '') }))
      .catch((e) => setError(e.message || 'Failed to load'))
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (!user) return;
    setForm((f) => {
      if (!f) return f;
      const avatar = user.avatar || '';
      const name = user.name || f.author_name || '';
      if (f.author_avatar === avatar && f.author_name === name) return f;
      return { ...f, author_name: name, author_avatar: avatar };
    });
  }, [user?.avatar, user?.name]);

  const save = async (status) => {
    setError(''); setSaving(true);
    try {
      const finalStatus = status || form.status;
      const autoDate = (finalStatus === 'published' || finalStatus === 'scheduled')
        ? (form.published_at || new Date().toISOString())
        : form.published_at;
      const payload = { ...form, status: finalStatus, published_at: autoDate, author_name: user?.name || form.author_name, author_avatar: user?.avatar || '' };
      const d = await api(`/api/admin/blogs/${form.id}`, { method: 'PUT', body: JSON.stringify(payload) });
      setForm({ ...d.item, tags: Array.isArray(d.item.tags) ? d.item.tags.join(', ') : (d.item.tags || '') });
      if (d.item.slug !== slug) nav(`/admin/blogs/${d.item.slug}/edit`, { replace: true });
    } catch (e) { setError(e.message || 'Failed to save'); }
    finally { setSaving(false); }
  };

  return (
    <AdminBlogShell breadcrumb="Edit Post" title={form?.title ? `Edit: ${form.title.slice(0,42)}${form.title.length>42?'…':''}` : 'Edit Blog Post'} actions={(
        <>
          {form?.slug && <Link to={`/admin/blogs/${form.slug}`} className="hidden sm:inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-background font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap"><Eye className="w-4 h-4" strokeWidth={1.5} /><span>Preview</span></Link>}
          <button type="button" disabled={saving || !form} onClick={() => save('draft')} className="hidden sm:inline-flex px-md py-2 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface hover:border-badge-new transition-colors whitespace-nowrap">Unpublish</button>
          <button type="button" disabled={saving || !form} onClick={() => save('published')} className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap">{saving ? 'Saving...' : 'Update Post'}</button>
        </>
      )}>
      {loading && <div className="font-body text-body-sm text-text-secondary">Loading post...</div>}
      {error && <div className="mb-md bg-badge-new/10 border border-badge-new/30 text-badge-new rounded-xl px-md py-sm font-body text-body-sm">{error}</div>}
      {form && (
        <div className="space-y-md">
          <div className="flex sm:hidden flex-wrap items-center gap-xs">
            <button type="button" disabled={saving} onClick={() => save('draft')} className="px-md py-1.5 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface">Save Draft</button>
            <button type="button" disabled={saving} onClick={() => save('draft')} className="px-md py-1.5 rounded-full border border-border bg-surface font-label text-label-md text-on-surface">Unpublish</button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-8 space-y-md">
              <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
                <div className="space-y-xs">
                  <label className="block font-label text-label-md text-on-surface">Post Title</label>
                  <input value={form.title||''} onChange={set('title')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-3 font-display text-headline-sm text-on-surface focus:border-primary focus:ring-0" />
                </div>
                <div className="space-y-xs">
                  <label className="block font-label text-label-md text-on-surface">Excerpt</label>
                  <textarea value={form.excerpt||''} onChange={set('excerpt')} rows={3} className="w-full bg-background border border-border rounded-xl px-md py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-0" />
                </div>
              </section>

              <BlogBlockEditor value={form.content || ''} onChange={(content) => setForm((f) => ({ ...f, content }))} />

              <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-headline-sm text-on-surface">Post Info</h2>
                  <span className="font-mono text-mono-xs text-text-secondary">Real data</span>
                </div>
                <div className="divide-y divide-border font-body text-body-sm">
                  <div className="py-sm flex items-center justify-between gap-md">
                    <div>
                      <p className="font-label text-label-md text-on-surface">Last updated</p>
                      <p className="font-mono text-mono-xs text-text-secondary tabular-nums">{form.updated_at ? new Date(form.updated_at).toLocaleString() : '—'}</p>
                    </div>
                    <span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">Current</span>
                  </div>
                  <div className="py-sm flex items-center justify-between gap-md">
                    <div>
                      <p className="font-label text-label-md text-on-surface">Created</p>
                      <p className="font-mono text-mono-xs text-text-secondary tabular-nums">{form.created_at ? new Date(form.created_at).toLocaleString() : '—'}</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <aside className="lg:col-span-4 space-y-md lg:sticky lg:top-24">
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
                  <div>
                    <span className="block font-label text-label-md text-text-secondary mb-1">Featured Image</span>
                    <div className="rounded-xl overflow-hidden border border-border bg-background">
                      {form.cover_image ? <img src={form.cover_image} alt="Featured cover" className="w-full aspect-[16/9] object-cover" /> : <div className="w-full aspect-[16/9] bg-surface-elevated flex items-center justify-center font-mono text-mono-xs text-text-secondary">No cover image</div>}
                      <div className="p-sm space-y-xs">
                        <input value={form.cover_image||''} onChange={set('cover_image')} type="text" placeholder="https://..." className="w-full bg-surface border border-border rounded-lg px-sm py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
                      </div>
                    </div>
                  </div>
                  <div><label className="block font-label text-label-md text-text-secondary mb-1">Read Time</label><input value={form.read_time||''} onChange={set('read_time')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
                </div>
              </section>
              <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
                <h2 className="font-display text-headline-sm text-on-surface">SEO &amp; Social</h2>
                <div className="space-y-sm">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="font-label text-label-md text-text-secondary">SEO Title</label>
                      <span className="font-mono text-mono-xs text-primary tabular-nums">{(form.seo_title||'').length} / 60</span>
                    </div>
                    <input value={form.seo_title||''} onChange={set('seo_title')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="font-label text-label-md text-text-secondary">Meta Description</label>
                      <span className="font-mono text-mono-xs text-primary tabular-nums">{(form.seo_description||'').length} / 160</span>
                    </div>
                    <textarea value={form.seo_description||''} onChange={set('seo_description')} rows={3} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" />
                  </div>
                </div>
              </section>
            </aside>
          </div>
        </div>
      )}
    </AdminBlogShell>
  );
}
