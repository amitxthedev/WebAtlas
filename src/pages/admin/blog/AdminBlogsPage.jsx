import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import { api } from '../../../utils/api';

const statusClass = (s) => {
  if (s === 'published' || s === 'Published') return 'bg-accent-surface text-on-accent-surface border border-border';
  if (s === 'scheduled' || s === 'Scheduled') return 'bg-surface-elevated text-verified border border-border';
  return 'bg-surface-elevated text-text-secondary border border-border';
};
const fmt = (v) => { if (!v) return 'Not published'; const d=new Date(v); return Number.isNaN(d.getTime()) ? 'Not published' : d.toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}); };
const label = (s) => ({published:'Published',draft:'Draft',scheduled:'Scheduled'}[s] || s || 'Draft');
const inRange = (v, range) => {
  if (range === 'All time' || !v) return range === 'All time';
  const d = new Date(v); if (Number.isNaN(d.getTime())) return false;
  const days = range === 'Last 30 days' ? 30 : range === 'Last 90 days' ? 90 : null;
  if (!days) return true;
  return (Date.now() - d.getTime()) <= days * 86400000;
};

export default function AdminBlogsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const [cat, setCat] = useState('All');
  const [author, setAuthor] = useState('All Authors');
  const [dateRange, setDateRange] = useState('All time');
  const [selected, setSelected] = useState({});
  const [busy, setBusy] = useState('');

  const load = async () => {
    setLoading(true);
    try { const d = await api('/api/admin/blogs'); setItems(Array.isArray(d.items) ? d.items : []); }
    catch { setItems([]); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const authors = useMemo(() => ['All Authors', ...Array.from(new Set(items.map((p) => (p.author_name || '').trim()).filter(Boolean)))], [items]);

  const rows = useMemo(() => items.filter((p) => {
    if (status !== 'All' && label(p.status) !== status) return false;
    if (cat !== 'All' && (p.category || '') !== cat) return false;
    if (author !== 'All Authors' && (p.author_name || '') !== author) return false;
    if (dateRange !== 'All time') {
      const base = p.published_at || p.updated_at || p.created_at;
      if (!inRange(base, dateRange)) return false;
    }
    if (q.trim()) { const s=q.toLowerCase(); if (!(`${p.title||''} ${p.slug||''} ${p.author_name||''}`).toLowerCase().includes(s)) return false; }
    return true;
  }), [items, q, status, cat, author, dateRange]);

  const allSelected = rows.length > 0 && rows.every((r) => selected[r.id]);
  const selectedIds = rows.filter((r) => selected[r.id]).map((r) => r.id);
  const selectedCount = selectedIds.length;
  const toggleAll = (checked) => { const next={...selected}; rows.forEach((r)=>{next[r.id]=checked;}); setSelected(next); };

  const onDelete = async (id) => {
    if (!window.confirm('Delete this blog post?')) return;
    await api(`/api/admin/blogs/${id}`, { method: 'DELETE' });
    setItems((prev) => prev.filter((p) => p.id !== id));
    setSelected((s) => { const n = { ...s }; delete n[id]; return n; });
  };

  const onDuplicate = async (post) => {
    setBusy(`dup-${post.id}`);
    try {
      const base = post.slug || 'post';
      const slug = `${base}-copy-${Date.now().toString().slice(-5)}`.slice(0, 80);
      await api('/api/admin/blogs', {
        method: 'POST',
        body: JSON.stringify({
          ...post,
          title: `${post.title || 'Untitled'} (Copy)`,
          slug,
          status: 'draft',
          published_at: null,
          seo_title: post.seo_title || `${post.title || 'Untitled'} (Copy)`,
        }),
      });
      await load();
    } catch (e) {
      window.alert(e.message || 'Could not duplicate post');
    } finally { setBusy(''); }
  };

  const bulkSetStatus = async (nextStatus) => {
    if (!selectedIds.length) return;
    setBusy(`bulk-${nextStatus}`);
    try {
      for (const id of selectedIds) {
        const post = items.find((p) => p.id === id);
        if (!post) continue;
        await api(`/api/admin/blogs/${id}`, { method: 'PUT', body: JSON.stringify({ ...post, status: nextStatus }) });
      }
      await load();
      setSelected({});
    } catch (e) {
      window.alert(e.message || 'Bulk action failed');
    } finally { setBusy(''); }
  };

  const counts = useMemo(() => ({
    total: items.length,
    published: items.filter((p)=>p.status==='published').length,
    draft: items.filter((p)=>p.status==='draft').length,
    scheduled: items.filter((p)=>p.status==='scheduled').length,
  }), [items]);

  return (
    <AdminBlogShell breadcrumb="Blogs" title="Blogs" actions={(
      <Link to="/admin/blogs/new" className="inline-flex items-center gap-xs bg-primary text-on-primary hover:bg-primary-hover px-md py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap">
        <Plus className="w-4 h-4" strokeWidth={1.5} /><span>Add New Blog</span>
      </Link>
    )}>
      <div className="space-y-lg">
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-md">
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs"><span className="font-label text-label-md text-text-secondary">Total Posts</span><p className="font-display text-headline-md text-on-surface tabular-nums">{counts.total}</p><p className="font-mono text-mono-xs text-text-secondary">All editorial entries</p></div>
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs"><span className="font-label text-label-md text-text-secondary">Published</span><p className="font-display text-headline-md text-primary tabular-nums">{counts.published}</p><p className="font-mono text-mono-xs text-text-secondary">Live on /blog</p></div>
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs"><span className="font-label text-label-md text-text-secondary">Drafts</span><p className="font-display text-headline-md text-on-surface tabular-nums">{counts.draft}</p><p className="font-mono text-mono-xs text-text-secondary">In review</p></div>
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs"><span className="font-label text-label-md text-text-secondary">Scheduled</span><p className="font-display text-headline-md text-verified tabular-nums">{counts.scheduled}</p><p className="font-mono text-mono-xs text-text-secondary">Queued for release</p></div>
        </section>

        <section className="bg-surface border border-border rounded-2xl p-md space-y-md">
          <div className="flex flex-wrap items-center justify-between gap-md">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
              <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search title, slug, or author..." className="w-full bg-background border border-border rounded-full pl-9 pr-md py-1.5 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
            </div>
            <div className="flex flex-wrap items-center gap-sm">
              <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                <option value="All">All Status</option><option value="Published">Published</option><option value="Draft">Draft</option><option value="Scheduled">Scheduled</option>
              </select>
              <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                <option value="All">All Categories</option><option value="Developer">Developer</option><option value="Design">Design</option><option value="Productivity">Productivity</option><option value="Indie Web">Indie Web</option>
              </select>
              <select value={author} onChange={(e) => setAuthor(e.target.value)} aria-label="Author" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                {authors.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
              <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} aria-label="Date range" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                <option>All time</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-sm pt-sm border-t border-border">
            <div className="flex items-center gap-sm">
              <span className="font-mono text-mono-xs text-text-secondary tabular-nums">{selectedCount} selected</span>
              <button type="button" disabled={!selectedCount || !!busy} onClick={() => bulkSetStatus('published')} className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface transition-colors disabled:opacity-50">Publish Selected</button>
              <button type="button" disabled={!selectedCount || !!busy} onClick={() => bulkSetStatus('draft')} className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface transition-colors disabled:opacity-50">Move to Draft</button>
            </div>
            <span className="font-mono text-mono-xs text-text-secondary tabular-nums">Sorted by latest updated</span>
          </div>
        </section>

        <section className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-surface-elevated font-mono text-mono-xs text-text-secondary uppercase">
                  <th className="py-3 px-md w-10"><input type="checkbox" aria-label="Select all posts" checked={allSelected} onChange={(e) => toggleAll(e.target.checked)} className="rounded bg-background border-border text-primary focus:ring-0" /></th>
                  <th className="py-3 px-md font-medium">Article</th>
                  <th className="py-3 px-md font-medium">Category</th>
                  <th className="py-3 px-md font-medium">Author</th>
                  <th className="py-3 px-md font-medium">Status</th>
                  <th className="py-3 px-md font-medium">Publish Date</th>
                  <th className="py-3 px-lg font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-body text-body-sm">
                {!loading && rows.length === 0 && (
                  <tr><td colSpan={7} className="py-10 px-md text-center font-body text-body-sm text-text-secondary">No blog posts yet. Create the first real post.</td></tr>
                )}
                {rows.map((post) => (
                  <tr key={post.id} className="hover:bg-surface-elevated transition-colors">
                    <td className="py-3.5 px-md"><input type="checkbox" checked={!!selected[post.id]} onChange={(e) => setSelected((s) => ({ ...s, [post.id]: e.target.checked }))} className="rounded bg-background border-border text-primary focus:ring-0" aria-label={`Select ${post.title}`} /></td>
                    <td className="py-3.5 px-md">
                      <div className="flex items-center gap-sm min-w-[260px]">
                        {post.cover_image ? <img src={post.cover_image} alt={post.title} className="w-14 h-10 rounded-lg object-cover border border-border shrink-0" /> : <div className="w-14 h-10 rounded-lg bg-surface-elevated border border-border shrink-0" />}
                        <div className="min-w-0">
                          <Link to={`/admin/blogs/${post.slug}`} className="font-label text-label-md text-on-surface hover:text-primary transition-colors block truncate">{post.title}</Link>
                          <p className="font-mono text-mono-xs text-text-secondary truncate">/blog/{post.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-md text-text-secondary whitespace-nowrap">{post.category || '—'}</td>
                    <td className="py-3.5 px-md whitespace-nowrap"><span className="text-on-surface">{post.author_name || '—'}</span></td>
                    <td className="py-3.5 px-md whitespace-nowrap"><span className={`font-mono text-mono-xs px-2.5 py-0.5 rounded-full ${statusClass(post.status)}`}>{label(post.status)}</span></td>
                    <td className="py-3.5 px-md font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">{fmt(post.published_at)}</td>
                    <td className="py-3.5 px-lg text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-xs">
                        <Link to={`/admin/blogs/${post.slug}`} className="px-2.5 py-1 rounded-full bg-background border border-border font-label text-label-md text-on-surface hover:border-primary">View</Link>
                        <Link to={`/admin/blogs/${post.slug}/edit`} className="px-2.5 py-1 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover">Edit</Link>
                        <button type="button" disabled={busy===`dup-${post.id}`} onClick={() => onDuplicate(post)} className="px-2.5 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface disabled:opacity-50">Duplicate</button>
                        <button type="button" onClick={() => onDelete(post.id)} className="px-2.5 py-1 rounded-full bg-badge-new text-on-badge-new font-label text-label-md hover:opacity-90">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-lg py-md border-t border-border flex items-center justify-between gap-md">
            <span className="font-mono text-mono-xs text-text-secondary tabular-nums">Showing {rows.length} of {items.length} posts</span>
            <div className="flex items-center gap-xs"><button type="button" disabled className="px-3 py-1 rounded-full border border-border bg-background font-label text-label-md text-text-secondary opacity-50">Previous</button><button type="button" className="px-3 py-1 rounded-full border border-border bg-accent-surface font-label text-label-md text-primary">1</button><button type="button" disabled className="px-3 py-1 rounded-full border border-border bg-background font-label text-label-md text-text-secondary opacity-50">Next</button></div>
          </div>
        </section>
      </div>
    </AdminBlogShell>
  );
}
