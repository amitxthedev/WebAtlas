import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

function parseJson(v, fallback=[]) { if (Array.isArray(v)) return v; if (typeof v==='string'){ try{ const p=JSON.parse(v); return p ?? fallback; }catch{return fallback;} } return v ?? fallback; }
function shape(r){ return { ...r, supported_agents: parseJson(r.supported_agents,[]), supported_technologies: parseJson(r.supported_technologies,[]), secondary_categories: parseJson(r.secondary_categories,[]), tags: parseJson(r.tags,[]), is_featured: !!r.is_featured }; }

router.get('/', async (req,res,next)=>{
  try {
    const { q, category, status, source_type, featured, sort } = req.query;
    const where=[]; const vals=[];
    if (status) { where.push('status = ?'); vals.push(status); }
    else { where.push("status = 'published'"); }
    if (q) { const like = `%${String(q).toLowerCase()}%`; where.push('(LOWER(skill_name) LIKE ? OR LOWER(short_description) LIKE ? OR LOWER(primary_category) LIKE ? OR LOWER(author_org) LIKE ? OR LOWER(tags) LIKE ?)'); vals.push(like,like,like,like,like); }
    if (category) { where.push('(primary_category = ? OR secondary_categories LIKE ?)'); vals.push(category, `%${category}%`); }
    if (source_type) { where.push('source_type = ?'); vals.push(source_type); }
    if (featured === 'true') where.push('is_featured = 1');
    const order = sort === 'name' ? 'skill_name ASC' : sort === 'stars' ? 'github_stars DESC, skill_name ASC' : 'updated_at DESC, created_at DESC';
    const r = await query(`SELECT * FROM ai_skills ${where.length ? 'WHERE '+where.join(' AND ') : ''} ORDER BY ${order}`, vals);
    const items = r.rows.map(shape);
    res.json({ items, total: items.length });
  } catch(err){ next(err); }
});

router.get('/categories', async (_req,res,next)=>{
  try {
    const r = await query(`SELECT primary_category as category, COUNT(*) as count FROM ai_skills WHERE status='published' GROUP BY primary_category ORDER BY category ASC`);
    res.json({ items: r.rows.map(x=>({category:x.category, count:Number(x.count||0)})) });
  } catch(err){ next(err); }
});

router.get('/admin/all', requireAuth, requireAdmin, async (req,res,next)=>{
  try {
    const { status } = req.query;
    const where=[]; const vals=[];
    if (status) { where.push('status = ?'); vals.push(status); }
    const r = await query(`SELECT * FROM ai_skills ${where.length ? 'WHERE '+where.join(' AND ') : ''} ORDER BY updated_at DESC, created_at DESC`, vals);
    res.json({ items: r.rows.map(shape), total: r.rows.length });
  } catch(err){ next(err); }
});

router.get('/:slug', async (req,res,next)=>{
  try {
    const r = await query('SELECT * FROM ai_skills WHERE slug = ? LIMIT 1', [req.params.slug]);
    if(!r.rows[0]) return res.status(404).json({ error: 'Skill not found' });
    const item = shape(r.rows[0]);
    if (item.status !== 'published') return res.status(404).json({ error: 'Skill not found' });
    const rel = await query('SELECT slug, skill_name, short_description, primary_category, author_org, source_type FROM ai_skills WHERE status='published' AND primary_category = ? AND slug <> ? ORDER BY is_featured DESC, skill_name ASC LIMIT 6', [item.primary_category, item.slug]);
    res.json({ item, related: rel.rows });
  } catch(err){ next(err); }
});

router.post('/import-catalog', requireAuth, requireAdmin, async (req,res,next)=>{
  try {
    const catalogPath = path.resolve(__dirname, '../../../research/ai-agent-skills-catalog.json');
    const raw = fs.readFileSync(catalogPath,'utf8');
    const catalog = JSON.parse(raw);
    const items = Array.isArray(catalog.items) ? catalog.items : [];
    let inserted=0, skipped=0;
    for (const it of items){
      const slug = String(it.slug || it.skill_name || '').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      if(!slug || !it.skill_name) { skipped++; continue; }
      const exists = await query('SELECT id FROM ai_skills WHERE slug = ? LIMIT 1', [slug]);
      if (exists.rows.length) { skipped++; continue; }
      await query(`INSERT INTO ai_skills (slug,skill_name,short_description,long_description,official_repo_url,skill_path,skill_url,skill_md_url,author_org,license_name,supported_agents,supported_technologies,primary_category,secondary_categories,tags,install_instructions,usage_examples,last_repo_update_at,github_stars,source_type,verification_status,security_notes,research_date,last_verified_at,status,is_featured)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, [
        slug, it.skill_name, it.short_description||null, it.long_description||null, it.official_repo_url||null, it.skill_path||null, it.skill_url||null, it.skill_md_url||null, it.author_org||null, it.license||it.license_name||null,
        JSON.stringify(it.supported_agents||[]), JSON.stringify(it.supported_technologies||[]), it.primary_category||null, JSON.stringify(it.secondary_categories||[]), JSON.stringify(it.tags||[]),
        it.install_instructions||null, it.usage_examples||null, it.last_repo_update_at||null, it.github_stars||null, it.source_type||'official', it.verification_status||'source_checked', it.security_notes||null, it.research_date||null, null, 'pending_review', 0
      ]);
      const row = await query('SELECT id FROM ai_skills WHERE slug = ? LIMIT 1', [slug]);
      if(row.rows[0]){
        await query('INSERT INTO ai_skill_sources (skill_id, source_url, source_repo, source_kind, discovered_at, notes) VALUES (?,?,?,?,?,?)', [row.rows[0].id, it.skill_url||it.official_repo_url||null, it.official_repo_url||null, 'repo', it.research_date||null, 'Imported from local research catalog']);
      }
      inserted++;
    }
    res.json({ ok:true, inserted, skipped, total: items.length });
  } catch(err){ next(err); }
});

router.put('/:id', requireAuth, requireAdmin, async (req,res,next)=>{
  try {
    const b=req.body||{};
    const existing = await query('SELECT * FROM ai_skills WHERE id = ?', [req.params.id]);
    if(!existing.rows[0]) return res.status(404).json({ error:'Skill not found' });
    const cur = existing.rows[0];
    await query(`UPDATE ai_skills SET skill_name=?, short_description=?, long_description=?, official_repo_url=?, skill_url=?, skill_md_url=?, author_org=?, license_name=?, supported_agents=?, supported_technologies=?, primary_category=?, secondary_categories=?, tags=?, install_instructions=?, usage_examples=?, source_type=?, verification_status=?, security_notes=?, status=?, is_featured=?, last_verified_at=?, updated_at=NOW() WHERE id=?`, [
      b.skill_name ?? cur.skill_name,
      b.short_description ?? cur.short_description,
      b.long_description ?? cur.long_description,
      b.official_repo_url ?? cur.official_repo_url,
      b.skill_url ?? cur.skill_url,
      b.skill_md_url ?? cur.skill_md_url,
      b.author_org ?? cur.author_org,
      b.license_name ?? cur.license_name,
      JSON.stringify(b.supported_agents ?? parseJson(cur.supported_agents,[])),
      JSON.stringify(b.supported_technologies ?? parseJson(cur.supported_technologies,[])),
      b.primary_category ?? cur.primary_category,
      JSON.stringify(b.secondary_categories ?? parseJson(cur.secondary_categories,[])),
      JSON.stringify(b.tags ?? parseJson(cur.tags,[])),
      b.install_instructions ?? cur.install_instructions,
      b.usage_examples ?? cur.usage_examples,
      b.source_type ?? cur.source_type,
      b.verification_status ?? cur.verification_status,
      b.security_notes ?? cur.security_notes,
      b.status ?? cur.status,
      (b.is_featured ?? !!cur.is_featured) ? 1 : 0,
      b.last_verified_at ?? cur.last_verified_at,
      req.params.id
    ]);
    const r = await query('SELECT * FROM ai_skills WHERE id = ?', [req.params.id]);
    res.json({ item: shape(r.rows[0]) });
  } catch(err){ next(err); }
});

router.delete('/:id', requireAuth, requireAdmin, async (req,res,next)=>{
  try { await query('DELETE FROM ai_skills WHERE id = ?', [req.params.id]); res.json({ ok:true }); }
  catch(err){ next(err); }
});

export default router;
