import { Router } from 'express';
import { OAuth2Client } from 'google-auth-library';
import { query } from '../db/pool.js';
import { requireAuth, signToken } from '../middleware/auth.js';

const router = Router();
const client = new OAuth2Client();

function adminEmails() {
  return (process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

function shapeUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    avatar: row.avatar_url || null,
    avatar_url: row.avatar_url || null,
    role: row.role,
    status: row.status,
    created_at: row.created_at,
    last_login_at: row.last_login_at,
  };
}

async function verifyGooglePayload({ credential, access_token }) {
  if (credential) {
    const ticket = await client.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID });
    const p = ticket.getPayload();
    return { googleId: p.sub, email: (p.email || '').toLowerCase(), name: p.name || p.email || 'User', avatar: p.picture || null, emailVerified: !!p.email_verified };
  }
  if (access_token) {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${access_token}` } });
    if (!res.ok) throw new Error('Invalid Google access token');
    const p = await res.json();
    return { googleId: p.sub, email: (p.email || '').toLowerCase(), name: p.name || p.email || 'User', avatar: p.picture || null, emailVerified: !!p.email_verified };
  }
  throw new Error('Google credential or access_token required');
}

router.post('/google', async (req, res, next) => {
  try {
    const { credential, access_token } = req.body || {};
    if (!credential && !access_token) return res.status(400).json({ error: 'Google credential or access_token required' });

    const profile = await verifyGooglePayload({ credential, access_token });
    if (!profile.email || !profile.googleId) return res.status(400).json({ error: 'Google account email not available' });
    if (profile.emailVerified === false) return res.status(403).json({ error: 'Google email is not verified' });

    const role = adminEmails().includes(profile.email) ? 'admin' : 'user';
    const existing = await query('SELECT * FROM users WHERE google_id = ? OR email = ? LIMIT 1', [profile.googleId, profile.email]);

    let user;
    if (existing.rows[0]) {
      const cur = existing.rows[0];
      if (cur.status !== 'active') return res.status(403).json({ error: 'Account disabled' });
      await query('UPDATE users SET google_id=?, name=?, email=?, avatar_url=?, role=?, last_login_at=NOW() WHERE id=?', [profile.googleId, profile.name, profile.email, profile.avatar, role, cur.id]);
      const r = await query('SELECT id,name,email,avatar_url,role,status,created_at,last_login_at FROM users WHERE id=?', [cur.id]);
      user = r.rows[0];
    } else {
      const ins = await query('INSERT INTO users (google_id,name,email,avatar_url,role,status,last_login_at) VALUES (?,?,?,?,?,\'active\',NOW())', [profile.googleId, profile.name, profile.email, profile.avatar, role]);
      const r = await query('SELECT id,name,email,avatar_url,role,status,created_at,last_login_at FROM users WHERE id=?', [ins.insertId]);
      user = r.rows[0];
    }

    res.json({ token: signToken(user), user: shapeUser(user) });
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes('token')) return res.status(401).json({ error: 'Invalid Google token' });
    next(err);
  }
});

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const r = await query('SELECT id,name,email,avatar_url,role,status,created_at,last_login_at FROM users WHERE id = ?', [req.user.sub]);
    if (!r.rows[0]) return res.status(404).json({ error: 'User not found' });
    res.json({ user: shapeUser(r.rows[0]) });
  } catch (err) { next(err); }
});

router.post('/logout', requireAuth, async (_req, res) => {
  // JWT is stateless; client removes token. Endpoint exists for API completeness.
  res.json({ ok: true });
});

export default router;
