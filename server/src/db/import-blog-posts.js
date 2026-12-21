import dotenv from 'dotenv';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();

const MARKER = '[[WEBATLAS_BLOCKS]]';
const B = (blocks) => MARKER + JSON.stringify(blocks);

const posts = [
  {
    slug: 'best-free-photoshop-alternatives',
    title: 'Best Free Photoshop Alternatives for Everyday Editing',
    excerpt: 'You don’t always need Photoshop for image edits. These free tools cover common tasks like quick retouching, social graphics, and design work.',
    category: 'Design',
    tags: ['design', 'photo editing', 'free tools', 'alternatives'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 1,
    read_time: '6 min read',
    seo_title: 'Best Free Photoshop Alternatives (2026)',
    seo_description: 'Looking for free Photoshop alternatives? Compare Photopea, GIMP, Krita, and Inkscape for photo editing, drawing, and design work.',
    published_at: '2026-12-21 10:00:00',
    content: B([
      { type: 'paragraph', text: 'Photoshop is powerful, but not everyone needs a paid editor for everyday work. If you’re resizing images, cleaning up photos, making social posts, or designing simple graphics, there are free tools that can do the job well.' },
      { type: 'paragraph', text: 'On WebAtlas, we keep a collection of [free Photoshop alternatives](https://webatlas.top/collections/collection-free-photoshop-alternatives). Here’s how to pick the right one.' },
      { type: 'heading', text: 'Photopea: the closest browser option' },
      { type: 'paragraph', text: 'Photopea runs in the browser and feels familiar if you’ve used Photoshop before. It’s useful when you need to open PSD files, make quick edits, or export assets without installing software.' },
      { type: 'heading', text: 'GIMP: strong for detailed image editing' },
      { type: 'paragraph', text: 'GIMP is a desktop editor with a lot of depth. It takes a little time to learn, but it’s a solid choice for retouching, compositing, and more advanced image work.' },
      { type: 'heading', text: 'Krita: better for drawing and painting' },
      { type: 'paragraph', text: 'Krita is built for artists. If your work is closer to illustration, concept art, or digital painting than photo manipulation, Krita usually feels more natural than a photo editor.' },
      { type: 'heading', text: 'Inkscape: for vector graphics' },
      { type: 'paragraph', text: 'If you need logos, icons, or scalable illustrations, use a vector tool. Inkscape is a good free option for SVG work and print-friendly graphics.' },
      { type: 'callout', text: 'Quick rule: use Photopea for fast browser edits, GIMP for photo work, Krita for drawing, and Inkscape for vector design.' },
      { type: 'paragraph', text: 'The best tool depends on the job. Start with the one that matches your file type and workflow, then keep the rest as backups.' },
    ]),
  },
  {
    slug: 'best-free-ai-chatbots',
    title: 'Best Free AI Chatbots to Try for Writing, Coding, and Research',
    excerpt: 'There are plenty of AI chat tools now. This guide looks at popular free options and where each one is useful.',
    category: 'AI',
    tags: ['ai', 'chatbots', 'productivity', 'free tools'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 0,
    read_time: '7 min read',
    seo_title: 'Best Free AI Chatbots (2026 Guide)',
    seo_description: 'Compare free AI chatbots like ChatGPT, Claude, Gemini, Perplexity, Copilot, and Jan. Find the right one for writing, coding, and research.',
    published_at: '2026-12-20 10:00:00',
    content: B([
      { type: 'paragraph', text: 'AI chatbots are useful for quick drafts, code help, brainstorming, and research. But they don’t all feel the same. Some are better at writing, some are better at search, and some are easier to run privately.' },
      { type: 'paragraph', text: 'We grouped popular options in our [Best Free AI Chatbots](https://webatlas.top/collections/collection-free-ai-chatbots) collection. Here’s a practical way to choose.' },
      { type: 'heading', text: 'For everyday questions and drafts' },
      { type: 'paragraph', text: 'ChatGPT, Claude, and Gemini are good starting points for general tasks. Try the same prompt in two tools when the answer matters — you’ll quickly notice differences in tone, detail, and accuracy.' },
      { type: 'heading', text: 'For research with sources' },
      { type: 'paragraph', text: 'Perplexity is useful when you want answers with links to sources. It’s a good option for exploring a topic before you go deeper.' },
      { type: 'heading', text: 'For desktop and Microsoft workflows' },
      { type: 'paragraph', text: 'Microsoft Copilot can be convenient if you already work inside Microsoft products and want AI help close to your daily workflow.' },
      { type: 'heading', text: 'For local/private experiments' },
      { type: 'paragraph', text: 'Jan is interesting if you want to run models locally. It’s more hands-on, but it gives you more control over where your data goes.' },
      { type: 'callout', text: 'Don’t trust any chatbot blindly. For important facts, check the original source before you publish or make a decision.' },
      { type: 'paragraph', text: 'The best free AI chatbot is usually the one that fits your task and your workflow, not the one with the loudest hype.' },
    ]),
  },
  {
    slug: 'free-website-hosting-platforms-for-side-projects',
    title: 'Free Website Hosting Platforms for Side Projects',
    excerpt: 'Launching a side project? These hosting platforms offer free tiers that are good enough for prototypes, portfolios, and small apps.',
    category: 'Developer',
    tags: ['hosting', 'deployment', 'developer tools', 'free tools'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 0,
    read_time: '6 min read',
    seo_title: 'Free Website Hosting Platforms for Side Projects (2026)',
    seo_description: 'Find free website hosting platforms for side projects, including Vercel, Netlify, Cloudflare Pages, Render, and Railway.',
    published_at: '2026-12-19 10:00:00',
    content: B([
      { type: 'paragraph', text: 'A side project doesn’t need expensive infrastructure on day one. Many hosting platforms have free tiers that are perfect for portfolios, demos, documentation sites, and small apps.' },
      { type: 'paragraph', text: 'See the full list in our [Free Website Hosting Platforms](https://webatlas.top/collections/collection-free-website-hosting) collection.' },
      { type: 'heading', text: 'For frontend sites' },
      { type: 'paragraph', text: 'Vercel, Netlify, and Cloudflare Pages are popular choices for static sites and modern frontend frameworks. They make deploys simple and usually connect well with GitHub.' },
      { type: 'heading', text: 'For apps and backends' },
      { type: 'paragraph', text: 'Render and Railway are useful when you need more than static hosting. They can run web services, background jobs, and small backend apps.' },
      { type: 'heading', text: 'What to check before you choose' },
      { type: 'paragraph', text: 'Free tiers change. Before you commit, check limits for bandwidth, build minutes, sleep/idle behavior, custom domains, and database support.' },
      { type: 'callout', text: 'If your project is mostly static, start with a static hosting platform. It’s usually faster, cheaper, and easier to maintain.' },
      { type: 'paragraph', text: 'The right hosting choice is the one that gets your project online without adding extra work.' },
    ]),
  },
  {
    slug: 'free-pdf-tools-that-save-time',
    title: 'Free PDF Tools That Actually Save Time',
    excerpt: 'Merging, compressing, and converting PDFs shouldn’t be complicated. These free tools handle the common jobs quickly.',
    category: 'Productivity',
    tags: ['pdf', 'productivity', 'utilities', 'free tools'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 0,
    read_time: '5 min read',
    seo_title: 'Free PDF Tools That Actually Save Time',
    seo_description: 'A practical guide to free PDF tools like PDF24, iLovePDF, Smallpdf, and TinyWow for merging, compressing, and converting files.',
    published_at: '2026-12-18 10:00:00',
    content: B([
      { type: 'paragraph', text: 'PDF tasks are usually simple: merge a few files, compress a large document, or convert something to PDF. You don’t need heavy software for that.' },
      { type: 'paragraph', text: 'We keep a handy list in our [Free PDF Tools Online](https://webatlas.top/collections/collection-free-pdf-tools) collection.' },
      { type: 'heading', text: 'Good options to know' },
      { type: 'paragraph', text: 'PDF24 Tools is great for common PDF jobs and has a wide set of utilities. iLovePDF and Smallpdf are also popular for quick browser-based tasks. TinyWow covers PDFs and other file conversions too.' },
      { type: 'heading', text: 'Before uploading sensitive files' },
      { type: 'paragraph', text: 'If a document contains personal or business-sensitive information, check the tool’s privacy policy. For sensitive files, an offline desktop tool can be a safer choice.' },
      { type: 'callout', text: 'For quick one-off jobs, browser PDF tools are convenient. For private documents, prefer offline tools when possible.' },
      { type: 'paragraph', text: 'The best PDF tool is the one that solves your task in a minute and lets you move on.' },
    ]),
  },
  {
    slug: 'best-free-note-taking-apps',
    title: 'Best Free Note-Taking Apps for Students and Builders',
    excerpt: 'A good notes app should feel easy to open and easy to trust. Here are free options for different styles of note-taking.',
    category: 'Productivity',
    tags: ['notes', 'productivity', 'students', 'free tools'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 0,
    read_time: '6 min read',
    seo_title: 'Best Free Note-Taking Apps (2026)',
    seo_description: 'Compare free note-taking apps like Notion, Obsidian, Logseq, and Joplin. Find the best app for study notes, personal knowledge, and projects.',
    published_at: '2026-12-17 10:00:00',
    content: B([
      { type: 'paragraph', text: 'Note-taking is personal. Some people want a clean page and quick capture. Others want links between notes, offline files, or task management.' },
      { type: 'paragraph', text: 'Our [Best Free Note-Taking Apps](https://webatlas.top/collections/collection-best-free-note-taking-apps) collection includes solid free options. The key is choosing based on how you think.' },
      { type: 'heading', text: 'Notion for all-in-one workspaces' },
      { type: 'paragraph', text: 'Notion is great when notes live next to tasks, docs, and databases. It’s especially useful for project planning and shared workspaces.' },
      { type: 'heading', text: 'Obsidian for local markdown notes' },
      { type: 'paragraph', text: 'Obsidian works well if you like plain text files and want control over your notes. It’s a strong choice for personal knowledge systems.' },
      { type: 'heading', text: 'Logseq and Joplin' },
      { type: 'paragraph', text: 'Logseq is good for outliner-style thinking and linked notes. Joplin is a solid option if you want an open-source notes app with syncing options.' },
      { type: 'callout', text: 'Pick the app you’ll actually open every day. A simple system you use beats a perfect system you abandon.' },
    ]),
  },
  {
    slug: 'free-seo-tools-for-small-websites',
    title: 'Free SEO Tools Every Small Website Should Use',
    excerpt: 'You don’t need an expensive SEO stack to get started. These free tools help you understand search performance and fix the basics.',
    category: 'Developer',
    tags: ['seo', 'marketing', 'websites', 'free tools'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 0,
    read_time: '7 min read',
    seo_title: 'Free SEO Tools for Small Websites (2026)',
    seo_description: 'Use free SEO tools like Google Search Console, Ahrefs free tools, Semrush free tools, and Ubersuggest to improve your website’s search visibility.',
    published_at: '2026-12-16 10:00:00',
    content: B([
      { type: 'paragraph', text: 'SEO can feel overwhelming, but the basics are simple: make useful pages, help search engines understand them, and track what people actually search for.' },
      { type: 'paragraph', text: 'Start with the tools in our [Free SEO Tools](https://webatlas.top/collections/collection-free-seo-tools) collection.' },
      { type: 'heading', text: 'Start with Google Search Console' },
      { type: 'paragraph', text: 'If you only set up one SEO tool, make it Google Search Console. It shows indexing issues, search queries, clicks, and pages that need attention.' },
      { type: 'heading', text: 'Use keyword and audit tools for ideas' },
      { type: 'paragraph', text: 'Tools like Ahrefs, Semrush, and Ubersuggest offer free features that can help you find keyword ideas, check backlinks, and spot basic site issues.' },
      { type: 'heading', text: 'Focus on pages with intent' },
      { type: 'paragraph', text: 'For a directory site like WebAtlas, high-intent pages matter: “free alternatives to…”, “best free tools for…”, and clear category pages. These pages match what people are already looking for.' },
      { type: 'callout', text: 'SEO grows from useful pages. Publish pages that answer a real search, then improve them based on Search Console data.' },
    ]),
  },
  {
    slug: 'free-ui-design-tools',
    title: 'Free UI Design Tools for Designers and Developers',
    excerpt: 'From wireframes to polished interfaces, these free design tools are good enough for real product work.',
    category: 'Design',
    tags: ['design', 'ui', 'figma', 'free tools'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 0,
    read_time: '6 min read',
    seo_title: 'Free UI Design Tools for Designers and Developers',
    seo_description: 'Explore free UI design tools like Figma, Penpot, Excalidraw, and Framer for wireframes, prototypes, and interface design.',
    published_at: '2026-12-15 10:00:00',
    content: B([
      { type: 'paragraph', text: 'Good UI design tools don’t have to be expensive. There are free options for wireframing, interface design, prototyping, and quick collaboration.' },
      { type: 'paragraph', text: 'You can find them in our [Free UI Design Tools](https://webatlas.top/collections/collection-free-ui-design-tools) collection.' },
      { type: 'heading', text: 'Figma for team workflows' },
      { type: 'paragraph', text: 'Figma is a common choice for product design because it’s easy to share and collaborate in. Its free plan is enough for many individuals and small projects.' },
      { type: 'heading', text: 'Penpot for open-source design' },
      { type: 'paragraph', text: 'Penpot is a strong open-source alternative, especially if you want a web-based design tool with an open ecosystem.' },
      { type: 'heading', text: 'Excalidraw and Framer' },
      { type: 'paragraph', text: 'Excalidraw is great for quick diagrams and rough UI thinking. Framer is useful when you want to go from design to a live website faster.' },
      { type: 'callout', text: 'Use rough tools for thinking and polished tools for shipping. You don’t need one tool for every stage.' },
    ]),
  },
  {
    slug: 'free-open-source-tools-you-can-self-host',
    title: 'Free Open-Source Tools You Can Self-Host',
    excerpt: 'Self-hosting gives you more control over your tools and data. These open-source projects are a good place to start.',
    category: 'Developer',
    tags: ['open source', 'self-hosted', 'developer tools', 'free tools'],
    author_name: 'WebAtlas Editorial',
    author_role: 'Resource Guide',
    author_avatar: null,
    cover_image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
    status: 'published',
    featured: 0,
    read_time: '7 min read',
    seo_title: 'Free Open-Source Tools You Can Self-Host',
    seo_description: 'Discover free open-source self-hosted tools like n8n, Uptime Kuma, Appwrite, PocketBase, and Umami for your projects.',
    published_at: '2026-12-14 10:00:00',
    content: B([
      { type: 'paragraph', text: 'Open-source tools are not just “free.” They also give you the option to run software on your own terms. That can mean better control, lower costs, and fewer limits.' },
      { type: 'paragraph', text: 'We’ve collected a few great options in [Free Open-Source Self-Hosted Tools](https://webatlas.top/collections/collection-free-open-source-self-hosted-tools).' },
      { type: 'heading', text: 'n8n for automation' },
      { type: 'paragraph', text: 'n8n is useful when you want to automate workflows without giving up flexibility. It’s a good alternative to closed automation platforms.' },
      { type: 'heading', text: 'Uptime Kuma for monitoring' },
      { type: 'paragraph', text: 'Uptime Kuma makes it easy to monitor websites and services. It’s simple, practical, and a favorite in the self-hosted community.' },
      { type: 'heading', text: 'Appwrite and PocketBase for backends' },
      { type: 'paragraph', text: 'If you’re building an app, Appwrite and PocketBase can handle common backend needs like auth, data, and storage.' },
      { type: 'heading', text: 'Umami for analytics' },
      { type: 'paragraph', text: 'Umami is a lightweight analytics tool for people who want website stats without heavy tracking scripts.' },
      { type: 'callout', text: 'Self-hosting comes with responsibility. Start small, keep backups, and only self-host what you’re comfortable maintaining.' },
    ]),
  },
];

async function run() {
  await initDb();
  let inserted = 0;
  let updated = 0;

  for (const p of posts) {
    const exists = await query('SELECT id FROM blog_posts WHERE slug = ? LIMIT 1', [p.slug]);
    if (exists.rows.length) {
      await query(
        `UPDATE blog_posts SET title=?, excerpt=?, content=?, category=?, tags=?, author_name=?, author_role=?, author_avatar=?, cover_image=?, status=?, featured=?, read_time=?, seo_title=?, seo_description=?, published_at=?, updated_at=NOW() WHERE slug=?`,
        [p.title, p.excerpt, p.content, p.category, JSON.stringify(p.tags), p.author_name, p.author_role, p.author_avatar, p.cover_image, p.status, p.featured ? 1 : 0, p.read_time, p.seo_title, p.seo_description, p.published_at, p.slug]
      );
      updated++;
    } else {
      await query(
        `INSERT INTO blog_posts (title, slug, excerpt, content, category, tags, author_name, author_role, author_avatar, cover_image, status, featured, read_time, views, seo_title, seo_description, published_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)`,
        [p.title, p.slug, p.excerpt, p.content, p.category, JSON.stringify(p.tags), p.author_name, p.author_role, p.author_avatar, p.cover_image, p.status, p.featured ? 1 : 0, p.read_time, p.seo_title, p.seo_description, p.published_at]
      );
      inserted++;
    }
  }

  console.log(JSON.stringify({ ok: true, inserted, updated, total: posts.length }));
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
