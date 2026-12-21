import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/users', requireAuth, requireAdmin, async (_req, res, next) => { try { const r = await query(`SELECT id,name,email,role,status,created_at FROM users ORDER BY created_at DESC`); res.json({ items: r.rows }); } catch (err) { next(err); } });
router.patch('/users/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try { const curR = await query('SELECT id,name,email,role,status,created_at FROM users WHERE id=?',[req.params.id]); if(!curR.rows[0]) return res.status(404).json({error:'User not found'});
    const cur=curR.rows[0]; const b=req.body||{}; await query('UPDATE users SET role=?, status=?, name=? WHERE id=?',[b.role??cur.role,b.status??cur.status,b.name??cur.name,req.params.id]);
    const r = await query('SELECT id,name,email,role,status,created_at FROM users WHERE id=?',[req.params.id]); res.json({ item: r.rows[0] });
  } catch (err) { next(err); }
});
router.get('/notifications', requireAuth, requireAdmin, async (_req, res, next) => {
  try { const subs = await query(`SELECT id, name, created_at FROM submissions WHERE status='pending' ORDER BY created_at DESC LIMIT 10`);
    const items = subs.rows.map((s) => ({ id: s.id, type: 'submission', unread: true, title: `New resource submission: ${s.name}`, body: 'Awaiting editorial review.', time: s.created_at, action: 'Review', to: '/admin/submissions' }));
    res.json({ items });
  } catch (err) { next(err); }
});
router.get('/audit-log', requireAuth, requireAdmin, async (_req, res, next) => {
  try { const r = await query(`SELECT id, name, status, created_at FROM submissions ORDER BY created_at DESC LIMIT 20`);
    const items = r.rows.map((s) => ({ id: s.id, actor: 'System', action: s.status === 'approved' ? 'Approved' : s.status === 'rejected' ? 'Rejected' : 'Flagged', target: s.name, details: `Submission status: ${s.status}`, time: s.created_at }));
    res.json({ items });
  } catch (err) { next(err); }
});
router.get('/broken-links', requireAuth, requireAdmin, async (_req, res, next) => {
  try { const r = await query(`SELECT id,name,url,domain,status,updated_at FROM resources ORDER BY updated_at DESC LIMIT 50`);
    const items = r.rows.map((x) => ({ name: x.name, url: x.url, code: 'N/A', issue: 'Not checked yet', checked: x.updated_at, action: 'Edit URL' }));
    res.json({ items });
  } catch (err) { next(err); }
});
router.get('/search-insights', requireAuth, requireAdmin, async (_req, res, next) => {
  try { const top = await query(`SELECT query, COUNT(*) AS searches, ROUND(AVG(results_count)) AS avg_results FROM search_events GROUP BY query ORDER BY searches DESC LIMIT 10`);
    const zero = await query(`SELECT query, COUNT(*) AS searches FROM search_events WHERE results_count=0 GROUP BY query ORDER BY searches DESC LIMIT 10`);
    res.json({ top: top.rows, zero: zero.rows });
  } catch (err) { next(err); }
});
router.get('/counts', requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const [resources, submissions, aiSkills] = await Promise.all([
      query("SELECT COUNT(*) AS c FROM resources"),
      query("SELECT COUNT(*) AS c FROM submissions WHERE status='pending'"),
      query("SELECT COUNT(*) AS c FROM ai_skills WHERE status='pending_review'"),
    ]);
    res.json({ counts: { resources: Number(resources.rows[0]?.c||0), submissions: Number(submissions.rows[0]?.c||0), ai_skills: Number(aiSkills.rows[0]?.c||0) } });
  } catch (err) { next(err); }
});
export default router;
