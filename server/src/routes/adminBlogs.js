import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

function toMySQLDate(v) {
  if (v === null || v === undefined || v === '') return null;
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return null;
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
}

const router = Router();
router.use(requireAuth, requireAdmin);

function parseTags(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') { try { const p = JSON.parse(v); return Array.isArray(p) ? p : []; } catch { return v ? v.split(',').map(s=>s.trim()).filter(Boolean) : []; } }
  return [];
}
function shape(row) { return { ...row, tags: parseTags(row.tags), featured: !!row.featured, views: Number(row.views || 0) }; }
function slugify(s='') {
  return String(s).toLowerCase().trim().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').slice(0, 200);
}

router.get('/', async (_req, res, next) => {
  try {
    const r = await query('SELECT * FROM blog_posts ORDER BY COALESCE(published_at, created_at) DESC, id DESC');
    res.json({ items: r.rows.map(shape), total: r.rows.length });
  } catch (err) { next(err); }
});

router.get('/by-slug/:slug', async (req, res, next) => {
  try {
    const r = await query('SELECT * FROM blog_posts WHERE slug = ? LIMIT 1', [req.params.slug]);
    if (!r.rows[0]) return res.status(404).json({ error: 'Blog post not found' });
    res.json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const r = await query('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [req.params.id]);
    if (!r.rows[0]) return res.status(404).json({ error: 'Blog post not found' });
    res.json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const b = req.body || {};
    const title = String(b.title || '').trim();
    if (!title) return res.status(400).json({ error: 'title is required' });
    const slug = slugify(b.slug || title);
    if (!slug) return res.status(400).json({ error: 'valid slug is required' });
    const exists = await query('SELECT id FROM blog_posts WHERE slug = ? LIMIT 1', [slug]);
    if (exists.rows.length) return res.status(409).json({ error: 'Slug already exists' });
    const status = ['draft','published','scheduled'].includes(b.status) ? b.status : 'draft';
    const publishedAt = toMySQLDate(b.published_at) || (status === 'published' ? toMySQLDate(new Date()) : null);
    await query(
      `INSERT INTO blog_posts (slug,title,excerpt,content,category,tags,author_name,author_role,author_avatar,cover_image,status,featured,read_time,views,seo_title,seo_description,published_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [slug, title, b.excerpt || null, b.content || null, b.category || null, JSON.stringify(parseTags(b.tags)), b.author_name || null, b.author_role || null, b.author_avatar || null, b.cover_image || null, status, b.featured ? 1 : 0, b.read_time || null, Number(b.views || 0), b.seo_title || null, b.seo_description || null, publishedAt]
    );
    const r = await query('SELECT * FROM blog_posts WHERE slug = ? LIMIT 1', [slug]);
    res.status(201).json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const b = req.body || {};
    const existing = await query('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [req.params.id]);
    if (!existing.rows[0]) return res.status(404).json({ error: 'Blog post not found' });
    const cur = existing.rows[0];
    const title = b.title !== undefined ? String(b.title).trim() : cur.title;
    if (!title) return res.status(400).json({ error: 'title is required' });
    const slug = b.slug !== undefined ? slugify(b.slug) : cur.slug;
    if (!slug) return res.status(400).json({ error: 'valid slug is required' });
    const dup = await query('SELECT id FROM blog_posts WHERE slug = ? AND id <> ? LIMIT 1', [slug, req.params.id]);
    if (dup.rows.length) return res.status(409).json({ error: 'Slug already exists' });
    const status = b.status !== undefined ? (['draft','published','scheduled'].includes(b.status) ? b.status : cur.status) : cur.status;
    let publishedAt = b.published_at !== undefined ? toMySQLDate(b.published_at) : toMySQLDate(cur.published_at);
    if (!publishedAt && status === 'published') publishedAt = new Date();
    await query(
      `UPDATE blog_posts SET slug=?, title=?, excerpt=?, content=?, category=?, tags=?, author_name=?, author_role=?, author_avatar=?, cover_image=?, status=?, featured=?, read_time=?, seo_title=?, seo_description=?, published_at=?, updated_at=NOW() WHERE id=?`,
      [slug, title, b.excerpt !== undefined ? b.excerpt : cur.excerpt, b.content !== undefined ? b.content : cur.content, b.category !== undefined ? b.category : cur.category, JSON.stringify(b.tags !== undefined ? parseTags(b.tags) : parseTags(cur.tags)), b.author_name !== undefined ? b.author_name : cur.author_name, b.author_role !== undefined ? b.author_role : cur.author_role, b.author_avatar !== undefined ? b.author_avatar : cur.author_avatar, b.cover_image !== undefined ? b.cover_image : cur.cover_image, status, (b.featured !== undefined ? !!b.featured : !!cur.featured) ? 1 : 0, b.read_time !== undefined ? b.read_time : cur.read_time, b.seo_title !== undefined ? b.seo_title : cur.seo_title, b.seo_description !== undefined ? b.seo_description : cur.seo_description, publishedAt, req.params.id]
    );
    const r = await query('SELECT * FROM blog_posts WHERE id = ? LIMIT 1', [req.params.id]);
    res.json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const r = await query('DELETE FROM blog_posts WHERE id = ?', [req.params.id]);
    if (!r.rowCount) return res.status(404).json({ error: 'Blog post not found' });
    res.json({ ok: true, id: Number(req.params.id) });
  } catch (err) { next(err); }
});

export default router;
