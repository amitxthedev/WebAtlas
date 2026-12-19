import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/', async (_req, res, next) => { try { const r = await query('SELECT * FROM categories ORDER BY sort_order ASC, name ASC'); res.json({ items: r.rows }); } catch (err) { next(err); } });
router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { id, name, slug, icon, visible, sort_order } = req.body || {};
    if (!id || !name || !slug) return res.status(400).json({ error: 'id, name, slug required' });
    const ex = await query('SELECT id FROM categories WHERE id = ? OR slug = ?', [id, slug]);
    if (ex.rows.length) return res.status(409).json({ error: 'Category already exists' });
    await query('INSERT INTO categories (id,name,slug,icon,visible,sort_order) VALUES (?,?,?,?,?,?)', [id,name,slug,icon||null,visible===false?0:1,Number(sort_order||0)]);
    const r = await query('SELECT * FROM categories WHERE id = ?', [id]); res.status(201).json({ item: r.rows[0] });
  } catch (err) { next(err); }
});
router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const curR = await query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    if (!curR.rows[0]) return res.status(404).json({ error: 'Category not found' });
    const cur = curR.rows[0]; const b = req.body || {};
    await query('UPDATE categories SET name=?, slug=?, icon=?, visible=?, sort_order=? WHERE id=?', [b.name??cur.name,b.slug??cur.slug,b.icon??cur.icon,(b.visible??!!cur.visible)?1:0,Number(b.sort_order??cur.sort_order), req.params.id]);
    const r = await query('SELECT * FROM categories WHERE id = ?', [req.params.id]); res.json({ item: r.rows[0] });
  } catch (err) { next(err); }
});
router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => { try { const r = await query('DELETE FROM categories WHERE id = ?', [req.params.id]); if (!r.rowCount) return res.status(404).json({ error: 'Category not found' }); res.json({ ok: true }); } catch (err) { next(err); } });
export default router;
