import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/summary', requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const [resources, submissions, clicks, searches] = await Promise.all([
      query("SELECT COUNT(*) AS count FROM resources"),
      query("SELECT COUNT(*) AS count FROM submissions WHERE status='pending'"),
      query("SELECT COUNT(*) AS count FROM click_events"),
      query("SELECT COUNT(*) AS count FROM search_events"),
    ]);
    res.json({ totalResources: Number(resources.rows[0].count), pendingSubmissions: Number(submissions.rows[0].count), totalClicks: Number(clicks.rows[0].count), totalSearches: Number(searches.rows[0].count) });
  } catch (err) { next(err); }
});
router.post('/click', async (req, res, next) => {
  try { const { resource_id, resource_name, event_type, source_page, meta } = req.body || {}; if (!event_type) return res.status(400).json({ error: 'event_type required' });
    const r = await query(`INSERT INTO click_events (resource_id,resource_name,event_type,source_page,meta) VALUES (?,?,?,?,?)`, [resource_id||null,resource_name||null,event_type,source_page||null,JSON.stringify(meta||{})]);
    res.status(201).json({ item: { id: r.insertId } });
  } catch (err) { next(err); }
});
router.post('/search', async (req, res, next) => {
  try { const { query: q, results_count, source_page } = req.body || {}; if (!q) return res.status(400).json({ error: 'query required' });
    const r = await query(`INSERT INTO search_events (query,results_count,source_page) VALUES (?,?,?)`, [q, Number(results_count||0), source_page||null]);
    res.status(201).json({ item: { id: r.insertId } });
  } catch (err) { next(err); }
});
router.post('/marketing-event', async (req, res, next) => {
  try {
    const { event_type, source, medium, campaign, landing_page, referrer, meta } = req.body || {};
    if (!event_type) return res.status(400).json({ error: 'event_type required' });
    const r = await query(`INSERT INTO marketing_events (event_type,source,medium,campaign,landing_page,referrer,meta) VALUES (?,?,?,?,?,?,?)`,
      [event_type, source || null, medium || null, campaign || null, landing_page || null, referrer || null, JSON.stringify(meta || {})]);
    res.status(201).json({ item: { id: r.insertId } });
  } catch (err) { next(err); }
});
router.get('/top-searches', requireAuth, requireAdmin, async (_req, res, next) => {
  try { const r = await query(`SELECT query, COUNT(*) AS count, ROUND(AVG(results_count)) AS avg_results FROM search_events GROUP BY query ORDER BY count DESC LIMIT 20`); res.json({ items: r.rows }); } catch (err) { next(err); }
});
export default router;
