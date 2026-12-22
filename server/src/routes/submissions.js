import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin, getOptionalUser } from '../middleware/auth.js';

const router = Router();
router.get('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.query;
    const r = status ? await query('SELECT * FROM submissions WHERE status=? ORDER BY created_at DESC', [status]) : await query('SELECT * FROM submissions ORDER BY created_at DESC');
    res.json({ items: r.rows, total: r.rows.length });
  } catch (err) { next(err); }
});
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { name, url, domain, category, submitted_by, email, note } = req.body || {};
    if (!name || !url) return res.status(400).json({ error: 'name and url required' });
    const r = await query(`INSERT INTO submissions (name,url,domain,category,submitted_by,email,note,user_id) VALUES (?,?,?,?,?,?,?,?)`, [name, url, domain || null, category || null, submitted_by || req.user?.name || null, email || req.user?.email || null, note || null, req.user?.id || null]);
    const row = await query('SELECT * FROM submissions WHERE id=?',[r.insertId]);
    res.status(201).json({ item: row.rows[0] });
  } catch (err) { next(err); }
});
router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try { const { status } = req.body || {}; if (!['pending','approved','rejected'].includes(status)) return res.status(400).json({ error: 'valid status required' });
    const r = await query('UPDATE submissions SET status=? WHERE id=?', [status, req.params.id]); if(!r.rowCount) return res.status(404).json({error:'Submission not found'});
    const row = await query('SELECT * FROM submissions WHERE id=?',[req.params.id]); res.json({ item: row.rows[0] });
  } catch (err) { next(err); }
});
export default router;
