import dotenv from 'dotenv';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();

function domainOf(url = '') {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

const category = {
  id: 'free-hosting-deployment',
  name: 'Free Hosting & Deployment',
  slug: 'free-hosting-deployment',
  icon: 'Rocket',
  visible: 1,
  sort_order: 25,
};

function R(id, name, url, description, tags, pricing, pricing_detail) {
  return {
    id,
    name,
    url,
    domain: domainOf(url),
    category_id: category.id,
    category_label: category.name,
    type: 'Tool',
    pricing,
    pricing_detail,
    description,
    long_description: description,
    tags,
    status: 'published',
  };
}

const resources = [
  R(
    'hosting-firebase-hosting',
    'Firebase Hosting',
    'https://firebase.google.com/products/hosting',
    'Fast web hosting for static and dynamic content with a global CDN and free tier.',
    ['hosting', 'deployment', 'google', 'web'],
    'Freemium',
    'Free Spark plan available; paid plans for higher usage'
  ),
  R(
    'hosting-deno-deploy',
    'Deno Deploy',
    'https://deno.com/deploy',
    'Deploy JavaScript, TypeScript, and WebAssembly at the edge with a free tier.',
    ['hosting', 'deployment', 'edge', 'serverless'],
    'Freemium',
    'Free tier available; paid plans for higher limits'
  ),
  R(
    'hosting-fly-io',
    'Fly.io',
    'https://fly.io/',
    'Platform for running apps close to users globally, with a free allowance for small projects.',
    ['hosting', 'deployment', 'cloud', 'apps'],
    'Freemium',
    'Free allowances/limited free usage; paid usage-based plans'
  ),
  R(
    'hosting-koyeb',
    'Koyeb',
    'https://www.koyeb.com/',
    'Serverless platform to deploy apps globally with a free tier.',
    ['hosting', 'deployment', 'serverless', 'cloud'],
    'Freemium',
    'Free tier available; paid plans for more resources'
  ),
  R(
    'hosting-surge',
    'Surge',
    'https://surge.sh/',
    'Simple static web publishing from the command line.',
    ['hosting', 'static', 'deployment', 'web'],
    'Freemium',
    'Free tier available; paid Surge Professional plan'
  ),
  R(
    'hosting-gitlab-pages',
    'GitLab Pages',
    'https://pages.gitlab.io/',
    'Publish static websites directly from a GitLab repository.',
    ['hosting', 'static', 'gitlab', 'deployment'],
    'Freemium',
    'Free with GitLab plans; usage limits apply'
  ),
  R(
    'hosting-azure-static-web-apps',
    'Azure Static Web Apps',
    'https://azure.microsoft.com/products/app-service/static',
    'Build and deploy full-stack web apps to Azure with a free plan.',
    ['hosting', 'deployment', 'azure', 'static'],
    'Freemium',
    'Free plan available; paid plans for advanced features'
  ),
  R(
    'hosting-aws-amplify',
    'AWS Amplify Hosting',
    'https://aws.amazon.com/amplify/hosting/',
    'Host static and full-stack web apps on AWS with a free tier for new accounts.',
    ['hosting', 'deployment', 'aws', 'web'],
    'Freemium',
    'Free tier available (limits apply); paid usage-based pricing'
  ),
  R(
    'hosting-northflank',
    'Northflank',
    'https://northflank.com/',
    'Developer platform to build and deploy apps, jobs, and databases with a free tier.',
    ['hosting', 'deployment', 'cloud', 'developer'],
    'Freemium',
    'Free tier available; paid plans for more resources'
  ),
  R(
    'hosting-cloudflare-workers',
    'Cloudflare Workers',
    'https://workers.cloudflare.com/',
    'Deploy serverless code at the edge on Cloudflare’s network with a free plan.',
    ['hosting', 'deployment', 'serverless', 'edge'],
    'Freemium',
    'Free plan available; paid plans for higher limits'
  ),
];

async function run() {
  await initDb();

  await query(
    'INSERT INTO categories (id,name,slug,icon,visible,sort_order) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug), icon=VALUES(icon), visible=VALUES(visible), sort_order=VALUES(sort_order)',
    [category.id, category.name, category.slug, category.icon, category.visible, category.sort_order]
  );

  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  for (const r of resources) {
    const byId = await query('SELECT id FROM resources WHERE id=? LIMIT 1', [r.id]);
    const byName = await query('SELECT id FROM resources WHERE LOWER(name)=LOWER(?) LIMIT 1', [r.name]);
    const tagsJson = JSON.stringify(r.tags);

    if (byId.rows.length) {
      await query(
        'UPDATE resources SET name=?, domain=?, url=?, category_id=?, category_label=?, type=?, pricing=?, pricing_detail=?, description=?, long_description=?, tags=?, status=?, updated_at=NOW() WHERE id=?',
        [r.name, r.domain, r.url, r.category_id, r.category_label, r.type, r.pricing, r.pricing_detail, r.description, r.long_description, tagsJson, r.status, r.id]
      );
      updated++;
      continue;
    }

    if (byName.rows.length) {
      skipped++;
      continue;
    }

    await query(
      'INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      [r.id, r.name, r.domain, r.url, r.category_id, r.category_label, r.type, r.pricing, r.pricing_detail, r.description, r.long_description, null, null, tagsJson, 0, 0, r.status, null]
    );
    inserted++;
  }

  console.log(JSON.stringify({ ok: true, category: category.id, inserted, updated, skipped, total: resources.length }));
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
