import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const r = await query('SELECT * FROM geo_mentions ORDER BY checked_at DESC, id DESC LIMIT 500');
    res.json({ items: r.rows || [] });
  } catch (err) { next(err); }
});

router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const b = req.body || {};
    if (!b.search_query || !b.ai_platform || !b.checked_at) return res.status(400).json({ error: 'search_query, ai_platform, checked_at required' });
    await query(
      `INSERT INTO geo_mentions (search_query, ai_platform, webatlas_mentioned, citation_url, cited_competitor, landing_page, notes, checked_at)
       VALUES (?,?,?,?,?,?,?,?)`,
      [String(b.search_query).slice(0,500), String(b.ai_platform).slice(0,100), b.webatlas_mentioned ? 1 : 0, b.citation_url || null, b.cited_competitor || null, b.landing_page || null, b.notes || null, b.checked_at]
    );
    const r = await query('SELECT * FROM geo_mentions ORDER BY id DESC LIMIT 1');
    res.status(201).json({ item: (r.rows || [])[0] });
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    await query('DELETE FROM geo_mentions WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) { next(err); }
});

export default router;
