import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/', async (_req, res, next) => {
  try {
    const r = await query(`
      SELECT c.*, COUNT(cr.resource_id) AS count
      FROM collections c
      LEFT JOIN collection_resources cr ON cr.collection_id = c.id
      GROUP BY c.id
      ORDER BY c.featured DESC, c.created_at DESC, c.title ASC
    `);
    res.json({ items: r.rows.map((x) => ({ ...x, featured: !!x.featured, count: Number(x.count || 0) })) });
  } catch (err) { next(err); }
});
router.get('/:id', async (req, res, next) => {
  try {
    const r = await query('SELECT * FROM collections WHERE id = ?', [req.params.id]);
    if (!r.rows[0]) return res.status(404).json({ error: 'Collection not found' });
    const items = await query(`SELECT r.* FROM collection_resources cr JOIN resources r ON r.id = cr.resource_id WHERE cr.collection_id = ? ORDER BY cr.sort_order ASC`, [req.params.id]);
    res.json({ item: { ...r.rows[0], featured: !!r.rows[0].featured, count: items.rows.length, resources: items.rows } });
  } catch (err) { next(err); }
});
router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { id, title, description, image, featured, status } = req.body || {};
    if (!id || !title) return res.status(400).json({ error: 'id and title required' });
    const ex = await query('SELECT id FROM collections WHERE id=?',[id]); if(ex.rows.length) return res.status(409).json({error:'Collection already exists'});
    await query('INSERT INTO collections (id,title,description,image,featured,status) VALUES (?,?,?,?,?,?)',[id,title,description||null,image||null,featured?1:0,status||'published']);
    const r = await query('SELECT * FROM collections WHERE id=?',[id]); res.status(201).json({ item: r.rows[0] });
  } catch (err) { next(err); }
});
router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try { const curR = await query('SELECT * FROM collections WHERE id=?',[req.params.id]); if(!curR.rows[0]) return res.status(404).json({error:'Collection not found'}); const cur=curR.rows[0]; const b=req.body||{};
    await query('UPDATE collections SET title=?, description=?, image=?, featured=?, status=? WHERE id=?',[b.title??cur.title,b.description??cur.description,b.image??cur.image,(b.featured??!!cur.featured)?1:0,b.status??cur.status,req.params.id]);
    const r = await query('SELECT * FROM collections WHERE id=?',[req.params.id]); res.json({ item: r.rows[0] });
  } catch (err) { next(err); }
});
router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => { try { const r = await query('DELETE FROM collections WHERE id=?',[req.params.id]); if(!r.rowCount) return res.status(404).json({error:'Collection not found'}); res.json({ok:true}); } catch (err) { next(err); } });
export default router;
