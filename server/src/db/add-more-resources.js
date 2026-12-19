import { pool } from './pool.js';

const now = () => new Date().toISOString().slice(0, 19).replace('T', ' ');

const resources = [
  {
    id:'res-ai-tools-claude',
    name:'Claude', domain:'claude.ai', url:'https://claude.ai',
    category_id:'ai-tools', category_label:'AI Tools', type:'Website', pricing:'Freemium',
    description:'AI assistant by Anthropic for writing, coding, analysis, and research.',
    long_description:'Claude is an AI assistant built by Anthropic that helps with writing, coding, analysis, and deep research. WebAtlas included it because it is reliable for long-form thinking and practical day-to-day work. A strong pick for AI tools users who want clear, useful answers.',
    tags:['ai','assistant','writing','coding'], is_new:1, featured:1, status:'published'
  },
  {
    id:'res-ai-tools-v0',
    name:'v0', domain:'v0.dev', url:'https://v0.dev',
    category_id:'ai-tools', category_label:'AI Tools', type:'Website', pricing:'Freemium',
    description:'Generate UI from prompts and iterate on React/Tailwind interfaces fast.',
    long_description:'v0 by Vercel turns prompts into UI code and helps teams iterate on interfaces quickly. It is useful for prototyping landing pages, dashboards, and product UI with React and Tailwind patterns. Included for builders who want speed without losing control of code.',
    tags:['ai','ui','react','tailwind'], is_new:1, featured:0, status:'published'
  },
  {
    id:'res-developer-tools-vercel',
    name:'Vercel', domain:'vercel.com', url:'https://vercel.com',
    category_id:'developer-tools', category_label:'Developer Tools', type:'Website', pricing:'Freemium',
    description:'Frontend cloud for deploying web apps with previews and global performance.',
    long_description:'Vercel is a deployment platform for modern web apps with fast previews, CI integration, and global delivery. It fits naturally into frontend workflows and makes shipping projects simple. A practical developer tool for teams and indie builders.',
    tags:['hosting','deploy','frontend','nextjs'], is_new:0, featured:1, status:'published'
  },
  {
    id:'res-developer-tools-supabase',
    name:'Supabase', domain:'supabase.com', url:'https://supabase.com',
    category_id:'developer-tools', category_label:'Developer Tools', type:'Website', pricing:'Freemium',
    description:'Open-source backend platform with Postgres, auth, storage, and APIs.',
    long_description:'Supabase gives developers a Postgres database, authentication, storage, and APIs in one platform. It is a strong backend choice for prototypes and production apps when you want speed with real SQL. Included for its clear developer experience.',
    tags:['backend','database','auth','postgres'], is_new:0, featured:1, status:'published'
  },
  {
    id:'res-design-ui-coolors',
    name:'Coolors', domain:'coolors.co', url:'https://coolors.co',
    category_id:'design-ui', category_label:'Design & UI', type:'Website', pricing:'Freemium',
    description:'Fast color palette generator for UI, branding, and visual exploration.',
    long_description:'Coolors helps designers and developers generate and refine color palettes quickly. It is useful when you need a clean starting point for UI, branding, or illustration work. Included because it is simple, fast, and genuinely handy.',
    tags:['colors','palette','design','ui'], is_new:0, featured:0, status:'published'
  },
  {
    id:'res-design-ui-lucide',
    name:'Lucide', domain:'lucide.dev', url:'https://lucide.dev',
    category_id:'design-ui', category_label:'Design & UI', type:'Website', pricing:'Free',
    description:'Beautiful open-source icon set with consistent outlines for interfaces.',
    long_description:'Lucide is an open-source icon library with clean, consistent SVG icons for product interfaces. It is easy to use in React projects and keeps UI visuals sharp without clutter. A solid design resource for modern apps.',
    tags:['icons','svg','ui','open-source'], is_new:0, featured:1, status:'published'
  },
  {
    id:'res-learning-resources-freecodecamp',
    name:'freeCodeCamp', domain:'freecodecamp.org', url:'https://www.freecodecamp.org',
    category_id:'learning-resources', category_label:'Learning Resources', type:'Website', pricing:'Free',
    description:'Learn coding with free hands-on courses, projects, and certifications.',
    long_description:'freeCodeCamp offers free, practical coding lessons and projects covering web development, JavaScript, Python, and more. It is one of the most accessible ways to learn by doing. Included as a high-value learning resource.',
    tags:['learning','coding','free','courses'], is_new:0, featured:1, status:'published'
  },
  {
    id:'res-productivity-notion',
    name:'Notion', domain:'notion.so', url:'https://www.notion.so',
    category_id:'productivity', category_label:'Productivity', type:'Website', pricing:'Freemium',
    description:'Workspace for notes, docs, tasks, and team knowledge in one place.',
    long_description:'Notion combines notes, docs, databases, and project tracking in a flexible workspace. It works well for personal planning and team knowledge bases. Included because it solves real organization problems with a calm interface.',
    tags:['notes','docs','tasks','workspace'], is_new:0, featured:1, status:'published'
  },
  {
    id:'res-productivity-raycast',
    name:'Raycast', domain:'raycast.com', url:'https://www.raycast.com',
    category_id:'productivity', category_label:'Productivity', type:'Website', pricing:'Freemium',
    description:'Fast launcher and productivity toolkit for getting work done on Mac.',
    long_description:'Raycast is a fast launcher that helps you open apps, run commands, manage snippets, and automate workflows. It saves time by keeping common actions close at hand. A strong productivity pick for power users.',
    tags:['launcher','mac','workflow','automation'], is_new:0, featured:0, status:'published'
  },
  {
    id:'res-marketing-growth-mailchimp',
    name:'Mailchimp', domain:'mailchimp.com', url:'https://mailchimp.com',
    category_id:'marketing-growth', category_label:'Marketing & Growth', type:'Website', pricing:'Freemium',
    description:'Email marketing and audience tools for campaigns, automations, and growth.',
    long_description:'Mailchimp helps businesses run email campaigns, manage audiences, and set up basic marketing automations. It is widely used for newsletters and early growth workflows. Included as a practical marketing tool.',
    tags:['email','marketing','newsletter','automation'], is_new:0, featured:0, status:'published'
  },
  {
    id:'res-no-code-tools-webflow',
    name:'Webflow', domain:'webflow.com', url:'https://webflow.com',
    category_id:'no-code-tools', category_label:'No-Code Tools', type:'Website', pricing:'Freemium',
    description:'Visual website builder for designing, CMS, and launching production sites.',
    long_description:'Webflow lets teams design and publish responsive websites visually while keeping clean control over layout and CMS. It is useful for marketing sites and content-driven pages without heavy custom coding. A strong no-code pick.',
    tags:['no-code','website','cms','design'], is_new:0, featured:1, status:'published'
  },
  {
    id:'res-content-creation-canva',
    name:'Canva', domain:'canva.com', url:'https://www.canva.com',
    category_id:'content-creation', category_label:'Content Creation', type:'Website', pricing:'Freemium',
    description:'Create social posts, presentations, and visuals quickly with templates.',
    long_description:'Canva makes it easy to create social graphics, presentations, and simple marketing visuals using templates. It is useful for fast content production when you need good-looking output without complex design tools. Included for everyday content creation.',
    tags:['design','templates','social','content'], is_new:0, featured:0, status:'published'
  }
];

function domainFromUrl(url){ try { return new URL(url).hostname.replace(/^www\./,''); } catch { return ''; } }

async function main(){
  const conn = await pool.getConnection();
  try {
    let added = 0;
    for (const r of resources) {
      const domain = r.domain || domainFromUrl(r.url);
      const tags = JSON.stringify(r.tags || []);
      const [exists] = await conn.query('SELECT id FROM resources WHERE id = ? OR url = ? LIMIT 1', [r.id, r.url]);
      if (exists.length) continue;
      await conn.query(
        `INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label,published_at,problems,notes,created_at,updated_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [r.id,r.name,domain,r.url,r.category_id,r.category_label,r.type,r.pricing,r.pricing_detail || null,r.description,r.long_description || r.description,null,null,tags,r.is_new?1:0,r.featured?1:0,r.status,'2026-12-20', '2026-12-20 00:00:00', JSON.stringify([]), JSON.stringify([]), now(), now()]
      );
      added++;
      console.log('Added:', r.name);
    }
    console.log(`Done. Added ${added} new resources.`);
  } finally {
    conn.release();
    await pool.end();
  }
}

main().catch((e)=>{ console.error(e); process.exit(1); });
