import { pool } from '../db/pool.js';

const seoIdeas = [
  {keyword:'best free developer tools', intent:'commercial', difficulty:'medium', opportunity_score:78, target_page:'/categories/free-developer-tools', recommended_action:'Optimize category intro and publish a supporting blog post with internal links.'},
  {keyword:'free ai tools for students', intent:'commercial', difficulty:'medium', opportunity_score:82, target_page:'/categories/free-ai-tools', recommended_action:'Publish a practical list post and link to AI tools category + collection.'},
  {keyword:'best websites for designers', intent:'informational', difficulty:'medium', opportunity_score:74, target_page:'/categories/free-design-tools', recommended_action:'Create a use-case roundup with real examples from WebAtlas.'},
  {keyword:'free browser tools online', intent:'commercial', difficulty:'low', opportunity_score:85, target_page:'/categories/free-browser-tools', recommended_action:'Add FAQ/content around common browser tasks and link to category.'},
  {keyword:'best free learning resources for developers', intent:'informational', difficulty:'low', opportunity_score:88, target_page:'/categories/free-learning-resources', recommended_action:'Publish guide and link to learning resources category/collections.'}
];

const contentIdeas = [
  {channel:'linkedin', platform_name:'LinkedIn', title:'Build in public: WebAtlas update', body:'Building WebAtlas (https://webatlas.top) — a curated directory of useful websites and free tools.\n\nThis week’s focus: making discovery easier by category and collection.\n\nIf you know a genuinely useful free tool/site people should bookmark, comment it.', target_audience:'developers and designers', status:'draft'},
  {channel:'seo_article', platform_name:'Blog', title:'Article idea: Best free browser tools', body:'# Best Free Browser Tools\n\nWrite a practical guide with use cases, limits, and links to /categories/free-browser-tools and relevant collections.', target_audience:'general web users', status:'draft'}
];

async function main(){
  for(const s of seoIdeas){
    await pool.query(`INSERT INTO marketing_seo (keyword,intent,difficulty,opportunity_score,target_page,recommended_action,status,notes)
      SELECT ?,?,?,?,?,?,?,'auto-job' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM marketing_seo WHERE keyword=?)`,
      [s.keyword,s.intent,s.difficulty,s.opportunity_score,s.target_page,s.recommended_action,'idea',s.keyword]);
  }
  for(const c of contentIdeas){
    await pool.query(`INSERT INTO marketing_content (platform_name,channel,title,body,target_audience,status,notes)
      SELECT ?,?,?,?,?,?, 'auto-job' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM marketing_content WHERE title=? AND channel=?)`,
      [c.platform_name,c.channel,c.title,c.body,c.target_audience,c.status,c.title,c.channel]);
  }
  console.log('Marketing jobs: seeded SEO/content ideas (no posting).');
  process.exit(0);
}
main().catch(e=>{ console.error(e); process.exit(1); });
