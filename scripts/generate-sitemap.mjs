import fs from 'node:fs';

const SITE = (process.env.SITE_URL || process.env.WEBATLAS_SITE || 'https://webatlas.top').replace(/\/$/, '');
const API = process.env.WEBATLAS_API || `${SITE}/api`;

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

const now = new Date().toISOString().slice(0, 10);
let rRes={items:[]}, rCat={items:[]}, rCol={items:[]}, rBlog={items:[]};
try {
  [rRes, rCat, rCol, rBlog] = await Promise.all([
    getJson(`${API}/resources`),
    getJson(`${API}/categories`),
    getJson(`${API}/collections`),
    getJson(`${API}/blog?limit=100`).catch(() => ({ items: [] })),
  ]);
} catch (e) {
  console.warn('Sitemap: API fetch failed, generating static URLs only:', e.message);
}
const resources = rRes.items || rRes.resources || [];
const categories = rCat.items || rCat.categories || [];
const collections = rCol.items || rCol.collections || [];
const posts = rBlog.items || rBlog.posts || [];

const urls = [];
const add = (p, cf='weekly', pr='0.7', lm=now) => urls.push({ loc: `${SITE}${p}`, cf, pr, lm });

add('/','daily','1.0'); add('/explore','daily','0.9'); add('/lists','daily','0.9');
add('/new','daily','0.8'); add('/trending','daily','0.8'); add('/daily-discovery','daily','0.7');
add('/categories','weekly','0.8'); add('/collections','weekly','0.8'); add('/communities','weekly','0.7');
add('/blog','daily','0.8');
add('/about','monthly','0.4'); add('/contact','monthly','0.3'); add('/submit','monthly','0.4');
add('/privacy','yearly','0.2'); add('/terms','yearly','0.2'); add('/cookies','yearly','0.2');
add('/changelog','weekly','0.3'); add('/editorial-notes','monthly','0.3');

for (const cat of categories) { const id = cat.id || cat.slug; if (id && id !== 'all') add(`/categories/${encodeURIComponent(id)}`,'weekly','0.8'); }
for (const col of collections) { const id = col.id || col.slug; if (id) add(`/collections/${encodeURIComponent(id)}`,'weekly','0.7'); }
for (const r of resources) {
  if (!r.id) continue;
  const lm = (r.updated_at || r.published_at || r.created_at || now).toString().slice(0,10);
  add(`/resource/${encodeURIComponent(r.id)}`,'weekly','0.6', lm);
}
for (const p of posts) {
  if (!p.slug) continue;
  const lm = (p.updated_at || p.published_at || p.created_at || now).toString().slice(0,10);
  add(`/blog/${encodeURIComponent(p.slug)}`,'weekly','0.7', lm);
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${u.lm}</lastmod><changefreq>${u.cf}</changefreq><priority>${u.pr}</priority></url>`),
  '</urlset>',
].join('\n');

fs.writeFileSync('public/sitemap.xml', xml + '\n');
console.log(`Sitemap: ${urls.length} URLs (${resources.length} resources, ${categories.length} categories, ${collections.length} collections, ${posts.length} blog posts)`);


