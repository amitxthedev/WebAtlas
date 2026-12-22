import express from "express";
import { pool } from "../db/pool.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();
router.use(requireAdmin);

function asInt(v, d=0){ const n=Number(v); return Number.isFinite(n)?n:d; }

router.get("/summary", async (_req, res) => {
  const [[platforms]] = await pool.query("SELECT COUNT(*) total, SUM(is_free=1) free_count, SUM(verification_status='verified') verified_count FROM marketing_platforms");
  const [[content]] = await pool.query("SELECT COUNT(*) total, SUM(status='draft') drafts, SUM(status='approved') approved FROM marketing_content");
  const [[queue]] = await pool.query("SELECT COUNT(*) total, SUM(status='queued') queued, SUM(status='approved') approved, SUM(status='published') published FROM marketing_queue");
  const [[seo]] = await pool.query("SELECT COUNT(*) total, SUM(status='idea') ideas, SUM(status='planned') planned FROM marketing_seo");
  const [[events]] = await pool.query("SELECT COUNT(*) total, SUM(event_type='visit') visits, SUM(event_type='click') clicks FROM marketing_events");
  const [recentQueue] = await pool.query("SELECT * FROM marketing_queue ORDER BY updated_at DESC LIMIT 8");
  res.json({ ok:true, summary:{ platforms, content, queue, seo, events, recentQueue } });
});

router.get("/platforms", async (req, res) => {
  const { q="", type="", status="" } = req.query;
  const where=[]; const params=[];
  if(q){ where.push("(name LIKE ? OR url LIKE ? OR platform_type LIKE ?)"); params.push(`%${q}%`,`%${q}%`,`%${q}%`); }
  if(type){ where.push("platform_type=?"); params.push(type); }
  if(status){ where.push("verification_status=?"); params.push(status); }
  const sql = `SELECT * FROM marketing_platforms ${where.length?`WHERE ${where.join(" AND ")}`:""} ORDER BY relevance='high' DESC, updated_at DESC, id DESC LIMIT 500`;
  const [items] = await pool.query(sql, params);
  res.json({ ok:true, items });
});

router.post("/platforms", async (req, res) => {
  const p=req.body||{};
  if(!p.name || !p.url || !p.platform_type) return res.status(400).json({error:"name, url, platform_type are required"});
  const [r]=await pool.query(`INSERT INTO marketing_platforms (name,url,platform_type,is_free,submission_requirements,relevance,submission_instructions,allows_promotional_links,verification_status,notes,last_checked_at)
    VALUES (?,?,?,?,?,?,?,?,?,?,?)`, [p.name,p.url,p.platform_type,p.is_free?1:0,p.submission_requirements||null,p.relevance||"medium",p.submission_instructions||null,p.allows_promotional_links?1:0,p.verification_status||"needs_review",p.notes||null,p.last_checked_at||null]);
  const [[item]] = await pool.query("SELECT * FROM marketing_platforms WHERE id=?", [r.insertId]);
  res.status(201).json({ok:true,item});
});

router.put("/platforms/:id", async (req, res) => {
  const id=asInt(req.params.id); const p=req.body||{};
  await pool.query(`UPDATE marketing_platforms SET name=?,url=?,platform_type=?,is_free=?,submission_requirements=?,relevance=?,submission_instructions=?,allows_promotional_links=?,verification_status=?,notes=?,last_checked_at=? WHERE id=?`,
    [p.name,p.url,p.platform_type,p.is_free?1:0,p.submission_requirements||null,p.relevance||"medium",p.submission_instructions||null,p.allows_promotional_links?1:0,p.verification_status||"needs_review",p.notes||null,p.last_checked_at||null,id]);
  const [[item]] = await pool.query("SELECT * FROM marketing_platforms WHERE id=?", [id]);
  res.json({ok:true,item});
});

router.delete("/platforms/:id", async (req,res)=>{ await pool.query("DELETE FROM marketing_platforms WHERE id=?", [asInt(req.params.id)]); res.json({ok:true}); });

router.get("/content", async (req,res)=>{
  const {status="", channel="", q=""}=req.query; const where=[]; const params=[];
  if(status){where.push("status=?"); params.push(status);} if(channel){where.push("channel=?"); params.push(channel);} if(q){where.push("(title LIKE ? OR body LIKE ? OR platform_name LIKE ?)"); params.push(`%${q}%`,`%${q}%`,`%${q}%`);} 
  const [items]=await pool.query(`SELECT * FROM marketing_content ${where.length?`WHERE ${where.join(" AND ")}`:""} ORDER BY updated_at DESC LIMIT 500`, params);
  res.json({ok:true,items});
});

router.post("/content", async (req,res)=>{
  const p=req.body||{}; if(!p.channel || !p.body) return res.status(400).json({error:"channel and body are required"});
  const [r]=await pool.query(`INSERT INTO marketing_content (platform_id,platform_name,channel,title,body,target_audience,status,notes) VALUES (?,?,?,?,?,?,?,?)`,
    [p.platform_id||null,p.platform_name||null,p.channel,p.title||null,p.body,p.target_audience||null,p.status||"draft",p.notes||null]);
  const [[item]]=await pool.query("SELECT * FROM marketing_content WHERE id=?", [r.insertId]); res.status(201).json({ok:true,item});
});

router.put("/content/:id", async (req,res)=>{
  const id=asInt(req.params.id); const p=req.body||{};
  await pool.query(`UPDATE marketing_content SET platform_id=?,platform_name=?,channel=?,title=?,body=?,target_audience=?,status=?,notes=? WHERE id=?`,
    [p.platform_id||null,p.platform_name||null,p.channel,p.title||null,p.body,p.target_audience||null,p.status||"draft",p.notes||null,id]);
  const [[item]]=await pool.query("SELECT * FROM marketing_content WHERE id=?", [id]); res.json({ok:true,item});
});

router.delete("/content/:id", async (req,res)=>{ await pool.query("DELETE FROM marketing_content WHERE id=?", [asInt(req.params.id)]); res.json({ok:true}); });

router.post("/content/generate", async (req,res)=>{
  const { channel="linkedin", platform_name="General", topic="WebAtlas free web resources directory", audience="developers, designers, and students" } = req.body||{};
  const templates = {
    linkedin: {
      title: `WebAtlas value post (${platform_name})`,
      body: `I’ve been building WebAtlas (https://webatlas.top) — a curated directory of useful websites, free tools, and communities.\n\nInstead of endless lists, the goal is simple: help people find resources that are actually worth keeping.\n\nWhat you can find on WebAtlas:\n- Free tools for developers, designers, and students\n- Curated collections by use case\n- Useful communities and learning resources\n- New resources added regularly\n\nIf you build or discover useful websites, I’d love suggestions for what to add next.\n\nTopic: ${topic}\nAudience: ${audience}`
    },
    reddit: {
      title: `Discussion draft (${platform_name})`,
      body: `Title idea: What are your go-to free ${topic} resources?\n\nPost draft:\nI’m collecting genuinely useful free resources for ${audience} and trying to organize them by real use cases (not just long dumps).\n\nSo far I’ve found a few great ones, but I’d rather learn from the community: what sites/tools do you keep coming back to, and why?\n\nIf helpful, I’m also organizing mine here: https://webatlas.top (happy to remove the link if not allowed by this community).`
    },
    quora: {
      title: `Quora answer draft`,
      body: `A good way to find useful free web resources is to look for curated directories that explain why a tool is useful, not just list names.\n\nFor ${audience}, I’d start by checking:\n1. The category you need (design, development, learning, AI, etc.)\n2. Whether the tool is actually free/freemium\n3. Real use cases (what problem it solves)\n\nI’ve been organizing resources this way on WebAtlas (https://webatlas.top), especially for ${topic}. It’s useful when you want a quick shortlist instead of searching randomly.`
    },
    seo_article: {
      title: `SEO article outline: ${topic}`,
      body: `# ${topic}\n\n## Search intent\nPeople want a practical list of useful resources with clear "best for" guidance.\n\n## Outline\n1. What ${topic} are and who they help\n2. How to choose the right one (free plan, limits, quality)\n3. Top categories/use cases\n4. Recommended resources (with short notes)\n5. FAQ\n\n## Internal links\n- /lists\n- /categories\n- /collections\n- /blog\n\n## CTA\nExplore the full curated directory on https://webatlas.top.`
    },
    community_intro: {
      title: `Community intro (${platform_name})`,
      body: `Hi everyone — I’m building WebAtlas, a curated directory of useful websites and free tools for ${audience}.\n\nI’m here to learn what resources people actually use and share helpful finds when relevant. If self-promo isn’t allowed, I’ll keep it to value-only posts.`
    }
  };
  const t = templates[channel] || { title: `Draft (${channel})`, body: `Create a helpful, non-spam draft about ${topic} for ${audience}. Mention https://webatlas.top only when relevant.` };
  const [r]=await pool.query(`INSERT INTO marketing_content (platform_name,channel,title,body,target_audience,status,notes) VALUES (?,?,?,?,?,?,?,?)`,
    [platform_name, channel, t.title, t.body, audience, 'draft', 'Generated from template']);
  const [[item]]=await pool.query("SELECT * FROM marketing_content WHERE id=?", [r.insertId]);
  res.status(201).json({ok:true,item});
});

router.get("/queue", async (_req,res)=>{ const [items]=await pool.query("SELECT q.*, c.title as content_title, c.channel, c.body as content_body FROM marketing_queue q LEFT JOIN marketing_content c ON c.id=q.content_id ORDER BY q.updated_at DESC LIMIT 500"); res.json({ok:true,items}); });
router.post("/queue", async (req,res)=>{
  const p=req.body||{};
  const [r]=await pool.query(`INSERT INTO marketing_queue (content_id,platform_id,platform_name,campaign_name,status,scheduled_for,published_url,result_notes,created_by) VALUES (?,?,?,?,?,?,?,?,?)`,
    [p.content_id||null,p.platform_id||null,p.platform_name||null,p.campaign_name||null,p.status||'queued',p.scheduled_for||null,p.published_url||null,p.result_notes||null,req.admin?.email||null]);
  const [[item]]=await pool.query("SELECT * FROM marketing_queue WHERE id=?", [r.insertId]); res.status(201).json({ok:true,item});
});
router.put("/queue/:id", async (req,res)=>{
  const id=asInt(req.params.id); const p=req.body||{};
  await pool.query(`UPDATE marketing_queue SET content_id=?,platform_id=?,platform_name=?,campaign_name=?,status=?,scheduled_for=?,published_at=?,published_url=?,result_notes=? WHERE id=?`,
    [p.content_id||null,p.platform_id||null,p.platform_name||null,p.campaign_name||null,p.status||'queued',p.scheduled_for||null,p.published_at||null,p.published_url||null,p.result_notes||null,id]);
  const [[item]]=await pool.query("SELECT * FROM marketing_queue WHERE id=?", [id]); res.json({ok:true,item});
});
router.delete("/queue/:id", async (req,res)=>{ await pool.query("DELETE FROM marketing_queue WHERE id=?", [asInt(req.params.id)]); res.json({ok:true}); });

router.get("/seo", async (_req,res)=>{ const [items]=await pool.query("SELECT * FROM marketing_seo ORDER BY opportunity_score DESC, updated_at DESC LIMIT 500"); res.json({ok:true,items}); });
router.post("/seo", async (req,res)=>{ const p=req.body||{}; if(!p.keyword) return res.status(400).json({error:"keyword required"});
  const [r]=await pool.query(`INSERT INTO marketing_seo (keyword,intent,difficulty,opportunity_score,target_page,recommended_action,status,notes) VALUES (?,?,?,?,?,?,?,?)`,
    [p.keyword,p.intent||null,p.difficulty||'low',asInt(p.opportunity_score,0),p.target_page||null,p.recommended_action||null,p.status||'idea',p.notes||null]);
  const [[item]]=await pool.query("SELECT * FROM marketing_seo WHERE id=?", [r.insertId]); res.status(201).json({ok:true,item}); });
router.put("/seo/:id", async (req,res)=>{ const id=asInt(req.params.id); const p=req.body||{}; await pool.query(`UPDATE marketing_seo SET keyword=?,intent=?,difficulty=?,opportunity_score=?,target_page=?,recommended_action=?,status=?,notes=? WHERE id=?`,
  [p.keyword,p.intent||null,p.difficulty||'low',asInt(p.opportunity_score,0),p.target_page||null,p.recommended_action||null,p.status||'idea',p.notes||null,id]); const [[item]]=await pool.query("SELECT * FROM marketing_seo WHERE id=?", [id]); res.json({ok:true,item}); });
router.delete("/seo/:id", async (req,res)=>{ await pool.query("DELETE FROM marketing_seo WHERE id=?", [asInt(req.params.id)]); res.json({ok:true}); });

router.get("/analytics", async (_req,res)=>{
  const [bySource]=await pool.query("SELECT source, COUNT(*) as count FROM marketing_events WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY source ORDER BY count DESC LIMIT 20");
  const [byLanding]=await pool.query("SELECT landing_page, COUNT(*) as count FROM marketing_events WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY landing_page ORDER BY count DESC LIMIT 20");
  const [byDay]=await pool.query("SELECT DATE(created_at) day, COUNT(*) as count FROM marketing_events WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY DATE(created_at) ORDER BY day ASC");
  res.json({ok:true, bySource, byLanding, byDay});
});
router.post("/events", async (req,res)=>{
  const p=req.body||{}; if(!p.event_type) return res.status(400).json({error:"event_type required"});
  await pool.query(`INSERT INTO marketing_events (event_type,source,medium,campaign,landing_page,referrer,meta) VALUES (?,?,?,?,?,?,?)`,
    [p.event_type,p.source||null,p.medium||null,p.campaign||null,p.landing_page||null,p.referrer||null, JSON.stringify(p.meta||{})]);
  res.status(201).json({ok:true});
});

export default router;
