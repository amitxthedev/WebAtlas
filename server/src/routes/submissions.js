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
    const { name, url, domain, category, submitted_by, email, note, pricing } = req.body || {};
    if (!name || !url) return res.status(400).json({ error: 'name and url required' });
    const cleanUrl = String(url).trim();
    let host = null;
    try { host = new URL(cleanUrl).hostname.replace(/^www\./, ''); } catch {}
    const catId = category || null;
    const catRow = catId ? await query('SELECT id, name FROM categories WHERE id=? OR slug=? LIMIT 1', [catId, catId]) : { rows: [] };
    const categoryId = catRow.rows[0]?.id || null;
    const categoryLabel = catRow.rows[0]?.name || category || null;
    const resourceId = `sub-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    const now = new Date();

    const r = await query(`INSERT INTO submissions (name,url,domain,category,submitted_by,email,note,user_id,status,approved_at) VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [name, cleanUrl, domain || host, category || null, submitted_by || req.user?.name || null, email || req.user?.email || null, note || null, req.user?.id || null, 'approved', now]);

    await query(`INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label,published_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [resourceId, name.trim(), domain || host, cleanUrl, categoryId, categoryLabel, 'Website', pricing || 'Free', null, (note || '').trim().slice(0, 300) || null, (note || '').trim() || null, host ? `https://www.google.com/s2/favicons?domain=${host}&sz=128` : null, host ? `https://image.thum.io/get/width/1200/crop/800/noanimate/${cleanUrl}` : null, JSON.stringify([]), 1, 0, 'published', now.toISOString().slice(0,10), now]);

    const row = await query('SELECT * FROM submissions WHERE id=?',[r.insertId]);
    res.status(201).json({ item: row.rows[0], resource: { id: resourceId } });
  } catch (err) { next(err); }
});
router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try { const { status } = req.body || {}; if (!['pending','approved','rejected'].includes(status)) return res.status(400).json({ error: 'valid status required' });
    const r = await query('UPDATE submissions SET status=? WHERE id=?', [status, req.params.id]); if(!r.rowCount) return res.status(404).json({error:'Submission not found'});
    const row = await query('SELECT * FROM submissions WHERE id=?',[req.params.id]); res.json({ item: row.rows[0] });
  } catch (err) { next(err); }
});
export default router;
