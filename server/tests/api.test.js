import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { app } from '../src/app.js';
import { pool, query } from '../src/db/pool.js';

const hasDb = !!(process.env.MYSQL_URL || process.env.DATABASE_URL || process.env.MYSQL_HOST);

after(async () => {
  try { await pool.end(); } catch {}
});

function makeToken(user) {
  return jwt.sign({ sub: user.id, email: user.email, role: user.role, name: user.name }, process.env.JWT_SECRET || 'test_secret', { expiresIn: '1h' });
}

test('GET /api/health returns service payload', async () => {
  const res = await request(app).get('/api/health');
  assert.ok([200,500].includes(res.status));
  assert.equal(typeof res.body.ok, 'boolean');
});

test('Auth: google login requires credential/access_token', async () => {
  const res = await request(app).post('/api/auth/google').send({});
  assert.equal(res.status, 400);
});
test('Auth: me requires token', async () => {
  const res = await request(app).get('/api/auth/me');
  assert.equal(res.status, 401);
});
test('Auth: logout requires token', async () => {
  const res = await request(app).post('/api/auth/logout');
  assert.equal(res.status, 401);
});

test('Protected admin routes require auth', async () => {
  for (const [method, path] of [['get','/api/admin/users'],['get','/api/admin/notifications'],['get','/api/admin/audit-log'],['get','/api/admin/broken-links'],['get','/api/admin/search-insights'],['get','/api/analytics/summary'],['get','/api/analytics/top-searches'],['get','/api/submissions']]) {
    const res = await request(app)[method](path);
    assert.equal(res.status, 401, `${method.toUpperCase()} ${path}`);
  }
});

test('Protected admin writes require auth', async () => {
  const checks = [
    request(app).post('/api/resources').send({ id: 'x', name: 'X', url: 'https://x.com' }),
    request(app).put('/api/resources/x').send({ name: 'X2' }),
    request(app).delete('/api/resources/x'),
    request(app).post('/api/categories').send({ id:'x',name:'X',slug:'x' }),
    request(app).put('/api/categories/x').send({ name:'X2' }),
    request(app).delete('/api/categories/x'),
    request(app).post('/api/collections').send({ id:'x',title:'X' }),
    request(app).put('/api/collections/x').send({ title:'X2' }),
    request(app).delete('/api/collections/x'),
    request(app).put('/api/settings').send({ site: { siteName: 'WebAtlas' } }),
    request(app).patch('/api/admin/users/1').send({ role: 'admin' }),
  ];
  const results = await Promise.all(checks);
  for (const res of results) assert.equal(res.status, 401);
});

test('Public/content validation', async () => {
  const sub = await request(app).post('/api/submissions').send({ name: 'Only name' });
  assert.equal(sub.status, 400);
  const click = await request(app).post('/api/analytics/click').send({});
  assert.equal(click.status, 400);
  const search = await request(app).post('/api/analytics/search').send({});
  assert.equal(search.status, 400);
});

test('Public read endpoints respond (DB or 500 without DB)', async () => {
  for (const path of ['/api/resources','/api/categories','/api/collections','/api/settings']) {
    const res = await request(app).get(path);
    assert.ok([200,500].includes(res.status), path);
  }
});

test('404 route', async () => {
  const res = await request(app).get('/api/nope');
  assert.equal(res.status, 404);
});

test('DB-backed integration (full API)', async (t) => {
  if (!hasDb) return t.skip('DB env not set');
  // ensure admin user exists
  const email = 'test-admin@webatlas.org';
  await query("INSERT INTO users (name,email,role,status,google_id) VALUES ('Test Admin', ?, 'admin','active','test-google-id') ON DUPLICATE KEY UPDATE role='admin', status='active', name='Test Admin'", [email]);
  const u = await query('SELECT id,name,email,role FROM users WHERE email=?', [email]);
  const admin = u.rows[0];
  const adminToken = makeToken(admin);
  const userToken = makeToken({ id: 999999, name: 'User', email: 'user@test.com', role: 'user' });

  // health
  const health = await request(app).get('/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.body.ok, true);

  // me
  const me = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${adminToken}`);
  assert.equal(me.status, 200);
  assert.equal(me.body.user.email, email);

  // public reads
  for (const path of ['/api/resources','/api/categories','/api/collections','/api/settings']) {
    const res = await request(app).get(path);
    assert.equal(res.status, 200, path);
  }

  // resources CRUD
  const id = `test-res-${Date.now()}`;
  const create = await request(app).post('/api/resources').set('Authorization', `Bearer ${adminToken}`).send({ id, name: 'Test Resource', url: 'https://example.com', category_id:'design', category_label:'Design', tags:['test'], is_new:true, pricing:'Free' });
  assert.equal(create.status, 201);
  const getOne = await request(app).get(`/api/resources/${id}`);
  assert.equal(getOne.status, 200);
  assert.equal(getOne.body.item.name, 'Test Resource');
  const upd = await request(app).put(`/api/resources/${id}`).set('Authorization', `Bearer ${adminToken}`).send({ name: 'Test Resource Updated', featured: true });
  assert.equal(upd.status, 200);
  assert.equal(upd.body.item.name, 'Test Resource Updated');
  const list = await request(app).get('/api/resources?q=Test%20Resource');
  assert.equal(list.status, 200);
  assert.ok(list.body.items.some((x) => x.id === id));
  const del = await request(app).delete(`/api/resources/${id}`).set('Authorization', `Bearer ${adminToken}`);
  assert.equal(del.status, 200);
  const getMissing = await request(app).get(`/api/resources/${id}`);
  assert.equal(getMissing.status, 404);

  // categories CRUD
  const cid = `cat-${Date.now()}`;
  const cCreate = await request(app).post('/api/categories').set('Authorization', `Bearer ${adminToken}`).send({ id: cid, name: 'Test Cat', slug: `test-cat-${Date.now()}`, visible: true });
  assert.equal(cCreate.status, 201);
  const cUpd = await request(app).put(`/api/categories/${cid}`).set('Authorization', `Bearer ${adminToken}`).send({ name: 'Test Cat 2' });
  assert.equal(cUpd.status, 200);
  const cDel = await request(app).delete(`/api/categories/${cid}`).set('Authorization', `Bearer ${adminToken}`);
  assert.equal(cDel.status, 200);

  // collections CRUD
  const colId = `col-${Date.now()}`;
  const colCreate = await request(app).post('/api/collections').set('Authorization', `Bearer ${adminToken}`).send({ id: colId, title: 'Test Collection', description:'d' });
  assert.equal(colCreate.status, 201);
  const colGet = await request(app).get(`/api/collections/${colId}`);
  assert.equal(colGet.status, 200);
  const colUpd = await request(app).put(`/api/collections/${colId}`).set('Authorization', `Bearer ${adminToken}`).send({ title: 'Updated' });
  assert.equal(colUpd.status, 200);
  const colDel = await request(app).delete(`/api/collections/${colId}`).set('Authorization', `Bearer ${adminToken}`);
  assert.equal(colDel.status, 200);

  // submissions
  const sub = await request(app).post('/api/submissions').send({ name: 'Test Tool', url: 'https://example.com', category: 'Design', email: 'a@b.com' });
  assert.equal(sub.status, 201);
  const subList = await request(app).get('/api/submissions').set('Authorization', `Bearer ${adminToken}`);
  assert.equal(subList.status, 200);
  const subUpd = await request(app).put(`/api/submissions/${sub.body.item.id}`).set('Authorization', `Bearer ${adminToken}`).send({ status: 'approved' });
  assert.equal(subUpd.status, 200);
  const subBad = await request(app).put(`/api/submissions/${sub.body.item.id}`).set('Authorization', `Bearer ${adminToken}`).send({ status: 'nope' });
  assert.equal(subBad.status, 400);

  // analytics
  const click = await request(app).post('/api/analytics/click').send({ event_type:'card_click', resource_id:'excalidraw', resource_name:'Excalidraw', source_page:'home' });
  assert.equal(click.status, 201);
  const search = await request(app).post('/api/analytics/search').send({ query:'svg pattern', results_count:0, source_page:'home' });
  assert.equal(search.status, 201);
  const summary = await request(app).get('/api/analytics/summary').set('Authorization', `Bearer ${adminToken}`);
  assert.equal(summary.status, 200);
  const top = await request(app).get('/api/analytics/top-searches').set('Authorization', `Bearer ${adminToken}`);
  assert.equal(top.status, 200);

  // admin endpoints
  for (const path of ['/api/admin/users','/api/admin/notifications','/api/admin/audit-log','/api/admin/broken-links','/api/admin/search-insights']) {
    const res = await request(app).get(path).set('Authorization', `Bearer ${adminToken}`);
    assert.equal(res.status, 200, path);
  }

  // user cannot access admin
  const forbidden = await request(app).get('/api/admin/users').set('Authorization', `Bearer ${userToken}`);
  assert.equal(forbidden.status, 403);

  // settings
  const set = await request(app).put('/api/settings').set('Authorization', `Bearer ${adminToken}`).send({ site: { siteName: 'WebAtlas', supportEmail: 'hello@webatlas.org' } });
  assert.equal(set.status, 200);
  const getSet = await request(app).get('/api/settings');
  assert.equal(getSet.status, 200);
  assert.equal(getSet.body.settings.site.siteName, 'WebAtlas');
});
