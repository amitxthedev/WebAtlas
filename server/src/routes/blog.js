import { Router } from 'express';
import { query } from '../db/pool.js';

const router = Router();

function parseTags(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') { try { const p = JSON.parse(v); return Array.isArray(p) ? p : []; } catch { return v ? v.split(',').map(s=>s.trim()).filter(Boolean) : []; } }
  return [];
}

function shape(row) {
  return {
    ...row,
    tags: parseTags(row.tags),
    featured: !!row.featured,
    views: Number(row.views || 0),
  };
}

router.get('/', async (req, res, next) => {
  try {
    const { q, category, tag, status, limit, featured } = req.query;
    const where = ["status = 'published'"];
    const vals = [];
    if (q) { const like = `%${String(q).toLowerCase()}%`; where.push('(LOWER(title) LIKE ? OR LOWER(excerpt) LIKE ? OR LOWER(COALESCE(content,\'\')) LIKE ?)'); vals.push(like, like, like); }
    if (category) { where.push('category = ?'); vals.push(category); }
    if (tag) { where.push('JSON_CONTAINS(tags, JSON_QUOTE(?))'); vals.push(tag); }
    if (featured === 'true') { where.push('featured = 1'); }
    const lim = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);
    const r = await query(`SELECT * FROM blog_posts WHERE ${where.join(' AND ')} ORDER BY COALESCE(published_at, created_at) DESC LIMIT ${lim}`, vals);
    const items = r.rows.map(shape);
    res.json({ items, total: items.length });
  } catch (err) { next(err); }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const r = await query("SELECT * FROM blog_posts WHERE slug = ? AND status = 'published' LIMIT 1", [req.params.slug]);
    if (!r.rows[0]) return res.status(404).json({ error: 'Blog post not found' });
    // increment views (fire-and-forget)
    query('UPDATE blog_posts SET views = views + 1 WHERE id = ?', [r.rows[0].id]).catch(() => {});
    res.json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

export default router;
