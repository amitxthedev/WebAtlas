import { Router } from 'express';
import { query } from '../db/pool.js';

const router = Router();

function badgeFor(count) {
  if (count >= 25) return { name: 'Legend', tone: 'gold' };
  if (count >= 10) return { name: 'Trailblazer', tone: 'green' };
  if (count >= 5) return { name: 'Pathfinder', tone: 'blue' };
  if (count >= 1) return { name: 'Explorer', tone: 'muted' };
  return { name: 'New', tone: 'muted' };
}

function periodWhere(period) {
  if (period === 'weekly') return "AND COALESCE(s.approved_at, s.created_at) >= DATE_SUB(NOW(), INTERVAL 7 DAY)";
  if (period === 'monthly') return "AND COALESCE(s.approved_at, s.created_at) >= DATE_SUB(NOW(), INTERVAL 30 DAY)";
  return '';
}
function prevPeriodWhere(period) {
  if (period === 'weekly') return "AND COALESCE(s.approved_at, s.created_at) >= DATE_SUB(NOW(), INTERVAL 14 DAY) AND COALESCE(s.approved_at, s.created_at) < DATE_SUB(NOW(), INTERVAL 7 DAY)";
  if (period === 'monthly') return "AND COALESCE(s.approved_at, s.created_at) >= DATE_SUB(NOW(), INTERVAL 60 DAY) AND COALESCE(s.approved_at, s.created_at) < DATE_SUB(NOW(), INTERVAL 30 DAY)";
  return '';
}

const IDENTITY = `
  CASE WHEN s.user_id IS NOT NULL THEN CONCAT('user:', s.user_id) ELSE CONCAT('name:', LOWER(TRIM(s.submitted_by))) END
`;
const PUBLIC_FILTER = `
  (s.user_id IS NOT NULL OR (s.submitted_by IS NOT NULL AND TRIM(s.submitted_by) <> '' AND LOWER(TRIM(s.submitted_by)) <> 'anonymous'))
`;

router.get('/stats', async (_req, res, next) => {
  try {
    const totalContributors = await query(`
      SELECT COUNT(*) AS c FROM (
        SELECT ${IDENTITY} AS k
        FROM submissions s
        WHERE s.status='approved' AND ${PUBLIC_FILTER}
        GROUP BY k
      ) t
    `);
    const totalApproved = await query(`SELECT COUNT(*) AS c FROM submissions WHERE status='approved'`);
    const month = await query(`SELECT COUNT(*) AS c FROM submissions WHERE status='approved' AND COALESCE(approved_at, created_at) >= DATE_SUB(NOW(), INTERVAL 30 DAY)`);
    const top = await query(`
      SELECT MAX(COALESCE(u.name, TRIM(s.submitted_by), 'Contributor')) AS name, COUNT(*) AS contributions
      FROM submissions s LEFT JOIN users u ON u.id = s.user_id
      WHERE s.status='approved' AND ${PUBLIC_FILTER}
      GROUP BY ${IDENTITY}
      ORDER BY contributions DESC, name ASC
      LIMIT 1
    `);
    res.json({
      stats: {
        totalContributors: Number(totalContributors.rows[0]?.c || 0),
        totalApprovedContributions: Number(totalApproved.rows[0]?.c || 0),
        contributionsThisMonth: Number(month.rows[0]?.c || 0),
        mostActiveContributor: top.rows[0] ? { name: top.rows[0].name, contributions: Number(top.rows[0].contributions || 0) } : null,
      }
    });
  } catch (err) { next(err); }
});

router.get('/leaderboard', async (req, res, next) => {
  try {
    const period = ['weekly', 'monthly', 'all'].includes(req.query.period) ? req.query.period : 'all';
    const limit = Math.min(Math.max(parseInt(req.query.limit || '50', 10) || 50, 1), 100);
    const offset = Math.max(parseInt(req.query.offset || '0', 10) || 0, 0);
    const where = periodWhere(period);
    const prevWhere = prevPeriodWhere(period);

    const rows = await query(`
      SELECT contributor_key, COALESCE(user_name, submitted_name, 'Contributor') AS name, avatar_url, joined_at,
             COUNT(*) AS contributions, MAX(COALESCE(approved_at, created_at)) AS last_contribution_at
      FROM (
        SELECT s.id, s.submitted_by, s.user_id, s.approved_at, s.created_at,
          ${IDENTITY} AS contributor_key,
          MAX(u.name) AS user_name, MAX(u.avatar_url) AS avatar_url, MAX(u.created_at) AS joined_at, MAX(TRIM(s.submitted_by)) AS submitted_name
        FROM submissions s LEFT JOIN users u ON u.id = s.user_id
        WHERE s.status='approved' ${where} AND ${PUBLIC_FILTER}
        GROUP BY ${IDENTITY}
      ) x
      GROUP BY contributor_key, name, avatar_url, joined_at
      ORDER BY contributions DESC, last_contribution_at DESC, name ASC
      LIMIT ? OFFSET ?
    `, [limit, offset]);

    let prevRankMap = new Map();
    if (period !== 'all') {
      const prevRankRows = await query(`
        SELECT contributor_key, COUNT(*) AS contributions
        FROM (
          SELECT ${IDENTITY} AS contributor_key
          FROM submissions s
          WHERE s.status='approved' ${prevWhere} AND ${PUBLIC_FILTER}
        ) x GROUP BY contributor_key ORDER BY contributions DESC, contributor_key ASC
      `);
      prevRankRows.rows.forEach((r, i) => prevRankMap.set(r.contributor_key, i + 1));
    }

    const items = rows.rows.map((r, idx) => {
      const rank = offset + idx + 1;
      const prevRank = period !== 'all' ? prevRankMap.get(r.contributor_key) : null;
      const movement = (prevRank && prevRank > 0) ? (prevRank - rank) : null;
      return {
        rank,
        key: r.contributor_key,
        name: r.name,
        avatar: r.avatar_url || null,
        contributions: Number(r.contributions || 0),
        badge: badgeFor(Number(r.contributions || 0)),
        movement: period === 'all' ? null : movement,
        joined_at: r.joined_at || null,
        last_contribution_at: r.last_contribution_at || null,
      };
    });

    const total = await query(`
      SELECT COUNT(*) AS c FROM (
        SELECT ${IDENTITY} AS contributor_key
        FROM submissions s
        WHERE s.status='approved' ${where} AND ${PUBLIC_FILTER}
        GROUP BY contributor_key
      ) t
    `);

    res.json({ items, total: Number(total.rows[0]?.c || 0), period, limit, offset });
  } catch (err) { next(err); }
});

router.get('/recent', async (_req, res, next) => {
  try {
    const recentContributors = await query(`
      SELECT contributor_key, COALESCE(user_name, submitted_name, 'Contributor') AS name, avatar_url, MAX(last_contribution_at) AS last_contribution_at, COUNT(*) AS contributions
      FROM (
        SELECT s.id,
          ${IDENTITY} AS contributor_key,
          MAX(u.name) AS user_name, MAX(u.avatar_url) AS avatar_url, MAX(TRIM(s.submitted_by)) AS submitted_name,
          MAX(COALESCE(s.approved_at, s.created_at)) AS last_contribution_at
        FROM submissions s LEFT JOIN users u ON u.id = s.user_id
        WHERE s.status='approved' AND ${PUBLIC_FILTER}
        GROUP BY s.id, ${IDENTITY}
      ) x
      GROUP BY contributor_key, name, avatar_url
      ORDER BY last_contribution_at DESC
      LIMIT 8
    `);
    const latest = await query(`
      SELECT s.id, s.name AS resource_name, s.url, s.domain, s.category, s.created_at, s.approved_at,
             COALESCE(u.name, NULLIF(TRIM(s.submitted_by), ''), 'Anonymous') AS contributor_name,
             u.avatar_url, ${IDENTITY} AS contributor_key
      FROM submissions s LEFT JOIN users u ON u.id = s.user_id
      WHERE s.status='approved' AND ${PUBLIC_FILTER}
      ORDER BY COALESCE(s.approved_at, s.created_at) DESC, s.id DESC
      LIMIT 8
    `);
    res.json({
      recentContributors: recentContributors.rows.map((r) => ({
        key: r.contributor_key, name: r.name, avatar: r.avatar_url || null,
        contributions: Number(r.contributions || 0), last_contribution_at: r.last_contribution_at,
        badge: badgeFor(Number(r.contributions || 0)),
      })),
      latestContributions: latest.rows.map((r) => ({
        id: r.id, name: r.resource_name, url: r.url, domain: r.domain, category: r.category,
        contributor_name: r.contributor_name, contributor_key: r.contributor_key, avatar: r.avatar_url || null,
        approved_at: r.approved_at, created_at: r.created_at,
      })),
    });
  } catch (err) { next(err); }
});

router.get('/:key', async (req, res, next) => {
  try {
    const key = String(req.params.key || '');
    let where = '';
    let params = [];
    if (key.startsWith('user:')) {
      const id = parseInt(key.slice(5), 10);
      if (!id) return res.status(400).json({ error: 'Invalid contributor' });
      where = 's.user_id = ?';
      params = [id];
    } else if (key.startsWith('name:')) {
      const name = key.slice(5).trim().toLowerCase();
      if (!name) return res.status(400).json({ error: 'Invalid contributor' });
      where = 's.user_id IS NULL AND LOWER(TRIM(s.submitted_by)) = ?';
      params = [name];
    } else {
      return res.status(400).json({ error: 'Invalid contributor key' });
    }

    const profile = await query(`
      SELECT COALESCE(MAX(u.name), MAX(TRIM(s.submitted_by)), 'Contributor') AS name,
             MAX(u.avatar_url) AS avatar_url,
             MAX(u.created_at) AS joined_at,
             COUNT(*) AS contributions,
             MAX(COALESCE(s.approved_at, s.created_at)) AS last_contribution_at
      FROM submissions s LEFT JOIN users u ON u.id = s.user_id
      WHERE s.status='approved' AND ${where}
    `, params);
    if (!profile.rows[0] || Number(profile.rows[0].contributions || 0) === 0) return res.status(404).json({ error: 'Contributor not found' });

    const resources = await query(`
      SELECT s.id, s.name, s.url, s.domain, s.category, s.created_at, s.approved_at, s.status
      FROM submissions s
      WHERE s.status='approved' AND ${where}
      ORDER BY COALESCE(s.approved_at, s.created_at) DESC, s.id DESC
      LIMIT 100
    `, params);

    const categories = await query(`
      SELECT COALESCE(NULLIF(TRIM(category), ''), 'Uncategorized') AS category, COUNT(*) AS count
      FROM submissions s
      WHERE s.status='approved' AND ${where}
      GROUP BY COALESCE(NULLIF(TRIM(category), ''), 'Uncategorized')
      ORDER BY count DESC, category ASC
    `, params);

    const rankRows = await query(`
      SELECT contributor_key, COUNT(*) AS contributions
      FROM (
        SELECT ${IDENTITY} AS contributor_key
        FROM submissions s
        WHERE s.status='approved' AND ${PUBLIC_FILTER}
      ) x GROUP BY contributor_key ORDER BY contributions DESC, contributor_key ASC
    `);
    const rank = rankRows.rows.findIndex((r) => r.contributor_key === key) + 1;
    const p = profile.rows[0];

    res.json({
      item: {
        key,
        name: p.name,
        avatar: p.avatar_url || null,
        joined_at: p.joined_at || null,
        contributions: Number(p.contributions || 0),
        rank: rank || null,
        badge: badgeFor(Number(p.contributions || 0)),
        last_contribution_at: p.last_contribution_at || null,
      },
      resources: resources.rows,
      categories: categories.rows.map((c) => ({ category: c.category, count: Number(c.count || 0) })),
    });
  } catch (err) { next(err); }
});

export default router;
