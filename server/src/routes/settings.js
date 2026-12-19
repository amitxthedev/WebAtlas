import { Router } from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
router.get('/', async (_req, res, next) => { try { const r = await query(`SELECT \`key\`, value_json FROM settings`); const obj = {}; for (const row of r.rows) { try { obj[row.key] = JSON.parse(row.value_json); } catch { obj[row.key] = row.value_json; } } res.json({ settings: obj }); } catch (err) { next(err); } });
router.put('/', requireAuth, requireAdmin, async (req, res, next) => {
  try { const entries = Object.entries(req.body || {});
    for (const [key, value] of entries) { await query(`INSERT INTO settings (\`key\`, value_json, updated_at) VALUES (?,?,NOW()) ON DUPLICATE KEY UPDATE value_json=VALUES(value_json), updated_at=NOW()`, [key, JSON.stringify(value)]); }
    res.json({ ok: true });
  } catch (err) { next(err); }
});
export default router;
