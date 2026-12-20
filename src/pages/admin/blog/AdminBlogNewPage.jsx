import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import { api } from '../../../utils/api';
import { useAuth } from '../../../context/AuthContext';

const makeEmpty = (user) => ({
  title:'', slug:'', excerpt:'', content:'', category:'Developer', tags:'',
  author_name: user?.name || '',
  author_role: 'Admin',
  author_avatar: user?.avatar_url || '',
  cover_image:'', status:'draft', read_time:'', seo_title:'', seo_description:'',
  published_at: ''
});

export default function AdminBlogNewPage() {
  const nav = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState(() => makeEmpty(user));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    setForm((f) => ({
      ...f,
      author_name: user?.name || f.author_name || '',
      author_role: 'Admin',
      author_avatar: user?.avatar_url || f.author_avatar || '',
    }));
  }, [user?.name, user?.avatar_url]);

  const save = async (status) => {
    setSaving(true); setError('');
    try {
      const finalStatus = status || form.status;
      const autoDate = (finalStatus === 'published' || finalStatus === 'scheduled')
        ? (form.published_at || new Date().toISOString())
        : (form.published_at || null);
      const payload = {
        ...form,
        status: finalStatus,
        author_name: user?.name || form.author_name || '',
        author_role: 'Admin',
        author_avatar: user?.avatar_url || form.author_avatar || '',
        tags: form.tags.split(',').map(s=>s.trim()).filter(Boolean),
        published_at: autoDate,
      };
      const d = await api('/api/admin/blogs', { method: 'POST', body: JSON.stringify(payload) });
      nav(`/admin/blogs/${d.item.slug}/edit`);
    } catch (e) { setError(e.message || 'Failed to save'); }
    finally { setSaving(false); }
  };

  return (
    <AdminBlogShell breadcrumb="New Blog Post" title="Create Blog Post" actions={(
      <>
        <Link to="/admin/blogs" className="hidden sm:inline-flex items-center gap-xs px-md py-2 rounded-full border border-border bg-surface font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap"><Eye className="w-4 h-4" strokeWidth={1.5} /><span>Back</span></Link>
        <button type="button" disabled={saving} onClick={() => save('draft')} className="hidden sm:inline-flex px-md py-2 rounded-full border border-border bg-surface-elevated font-label text-label-md text-on-surface hover:border-primary transition-colors whitespace-nowrap">Save Draft</button>
        <button type="button" disabled={saving} onClick={() => save('published')} className="px-md py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors whitespace-nowrap">{saving ? 'Saving...' : 'Publish'}</button>
      </>
    )}>
      <div className="space-y-md">
        {error && <div className="bg-badge-new/10 border border-badge-new/30 text-badge-new rounded-xl px-md py-sm font-body text-body-sm">{error}</div>}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-8 space-y-lg">
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <div className="space-y-xs"><label className="block font-label text-label-md text-on-surface">Post Title</label><input value={form.title} onChange={set('title')} type="text" placeholder="Post title" className="w-full bg-background border border-border rounded-xl px-md py-2.5 font-display text-headline-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" /></div>
              <div className="space-y-xs"><label className="block font-label text-label-md text-on-surface">URL Slug</label><div className="flex items-center bg-background border border-border rounded-xl overflow-hidden focus-within:border-primary"><span className="px-md py-2 font-mono text-mono-xs text-text-secondary bg-surface-elevated border-r border-border">/blog/</span><input value={form.slug} onChange={set('slug')} type="text" placeholder="post-slug" className="flex-1 bg-transparent border-0 px-md py-2 font-mono text-mono-xs text-on-surface placeholder:text-text-secondary focus:ring-0" /></div></div>
              <div className="space-y-xs"><label className="block font-label text-label-md text-on-surface">Subtitle / Excerpt</label><textarea value={form.excerpt} onChange={set('excerpt')} rows={2} placeholder="Short summary..." className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" /></div>
            </section>
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <label className="block font-label text-label-md text-on-surface">Content</label>
              <textarea value={form.content} onChange={set('content')} rows={16} placeholder="Write the real blog post content here..." className="w-full bg-background border border-border rounded-xl px-md py-3 font-body text-body-md text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
              <p className="font-mono text-mono-xs text-text-secondary">Use blank lines between paragraphs.</p>
            </section>
          </div>
          <aside className="lg:col-span-4 space-y-lg">
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <h2 className="font-display text-headline-sm text-on-surface">Publishing</h2>
              <div className="space-y-sm">
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Status</label><select value={form.status} onChange={set('status')} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0"><option value="draft">Draft</option><option value="published">Published</option><option value="scheduled">Scheduled</option></select></div>
                <div>
                  <label className="block font-label text-label-md text-text-secondary mb-1">Publish Date &amp; Time</label>
                  <input value={form.published_at ? new Date(form.published_at).toLocaleString() : 'Auto-set on publish'} readOnly disabled className="w-full bg-surface-elevated border border-border rounded-xl px-md py-2 font-mono text-mono-xs text-text-secondary opacity-100" />
                  <p className="font-mono text-mono-xs text-text-secondary mt-1">Automatically set when published.</p>
                </div>
                <div>
                  <label className="block font-label text-label-md text-text-secondary mb-1">Author</label>
                  <div className="flex items-center gap-sm bg-surface-elevated border border-border rounded-xl px-md py-2">
                    { (user?.avatar_url || form.author_avatar) ? <img src={user?.avatar_url || form.author_avatar} alt={user?.name || 'Author'} className="w-8 h-8 rounded-full object-cover border border-border" referrerPolicy="no-referrer" /> : <div className="w-8 h-8 rounded-full bg-accent-surface border border-border" /> }
                    <div className="min-w-0">
                      <p className="font-label text-label-md text-on-surface truncate">{user?.name || form.author_name || 'Admin'}</p>
                      <p className="font-mono text-mono-xs text-text-secondary truncate">Admin</p>
                    </div>
                  </div>
                  <p className="font-mono text-mono-xs text-text-secondary mt-1">Fetched from your Google account (not editable).</p>
                </div>
              </div>
            </section>
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <h2 className="font-display text-headline-sm text-on-surface">Organization</h2>
              <div className="space-y-sm">
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Category</label><select value={form.category} onChange={set('category')} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0"><option>Developer</option><option>Design</option><option>Productivity</option><option>Indie Web</option></select></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Tags</label><input value={form.tags} onChange={set('tags')} type="text" placeholder="free-tier, open-source" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" /><p className="font-mono text-mono-xs text-text-secondary mt-1">Separate tags with commas.</p></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Cover Image URL</label><input value={form.cover_image} onChange={set('cover_image')} type="text" placeholder="https://..." className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" /></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Author Avatar URL</label><input value={form.author_avatar} onChange={set('author_avatar')} type="text" placeholder="https://..." className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" /></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Read Time</label><input value={form.read_time} onChange={set('read_time')} type="text" placeholder="5 min read" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" /></div>
              </div>
            </section>
            <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
              <h2 className="font-display text-headline-sm text-on-surface">SEO &amp; Social</h2>
              <div className="space-y-sm">
                <div><label className="block font-label text-label-md text-text-secondary mb-1">SEO Title</label><input value={form.seo_title} onChange={set('seo_title')} type="text" className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
                <div><label className="block font-label text-label-md text-text-secondary mb-1">Meta Description</label><textarea value={form.seo_description} onChange={set('seo_description')} rows={3} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </AdminBlogShell>
  );
}
