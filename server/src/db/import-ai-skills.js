import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

function domainOf(url='') {
  try { return new URL(url).hostname.replace(/^www\./,''); } catch { return 'github.com'; }
}

async function run() {
  await initDb();
  const category = { id:'ai-agent-skills', name:'AI Agent Skills', slug:'ai-agent-skills', icon:'sparkles', visible:1, sort_order:21 };
  await query(`INSERT INTO categories (id,name,slug,icon,visible,sort_order) VALUES (?,?,?,?,?,?)
    ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug), icon=VALUES(icon), visible=VALUES(visible), sort_order=VALUES(sort_order)`,
    [category.id, category.name, category.slug, category.icon, category.visible, category.sort_order]);

  const catalogPath = path.resolve(__dirname, '../../../research/ai-agent-skills-catalog.json');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const items = Array.isArray(catalog.items) ? catalog.items : [];
  let inserted = 0, updated = 0;

  for (const it of items) {
    const slug = String(it.slug || it.skill_name || '').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    if (!slug || !it.skill_name) continue;
    const id = `skill-${slug}`.slice(0, 150);
    const url = it.skill_url || it.official_repo_url;
    const domain = domainOf(url);
    const tags = Array.from(new Set([...(it.tags||[]), ...(it.supported_technologies||[]), 'ai-skill', 'agent-skill'].filter(Boolean))).slice(0, 20);
    const long = [
      it.short_description || '',
      '',
      `Author / org: ${it.author_org || 'Unknown'}`,
      `License: ${it.license || 'Unknown'}`,
      `Primary category: ${it.primary_category || 'AI Agent Skills'}`,
      it.supported_technologies?.length ? `Technologies: ${it.supported_technologies.join(', ')}` : '',
      it.supported_agents?.length ? `Supported agents: ${it.supported_agents.join(', ')}` : '',
      `Source: ${it.official_repo_url || ''}`,
      `Skill path: ${it.skill_path || ''}`,
      it.skill_md_url ? `SKILL.md: ${it.skill_md_url}` : '',
      '',
      'Source checked from official/public vendor repository listing. Review SKILL.md, license, and security notes before using in production workflows.'
    ].filter(Boolean).join('\n');

    const exists = await query('SELECT id FROM resources WHERE id = ? LIMIT 1', [id]);
    const params = [id, it.skill_name, domain, url, category.id, category.name, 'AI Skill', 'Free', 'Open source / see license', it.short_description || null, long, null, null, JSON.stringify(tags), 0, 0, 'published', null];
    if (exists.rows.length) {
      await query(`UPDATE resources SET name=?, domain=?, url=?, category_id=?, category_label=?, type=?, pricing=?, pricing_detail=?, description=?, long_description=?, tags=?, status=?, updated_at=NOW() WHERE id=?`,
        [it.skill_name, domain, url, category.id, category.name, 'AI Skill', 'Free', 'Open source / see license', it.short_description || null, long, JSON.stringify(tags), 'published', id]);
      updated++;
    } else {
      await query(`INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, params);
      inserted++;
    }
  }

  console.log(JSON.stringify({ ok:true, inserted, updated, total: items.length }));
  await pool.end();
}

run().catch((e)=>{ console.error(e); process.exit(1); });
