import { pathToFileURL } from 'url';
﻿import dotenv from 'dotenv';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();

const categories = [
  { id: 'design', name: 'Design', slug: 'design', icon: 'pen-tool', visible: 1, sort_order: 1 },
  { id: 'productivity', name: 'Productivity', slug: 'productivity', icon: 'zap', visible: 1, sort_order: 2 },
  { id: 'developer', name: 'Developer', slug: 'developer', icon: 'terminal', visible: 1, sort_order: 3 },
  { id: 'communities', name: 'Communities', slug: 'communities', icon: 'users', visible: 1, sort_order: 4 },
  { id: 'learning', name: 'Learning', slug: 'learning', icon: 'book-open', visible: 1, sort_order: 5 },
  { id: 'ambient-audio', name: 'Ambient & Audio', slug: 'ambient-audio', icon: 'headphones', visible: 1, sort_order: 6 },
];

const resources = [
  { id:'excalidraw', name:'Excalidraw', domain:'excalidraw.com', url:'https://excalidraw.com', category_id:'design', category_label:'Design', type:'Tool', pricing:'Free', pricing_detail:'Free & open source', description:'A fast, browser-based whiteboard for sketching architecture diagrams, wireframes, and quick ideas with a hand-drawn feel. No account needed, and live rooms stay end-to-end encrypted.', long_description:'A fast, browser-based whiteboard for sketching architecture diagrams, wireframes, and quick ideas with a hand-drawn feel. No account needed, and live rooms stay end-to-end encrypted.', logo:'/images/sites/excalidraw.png', preview:'/images/sites/excalidraw.png', tags:['whiteboard','diagrams','open source'], is_new:0, featured:1, status:'published', date_label:'Dec 18' },
  { id:'fontshare', name:'Fontshare', domain:'fontshare.com', url:'https://www.fontshare.com', category_id:'design', category_label:'Design', type:'Website', pricing:'Free', pricing_detail:'Free for personal & commercial use', description:'Free, quality-checked variable fonts for personal and commercial web projects—no account or paywall.', long_description:'A curated library of professional-grade fonts from the Indian Type Foundry, free for personal and commercial projects.', logo:'/images/sites/fontshare.png', preview:'/images/sites/fontshare.png', tags:['fonts','typography','free'], is_new:1, featured:1, status:'published', date_label:'Dec 18' },
  { id:'tldraw', name:'tldraw', domain:'tldraw.com', url:'https://www.tldraw.com', category_id:'design', category_label:'Design', type:'Tool', pricing:'Free', pricing_detail:'Free with open SDK', description:'Fast infinite canvas and collaborative diagramming SDK with crisp vector ink.', long_description:'A beautiful infinite canvas for sketching and diagramming.', logo:'/images/sites/tldraw.png', preview:'/images/sites/tldraw.png', tags:['canvas','diagrams','sdk'], is_new:1, featured:1, status:'published', date_label:'Dec 18' },
  { id:'raycast', name:'Raycast', domain:'raycast.com', url:'https://www.raycast.com', category_id:'productivity', category_label:'Productivity', type:'Tool', pricing:'Freemium', pricing_detail:'Free with Pro plan', description:'A fast launcher for Mac that replaces Spotlight with commands, extensions, and workflows.', long_description:'Raycast is a fast launcher for Mac.', logo:'/images/sites/raycast.png', preview:'/images/sites/raycast.png', tags:['launcher','mac','productivity'], is_new:0, featured:0, status:'published', date_label:'Dec 12' },
  { id:'linear', name:'Linear', domain:'linear.app', url:'https://linear.app', category_id:'productivity', category_label:'Productivity', type:'Tool', pricing:'Freemium', pricing_detail:'Free for small teams', description:'Issue tracking built for fast product teams.', long_description:'Linear is a modern issue tracker.', logo:'/images/sites/linear.png', preview:'/images/sites/linear.png', tags:['issues','product','teams'], is_new:0, featured:0, status:'published', date_label:'Dec 12' },
  { id:'are-na', name:'Are.na', domain:'are.na', url:'https://www.are.na', category_id:'communities', category_label:'Communities', type:'Community', pricing:'Freemium', pricing_detail:'Free with Premium', description:'Collaborative visual research, typography archives, and slow cultural curation.', long_description:'Are.na is a platform for connecting ideas and building knowledge.', logo:'/images/sites/are-na.png', preview:'/images/sites/are-na.png', tags:['curation','community','research'], is_new:0, featured:0, status:'published', date_label:'Dec 10' },
  { id:'roadmap-sh', name:'roadmap.sh', domain:'roadmap.sh', url:'https://roadmap.sh', category_id:'learning', category_label:'Learning', type:'Website', pricing:'Free', pricing_detail:'Free & community-driven', description:'Community-made roadmaps and guides that clarify what to learn next in tech.', long_description:'roadmap.sh provides visual roadmaps for developers.', logo:'/images/sites/roadmap-sh.png', preview:'/images/sites/roadmap-sh.png', tags:['learning','developers','roadmaps'], is_new:1, featured:0, status:'published', date_label:'Dec 20' },
  { id:'radio-garden', name:'Radio Garden', domain:'radio.garden', url:'https://radio.garden', category_id:'ambient-audio', category_label:'Ambient & Audio', type:'Website', pricing:'Free', pricing_detail:'Free to use', description:'Explore live radio by rotating the globe.', long_description:'Radio Garden lets you listen to thousands of live radio stations worldwide.', logo:'/images/sites/radio-garden.png', preview:'/images/sites/radio-garden.png', tags:['radio','audio','world'], is_new:0, featured:0, status:'published', date_label:'Dec 08' }
];

async function seed() {
  await initDb();

  for (const c of categories) {
    await query(`INSERT INTO categories (id,name,slug,icon,visible,sort_order) VALUES (?,?,?,?,?,?)
      ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug), icon=VALUES(icon), visible=VALUES(visible), sort_order=VALUES(sort_order)`,
      [c.id,c.name,c.slug,c.icon,c.visible,c.sort_order]);
  }

  for (const r of resources) {
    await query(`INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      ON DUPLICATE KEY UPDATE name=VALUES(name), domain=VALUES(domain), url=VALUES(url), category_id=VALUES(category_id), category_label=VALUES(category_label), type=VALUES(type), pricing=VALUES(pricing), pricing_detail=VALUES(pricing_detail), description=VALUES(description), long_description=VALUES(long_description), logo=VALUES(logo), preview=VALUES(preview), tags=VALUES(tags), is_new=VALUES(is_new), featured=VALUES(featured), status=VALUES(status), date_label=VALUES(date_label)`,
      [r.id,r.name,r.domain,r.url,r.category_id,r.category_label,r.type,r.pricing,r.pricing_detail,r.description,r.long_description,r.logo,r.preview,JSON.stringify(r.tags),r.is_new,r.featured,r.status,r.date_label]);
  }

  // Optional: pre-create admin placeholder (role assigned on Google login by ADMIN_EMAILS too)
  const adminEmail = (process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || 'admin@webatlas.org').split(',')[0].trim().toLowerCase();
  if (adminEmail) {
    const existing = await query('SELECT id FROM users WHERE email=?', [adminEmail]);
    if (!existing.rows.length) {
      await query("INSERT INTO users (name,email,role,status) VALUES (?,?, 'admin','active')", ['Admin', adminEmail]);
    }
  }

  await query(`INSERT INTO settings (\`key\`, value_json) VALUES ('site', ?) ON DUPLICATE KEY UPDATE value_json=VALUES(value_json)`,
    [JSON.stringify({ siteName:'WebAtlas', supportEmail:'hello@webatlas.org', clickTracking:true, searchTracking:true, weeklyReport:true })]);

  console.log('MySQL seed complete');
}

seed().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
