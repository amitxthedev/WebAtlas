import fs from 'node:fs';
import path from 'node:path';

const SITE = (process.env.SITE_URL || process.env.WEBATLAS_SITE || 'https://webatlas.top').replace(/\/$/, '');
const DIST = path.resolve('dist');
const API = process.env.WEBATLAS_API || `${SITE}/api`;

function esc(s='') { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function clean(s='') { return String(s || '').replace(/\s+/g,' ').trim(); }
function truncate(s='', n=160) { s = clean(s); return s.length > n ? s.slice(0, n - 1).trimEnd() + 'â€¦' : s; }

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

function upsertTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/i, `<title>${esc(title)}</title>`);
}
function upsertMeta(html, attr, key, value) {
  const tag = `<meta ${attr}="${esc(key)}" content="${esc(value)}" />`;
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}"[^>]*>`, 'i');
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}
function upsertLink(html, rel, href) {
  const tag = `<link rel="${esc(rel)}" href="${esc(href)}" />`;
  const re = new RegExp(`<link\\s+rel="${rel}"[^>]*>`, 'i');
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}
function upsertJsonLd(html, data) {
  const items = Array.isArray(data) ? data.filter(Boolean) : (data ? [data] : []);
  if (!items.length) return html;
  html = html.replace(/<script type="application\/ld\+json" data-prerender="seo(?:-\d+)?">[\s\S]*?<\/script>\n?\s*/gi, '');
  const tags = items.map((item, idx) => {
    const json = JSON.stringify(item).replace(/</g, '\\u003c');
    return `    <script type="application/ld+json" data-prerender="seo-${idx + 1}">${json}</script>`;
  }).join('\n');
  return html.replace('</head>', `${tags}\n  </head>`);
}

function bodyHtml({ title, description, links = [], items = [] }) {
  const lis = links.slice(0,40).map(l => `<li><a href="${esc(l.href)}">${esc(l.name)}</a></li>`).join('');
  const cards = items.slice(0,40).map(r => `<li><a href="${SITE}/resource/${encodeURIComponent(r.id)}">${esc(r.name)}</a> - ${esc(truncate(r.description || '', 160))}</li>`).join('');
  const seo = `<main><header><p>WebAtlas</p><h1>${esc(title || 'WebAtlas')}</h1><p>${esc(description || '')}</p></header>${links.length?'<nav aria-label="Categories"><h2>Categories</h2><ul>'+lis+'</ul></nav>':''}${items.length?'<section><h2>Resources</h2><ul>'+cards+'</ul></section>':''}<p><a href="${SITE}/">Home</a> | <a href="${SITE}/explore">Explore</a> | <a href="${SITE}/lists">All Resources</a> | <a href="${SITE}/categories">Categories</a> | <a href="${SITE}/collections">Collections</a></p></main>`;
  return `<div id="root"><div id="seo-snapshot" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,1px,1px);white-space:nowrap;border:0">${seo}</div></div>`;
}

function applySeo(template, { title, description, path, image = `${SITE}/og-image.png`, type = 'website', noindex = false, jsonLd, body, snapshot }) {
  const fullTitle = title ? `${title} | WebAtlas` : 'WebAtlas - The Internet, Better Discovered';
  const desc = truncate(description || 'Discover useful websites, free online tools, AI resources, digital communities, and hidden corners of the internet worth knowing.');
  const url = `${SITE}${path.startsWith('/') ? path : `/${path}`}`;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
  let html = template;
  html = upsertTitle(html, fullTitle);
  html = upsertMeta(html, 'name', 'description', desc);
  html = upsertMeta(html, 'name', 'robots', robots);
  html = upsertMeta(html, 'property', 'og:site_name', 'WebAtlas');
  html = upsertMeta(html, 'property', 'og:type', type);
  html = upsertMeta(html, 'property', 'og:title', fullTitle);
  html = upsertMeta(html, 'property', 'og:description', desc);
  html = upsertMeta(html, 'property', 'og:url', url);
  html = upsertMeta(html, 'property', 'og:image', image);
  html = upsertMeta(html, 'property', 'og:image:alt', (title || 'WebAtlas') + ' preview image');
  if (image.endsWith('/og-image.png')) {
    html = upsertMeta(html, 'property', 'og:image:type', 'image/png');
    html = upsertMeta(html, 'property', 'og:image:width', '1200');
    html = upsertMeta(html, 'property', 'og:image:height', '630');
  }
  html = upsertMeta(html, 'name', 'twitter:card', image ? 'summary_large_image' : 'summary');
  html = upsertMeta(html, 'name', 'twitter:title', fullTitle);
  html = upsertMeta(html, 'name', 'twitter:description', desc);
  html = upsertMeta(html, 'name', 'twitter:image', image);
  html = upsertMeta(html, 'name', 'twitter:image:alt', (title || 'WebAtlas') + ' preview image');
  html = upsertLink(html, 'canonical', url);
  html = upsertJsonLd(html, jsonLd);
  if (snapshot) {
    const snap = JSON.stringify(snapshot).replace(/</g,'\\u003c');
    html = html.replace('</head>', `    <script>window.__WEBATLAS_SNAPSHOT__=${snap}</script>\n  </head>`);
  }
  if (body) {
    const bodyMarkup = bodyHtml(body);
    html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>)/i, bodyMarkup);
    if (!html.includes(bodyMarkup)) html = html.replace('<div id="root"></div>', bodyMarkup);
  }
  return html;
}

function writeRoute(routePath, html) {
  const rel = routePath === '/' ? 'index.html' : path.join(routePath.replace(/^\//,''), 'index.html');
  const out = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

const FAQS = {
  home: [
    ['What is WebAtlas?', 'WebAtlas is a curated directory of useful websites, free tools, AI resources, and digital communities.'],
    ['Is WebAtlas free to use?', 'Yes. Browsing, searching, and saving resources on WebAtlas is free.'],
    ['How are resources selected?', 'Resources are reviewed for usefulness, quality, relevance, and real free access before being listed.'],
  ],
};

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
  };
}

function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

(async () => {
  const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const [rRes, rCat, rCol, rBlog] = await Promise.all([
    getJson(`${API}/resources`),
    getJson(`${API}/categories`),
    getJson(`${API}/collections`),
    getJson(`${API}/blog?limit=100`).catch(() => ({ items: [] })),
  ]);
  const resources = rRes.items || rRes.resources || [];
  const categories = rCat.items || rCat.categories || [];
  const collections = rCol.items || rCol.collections || [];
  const blogPosts = rBlog.items || rBlog.posts || [];

  const staticRoutes = [
    { path: '/', title: 'Discover Useful Websites & Free Tools', description: 'Discover useful websites, free online tools, AI resources, digital communities, and hidden corners of the internet worth knowing.', jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'WebAtlas', url: `${SITE}/`, potentialAction: { '@type': 'SearchAction', target: `${SITE}/search?q={search_term_string}`, 'query-input': 'required name=search_term_string' } }, { '@context': 'https://schema.org', '@type': 'WebPage', name: 'WebAtlas - The Internet, Better Discovered', url: `${SITE}/`, description: 'Discover useful websites, free online tools, AI resources, digital communities, and hidden corners of the internet worth knowing.', primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE}/og-image.png`, width: 1200, height: 630 } }, faqSchema(FAQS.home)] },
    { path: '/explore', title: 'Explore Free Resources', description: 'Browse curated websites, free tools, AI resources, and digital communities by category.' },
    { path: '/lists', title: 'Browse All Resources', description: 'Browse the full WebAtlas directory of useful websites, free tools, and curated resources.' },
    { path: '/categories', title: 'Categories', description: 'Explore WebAtlas categories for free tools, AI resources, design assets, developer tools, and more.' },
    { path: '/collections', title: 'Curated Collections', description: 'Explore curated collections of the best free tools and websites on WebAtlas.' },
    { path: '/new', title: 'New Resources', description: 'See newly added websites and tools on WebAtlas.' },
    { path: '/trending', title: 'Trending Resources', description: 'Browse trending and popular resources on WebAtlas.' },
    { path: '/daily-discovery', title: 'Daily Discovery', description: 'Discover a fresh useful website or tool every day on WebAtlas.' },
    { path: '/communities', title: 'Communities', description: 'Discover useful online communities curated by WebAtlas.' },
    { path: '/about', title: 'About WebAtlas', description: 'Learn how WebAtlas curates useful websites, free tools, and digital resources.' },
    { path: '/contact', title: 'Contact', description: 'Contact the WebAtlas team with feedback, suggestions, or resource submissions.' },
    { path: '/submit', title: 'Submit a Resource', description: 'Suggest a useful website or free tool for WebAtlas.' },
    { path: '/privacy', title: 'Privacy Policy', description: 'WebAtlas privacy policy.' },
    { path: '/terms', title: 'Terms of Service', description: 'WebAtlas terms of service.' },
    { path: '/cookies', title: 'Cookie Policy', description: 'WebAtlas cookie policy.' },
    { path: '/changelog', title: 'Changelog', description: 'See what is new and updated on WebAtlas.' },
    { path: '/editorial-notes', title: 'Editorial Notes', description: 'Read WebAtlas editorial notes and curation principles.' },
    { path: '/search', title: 'Search Resources', description: 'Search useful websites, free tools, and curated resources on WebAtlas.' },
    { path: '/contributors', title: 'Contributors', description: 'Meet the WebAtlas contributors discovering and sharing useful free resources. See rankings and approved contributions.' },
    { path: '/blog', title: 'Blog - Free Tools Guides & Web Resources', description: 'Practical guides about free tools, AI tools, design resources, developer tools, and useful websites curated by WebAtlas.' },
  ];

  let count = 0;
  const categoryLinks = categories.filter(c=>c.id && c.id!=='all').map(c=>({name:c.name, href:`${SITE}/categories/${c.id}`}));
  const richBody = (title, description, links, items, extra='') => {
    const lis = links.slice(0,40).map(l => `<li><a href="${esc(l.href)}">${esc(l.name)}</a></li>`).join('');
    const cards = items.slice(0,80).map(r => `<li><a href="${SITE}/resource/${encodeURIComponent(r.id)}">${esc(r.name)}</a> - ${esc(truncate(r.description || '', 160))}</li>`).join('');
    return `<div id="root"><main><header><p>WebAtlas</p><h1>${esc(title || 'WebAtlas')}</h1><p>${esc(description || '')}</p>${extra}</header>${links.length?'<nav aria-label="Categories"><h2>Categories</h2><ul>'+lis+'</ul></nav>':''}${items.length?'<section><h2>Resources ('+items.length+')</h2><ul>'+cards+'</ul></section>':''}<p>WebAtlas is a curated directory of useful websites, tools, and resources. Browse by category, discover new tools, and find free resources for work, learning, and building.</p><p><a href="${SITE}/">Home</a> | <a href="${SITE}/explore">Explore</a> | <a href="${SITE}/lists">All Resources</a> | <a href="${SITE}/categories">Categories</a> | <a href="${SITE}/collections">Collections</a></p></main></div>`;
  };
  const catsSlim = categories.map(c=>({id:c.id||c.slug,name:c.name,description:c.description||'',slug:c.slug||c.id||''}));
  const slim = (list) => list.map(r=>({id:r.id,name:r.name,description:r.description||'',long_description:r.long_description||'',category_id:r.category_id||r.category,category_label:r.category_label||r.categoryLabel||'',pricing:r.pricing||'',pricing_detail:r.pricing_detail||'',url:r.url,domain:r.domain,tags:r.tags||[],is_new:!!r.is_new,featured:!!r.featured,status:r.status||'published',type:r.type||'Website'}));
  for (const route of staticRoutes) {
    const isList = route.path === '/lists' || route.path === '/new' || route.path === '/trending';
    const isHome = route.path === '/';
    const items = isList ? resources.slice(0,120) : [];
    const pageTitle = route.path === '/lists' ? 'All listed resources' : (route.title || 'WebAtlas');
    const pageDesc = route.path === '/lists'
      ? 'Browse the full WebAtlas directory of useful websites, free tools, and curated resources. Filter by category, pricing, and keyword to find design tools, developer tools, AI tools, learning resources, and more.'
      : route.description;
    let body;
    if (route.path === '/contributors') {
      body = { title: 'WebAtlas Contributors', description: 'Meet the people discovering and sharing the internet\'s best free resources. Every contribution makes WebAtlas better.', links: [], items: [] };
    } else if (isHome) {
      body = { title: pageTitle, description: pageDesc, links: categoryLinks, items: [] };
    } else {
      body = { title: pageTitle, description: pageDesc, links: categoryLinks, items: isList ? resources.slice(0,40) : [] };
    }
    const snapshot = { resources: slim(isHome ? resources.slice(0,120) : items), categories: catsSlim, collections: [] };
    const routeOut = { ...route, description: pageDesc };
    if (route.path === '/lists') { routeOut.title = 'Browse All Resources'; routeOut.description = pageDesc; }
    writeRoute(route.path, applySeo(template, { ...routeOut, body, snapshot }));
    count++;
  }

  for (const cat of categories) {
    const id = cat.id || cat.slug;
    if (!id || id === 'all') continue;
    const name = cat.name || id;
    const catResources = resources.filter(r => (r.category_id || r.category) === id).slice(0, 20);
    const jsonLd = [
      breadcrumb([{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name, path: `/categories/${id}` }]),
      { '@context': 'https://schema.org', '@type': 'ItemList', name: `${name} Resources`, itemListElement: catResources.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/resource/${r.id}`, name: r.name })) },
      faqSchema([
        [`What are the best free ${name.toLowerCase()} resources?`, `WebAtlas curates free and freemium ${name.toLowerCase()} websites and tools, including ${catResources.slice(0,3).map(r=>r.name).join(', ') || 'popular picks'} and more.`],
        [`Are these ${name.toLowerCase()} tools really free?`, `Listings include free and freemium options. Each resource page shows pricing details and known limitations.`],
      ]),
    ];
    writeRoute(`/categories/${id}`, applySeo(template, {
      title: `${name} Tools & Free Resources`,
      description: cat.description || `Browse curated ${name.toLowerCase()} resources, websites, and free tools on WebAtlas.`,
      path: `/categories/${id}`,
      jsonLd,
      body: { title: `${name} Tools & Free Resources`, description: cat.description || `Browse curated ${name.toLowerCase()} resources, websites, and free tools on WebAtlas.`, links: categoryLinks, items: resources.filter(r => (r.category_id || r.category) === id).slice(0,30) },
      snapshot: { resources: slim(resources.filter(r => (r.category_id || r.category) === id).slice(0,120)), categories: catsSlim, collections: [] },
    }));
    count++;
  }

  for (const col of collections) {
    const id = col.id || col.slug;
    if (!id) continue;
    const title = col.title || col.name || id;
    const colItems = (col.resources || []).slice(0, 20);
    const jsonLd = [
      breadcrumb([{ name: 'Home', path: '/' }, { name: 'Collections', path: '/collections' }, { name: title, path: `/collections/${id}` }]),
      { '@context': 'https://schema.org', '@type': 'ItemList', name: title, itemListElement: colItems.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/resource/${r.id || r}`, name: r.name || r.id || String(r) })) },
    ];
    writeRoute(`/collections/${id}`, applySeo(template, {
      title,
      description: col.description || `A curated collection of useful resources on WebAtlas.`,
      path: `/collections/${id}`,
      image: col.image || `${SITE}/og-image.png`,
      jsonLd,
      body: { title, description: col.description || 'A curated collection of useful resources on WebAtlas.', links: categoryLinks, items: (col.resources || []).slice(0,30) },
      snapshot: { resources: slim((col.resources || []).slice(0,60)), categories: catsSlim, collections: [col] },
    }));
    count++;
  }

  for (const r of resources) {
    if (!r.id) continue;
    const title = `${r.name} - ${r.category_label || r.categoryLabel || 'Resource'}`;
    const description = r.description || `Discover ${r.name} on WebAtlas.`;
    const jsonLd = [
      breadcrumb([{ name: 'Home', path: '/' }, { name: 'Resources', path: '/lists' }, { name: r.name, path: `/resource/${r.id}` }]),
      { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: r.name, applicationCategory: r.category_label || 'WebApplication', operatingSystem: 'Web', url: r.url, description: clean(r.long_description || r.description || ''), offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', category: r.pricing || 'Free' } },
      faqSchema([
        [`Is ${r.name} free?`, `${r.name} is listed as ${r.pricing || 'Free'} on WebAtlas.${r.pricing_detail ? ` ${r.pricing_detail}` : ''}`],
        [`What is ${r.name} used for?`, clean(r.long_description || r.description || `${r.name} is a useful web resource listed on WebAtlas.`)],
      ]),
    ];
    const related = resources.filter(x => (x.category_id||x.category) === (r.category_id||r.category) && x.id !== r.id).slice(0,12);
    writeRoute(`/resource/${r.id}`, applySeo(template, { title, description, path: `/resource/${r.id}`, type: 'article', jsonLd, body: { title: r.name, description: clean(r.long_description || r.description || ''), links: [{name: r.category_label || 'Category', href: `${SITE}/categories/${r.category_id || r.category || ''}`},{name:'All resources',href:`${SITE}/lists`}], items: related }, snapshot: { resources: slim([r, ...related]), categories: catsSlim, collections: [] } }));
    count++;
  }

  for (const p of blogPosts) {
    if (!p.slug) continue;
    const title = p.seo_title || p.title || 'Blog Post';
    const description = p.seo_description || p.excerpt || `Read ${p.title || 'this article'} on WebAtlas.`;
    const jsonLd = [
      breadcrumb([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: p.title || p.slug, path: `/blog/${p.slug}` }]),
      { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: clean(description), image: p.cover_image ? [p.cover_image] : undefined, datePublished: p.published_at || p.created_at || undefined, dateModified: p.updated_at || p.published_at || p.created_at || undefined, author: { '@type': 'Person', name: p.author_name || 'WebAtlas Editorial' }, publisher: { '@type': 'Organization', name: 'WebAtlas', url: SITE }, mainEntityOfPage: `${SITE}/blog/${p.slug}` },
    ];
    writeRoute(`/blog/${p.slug}`, applySeo(template, {
      title,
      description,
      path: `/blog/${p.slug}`,
      image: p.cover_image || `${SITE}/og-image.png`,
      type: 'article',
      jsonLd,
      body: { title: p.title || 'Blog Post', description, links: [{ name: 'Blog', href: `${SITE}/blog` }, { name: 'Collections', href: `${SITE}/collections` }, { name: 'All Resources', href: `${SITE}/lists` }], items: [] },
    }));
    count++;
  }

  // 404 page
  writeRoute('/404', applySeo(template, { title: 'Page not found', description: 'The page you are looking for does not exist.', path: '/404', noindex: true }));

  console.log(`Prerendered ${count} routes to dist/`);
})();




