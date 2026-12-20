import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import AdminBlogShell from '../../../components/admin/AdminBlogShell';
import { BLOG_POSTS } from '../../../data/blogPosts';

const statusClass = (s) => {
  if (s === 'Published') return 'bg-accent-surface text-on-accent-surface border border-border';
  if (s === 'Scheduled') return 'bg-surface-elevated text-verified border border-border';
  return 'bg-surface-elevated text-text-secondary border border-border';
};

export default function AdminBlogsPage() {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState({});

  const rows = useMemo(() => BLOG_POSTS.filter((p) => {
    if (status !== 'All' && p.status !== status) return false;
    if (cat !== 'All' && p.category !== cat) return false;
    if (q.trim()) {
      const s = q.toLowerCase();
      if (!(`${p.title} ${p.slug} ${p.author.name}`).toLowerCase().includes(s)) return false;
    }
    return true;
  }), [q, status, cat]);

  const allSelected = rows.length > 0 && rows.every((r) => selected[r.slug]);
  const selectedCount = Object.values(selected).filter(Boolean).length;
  const toggleAll = (checked) => {
    const next = { ...selected };
    rows.forEach((r) => { next[r.slug] = checked; });
    setSelected(next);
  };

  return (
    <AdminBlogShell
      breadcrumb="Blogs"
      title="Blogs"
      actions={(
        <Link to="/admin/blogs/new" className="inline-flex items-center gap-xs bg-primary text-on-primary hover:bg-primary-hover px-md py-2 rounded-full font-label text-label-md transition-colors whitespace-nowrap">
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          <span>Add New Blog</span>
        </Link>
      )}
    >
      <div className="space-y-lg">
        {/* Summary Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-md">
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs">
            <span className="font-label text-label-md text-text-secondary">Total Posts</span>
            <p className="font-display text-headline-md text-on-surface tabular-nums">6</p>
            <p className="font-mono text-mono-xs text-text-secondary">All editorial entries</p>
          </div>
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs">
            <span className="font-label text-label-md text-text-secondary">Published</span>
            <p className="font-display text-headline-md text-primary tabular-nums">4</p>
            <p className="font-mono text-mono-xs text-text-secondary">Live on /blog</p>
          </div>
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs">
            <span className="font-label text-label-md text-text-secondary">Drafts</span>
            <p className="font-display text-headline-md text-on-surface tabular-nums">1</p>
            <p className="font-mono text-mono-xs text-text-secondary">In review</p>
          </div>
          <div className="bg-surface border border-border rounded-2xl p-md space-y-xs">
            <span className="font-label text-label-md text-text-secondary">Scheduled</span>
            <p className="font-display text-headline-md text-verified tabular-nums">1</p>
            <p className="font-mono text-mono-xs text-text-secondary">Queued for release</p>
          </div>
        </section>

        {/* Search + Filters + Bulk Actions */}
        <section className="bg-surface border border-border rounded-2xl p-md space-y-md">
          <div className="flex flex-wrap items-center justify-between gap-md">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} />
              <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search title, slug, or author..." className="w-full bg-background border border-border rounded-full pl-9 pr-md py-1.5 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:border-primary focus:ring-0" />
            </div>
            <div className="flex flex-wrap items-center gap-sm">
              <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                <option value="All">All Status</option>
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
                <option value="Scheduled">Scheduled</option>
              </select>
              <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                <option value="All">All Categories</option>
                <option value="Developer">Developer</option>
                <option value="Design">Design</option>
                <option value="Productivity">Productivity</option>
                <option value="Indie Web">Indie Web</option>
              </select>
              <select aria-label="Author" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                <option>All Authors</option>
                <option>Amit Raj</option>
                <option>Maya Lin</option>
                <option>Daniel Park</option>
              </select>
              <select aria-label="Date range" className="bg-background border border-border rounded-full px-md py-1.5 font-label text-label-md text-on-surface focus:border-primary focus:ring-0">
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>All time</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-sm pt-sm border-t border-border">
            <div className="flex items-center gap-sm">
              <span className="font-mono text-mono-xs text-text-secondary tabular-nums">{selectedCount} selected</span>
              <button type="button" className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface transition-colors">Publish Selected</button>
              <button type="button" className="px-3 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface transition-colors">Move to Draft</button>
            </div>
            <span className="font-mono text-mono-xs text-text-secondary tabular-nums">Sorted by latest updated</span>
          </div>
        </section>

        {/* Blog Posts Table */}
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
                {rows.map((post) => (
                  <tr key={post.slug} className="hover:bg-surface-elevated transition-colors">
                    <td className="py-3.5 px-md"><input type="checkbox" checked={!!selected[post.slug]} onChange={(e) => setSelected((s) => ({ ...s, [post.slug]: e.target.checked }))} className="rounded bg-background border-border text-primary focus:ring-0" aria-label={`Select ${post.title}`} /></td>
                    <td className="py-3.5 px-md">
                      <div className="flex items-center gap-sm min-w-[260px]">
                        <img src={post.image} alt={post.title} className="w-14 h-10 rounded-lg object-cover border border-border shrink-0" />
                        <div className="min-w-0">
                          <Link to={`/admin/blogs/${post.slug}`} className="font-label text-label-md text-on-surface hover:text-primary transition-colors block truncate">{post.title}</Link>
                          <p className="font-mono text-mono-xs text-text-secondary truncate">/blog/{post.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-md text-text-secondary whitespace-nowrap">{post.category}</td>
                    <td className="py-3.5 px-md whitespace-nowrap">
                      <div className="flex items-center gap-xs">
                        <img src={post.author.avatar} alt={post.author.name} className="w-6 h-6 rounded-full object-cover border border-border" />
                        <span className="text-on-surface">{post.author.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-md whitespace-nowrap"><span className={`font-mono text-mono-xs px-2.5 py-0.5 rounded-full ${statusClass(post.status)}`}>{post.status}</span></td>
                    <td className="py-3.5 px-md font-mono text-mono-xs text-text-secondary tabular-nums whitespace-nowrap">{post.dateTime}</td>
                    <td className="py-3.5 px-lg text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-xs">
                        <Link to={`/admin/blogs/${post.slug}`} className="px-2.5 py-1 rounded-full bg-background border border-border font-label text-label-md text-on-surface hover:border-primary">View</Link>
                        <Link to={`/admin/blogs/${post.slug}/edit`} className="px-2.5 py-1 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover">Edit</Link>
                        <button type="button" className="px-2.5 py-1 rounded-full bg-background border border-border font-label text-label-md text-text-secondary hover:text-on-surface">Duplicate</button>
                        <button type="button" className="px-2.5 py-1 rounded-full bg-badge-new text-on-badge-new font-label text-label-md hover:opacity-90">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-lg py-md border-t border-border flex items-center justify-between gap-md">
            <span className="font-mono text-mono-xs text-text-secondary tabular-nums">Showing {rows.length} of 6 posts</span>
            <div className="flex items-center gap-xs">
              <button type="button" disabled className="px-3 py-1 rounded-full border border-border bg-background font-label text-label-md text-text-secondary opacity-50">Previous</button>
              <button type="button" className="px-3 py-1 rounded-full border border-border bg-accent-surface font-label text-label-md text-primary">1</button>
              <button type="button" disabled className="px-3 py-1 rounded-full border border-border bg-background font-label text-label-md text-text-secondary opacity-50">Next</button>
            </div>
          </div>
        </section>
      </div>
    </AdminBlogShell>
  );
}
