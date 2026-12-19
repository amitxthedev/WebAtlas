import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

function parseTags(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') { try { const p = JSON.parse(v); return Array.isArray(p) ? p : []; } catch { return []; } }
  return [];
}

function parseJsonArray(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') { try { const p = JSON.parse(v); return Array.isArray(p) ? p : []; } catch { return []; } }
  return [];
}

async function validCategoryId(value) {
  if (!value) return null;
  const r = await query('SELECT id FROM categories WHERE id = ? LIMIT 1', [value]);
  return r.rows.length ? value : null;
}

function shape(item) {
  return {
    ...item,
    tags: parseTags(item.tags),
    problems: parseJsonArray(item.problems),
    notes: parseJsonArray(item.notes),
    is_new: !!item.is_new,
    featured: !!item.featured,
  };
}

router.get('/', async (req, res, next) => {
  try {
    const { q, category, pricing, status, type, featured, sort } = req.query;
    const where = [];
    const vals = [];
    if (q) { const like = `%${String(q).toLowerCase()}%`; where.push('(LOWER(name) LIKE ? OR LOWER(domain) LIKE ? OR LOWER(description) LIKE ? OR LOWER(COALESCE(category_label,\'\')) LIKE ?)'); vals.push(like, like, like, like); }
    if (category) { where.push('category_id = ?'); vals.push(category); }
    if (pricing) { where.push('pricing = ?'); vals.push(pricing); }
    if (status) { where.push('status = ?'); vals.push(status); }
    if (type) { where.push('type = ?'); vals.push(type); }
    if (featured === 'true') { where.push('featured = 1'); }
    const order = sort === 'name' ? 'name ASC' : 'created_at DESC';
    const sql = `SELECT * FROM resources ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${order}`;
    const r = await query(sql, vals);
    const items = r.rows.map(shape);
    res.json({ items, total: items.length });
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const r = await query('SELECT * FROM resources WHERE id = ?', [req.params.id]);
    if (!r.rows[0]) return res.status(404).json({ error: 'Resource not found' });
    res.json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const b = req.body || {};
    if (!b.id || !b.name || !b.url) return res.status(400).json({ error: 'id, name, url required' });
    const exists = await query('SELECT id FROM resources WHERE id = ?', [b.id]);
    if (exists.rows.length) return res.status(409).json({ error: 'Resource id already exists' });
    const categoryId = await validCategoryId(b.category_id);
    await query(
      `INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label,published_at,problems,notes)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [b.id,b.name,b.domain||null,b.url,categoryId,b.category_label||null,b.type||'Website',b.pricing||'Free',b.pricing_detail||null,b.description||null,b.long_description||null,b.logo||null,b.preview||null,JSON.stringify(b.tags||[]),b.is_new?1:0,b.featured?1:0,b.status||'published',b.date_label||null,b.published_at||null,JSON.stringify(b.problems||[]),JSON.stringify(b.notes||[])]
    );
    const r = await query('SELECT * FROM resources WHERE id = ?', [b.id]);
    res.status(201).json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const b = req.body || {};
    const existing = await query('SELECT * FROM resources WHERE id = ?', [req.params.id]);
    if (!existing.rows[0]) return res.status(404).json({ error: 'Resource not found' });
    const cur = existing.rows[0];
    const categoryId = b.category_id === undefined ? cur.category_id : await validCategoryId(b.category_id);
    await query(
      `UPDATE resources SET name=?, domain=?, url=?, category_id=?, category_label=?, type=?, pricing=?, pricing_detail=?, description=?, long_description=?, logo=?, preview=?, tags=?, is_new=?, featured=?, status=?, date_label=?, published_at=?, problems=?, notes=?, updated_at=NOW() WHERE id=?`,
      [b.name ?? cur.name, b.domain ?? cur.domain, b.url ?? cur.url, categoryId, b.category_label ?? cur.category_label, b.type ?? cur.type, b.pricing ?? cur.pricing, b.pricing_detail ?? cur.pricing_detail, b.description ?? cur.description, b.long_description ?? cur.long_description, b.logo ?? cur.logo, b.preview ?? cur.preview, JSON.stringify(b.tags ?? parseTags(cur.tags)), (b.is_new ?? !!cur.is_new) ? 1 : 0, (b.featured ?? !!cur.featured) ? 1 : 0, b.status ?? cur.status, b.date_label ?? cur.date_label, b.published_at ?? cur.published_at, JSON.stringify(b.problems ?? parseJsonArray(cur.problems)), JSON.stringify(b.notes ?? parseJsonArray(cur.notes)), req.params.id]
    );
    const r = await query('SELECT * FROM resources WHERE id = ?', [req.params.id]);
    res.json({ item: shape(r.rows[0]) });
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const r = await query('DELETE FROM resources WHERE id = ?', [req.params.id]);
    if (!r.rowCount) return res.status(404).json({ error: 'Resource not found' });
    res.json({ ok: true, id: req.params.id });
  } catch (err) { next(err); }
});

export default router;
