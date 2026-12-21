import dotenv from 'dotenv';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();

function domainOf(url = '') {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

function R(id, name, url, category_id, category_label, type, pricing, pricing_detail, description, tags) {
  return {
    id,
    name,
    url,
    domain: domainOf(url),
    category_id,
    category_label,
    type,
    pricing,
    pricing_detail,
    description,
    long_description: description,
    tags,
    status: 'published',
  };
}

// Curated high-demand resources (real, verified product sites)
const resources = [
  R('jsoncrack', 'JSON Crack', 'https://jsoncrack.com/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free web tool; paid plans for advanced features', 'Visualize JSON, YAML, CSV, XML, and TOML data as interactive graphs and trees.', ['json', 'developer', 'visualization', 'data']),
  R('it-tools', 'IT-Tools', 'https://it-tools.tech/', 'developer-tools', 'Developer Tools', 'Tool', 'Free', 'Free and open source', 'Collection of handy online tools for developers, including converters, encoders, formatters, and generators.', ['developer', 'utilities', 'open-source', 'tools']),
  R('jwt-io', 'jwt.io', 'https://jwt.io/', 'developer-tools', 'Developer Tools', 'Tool', 'Free', 'Free to use', 'Decode, verify, and generate JSON Web Tokens in the browser.', ['jwt', 'security', 'developer', 'auth']),
  R('crontab-guru', 'Crontab Guru', 'https://crontab.guru/', 'developer-tools', 'Developer Tools', 'Tool', 'Free', 'Free to use', 'Simple editor and reference for cron schedule expressions.', ['cron', 'developer', 'sysadmin', 'tools']),
  R('transform-tools', 'Transform', 'https://transform.tools/', 'developer-tools', 'Developer Tools', 'Tool', 'Free', 'Free and open source', 'Convert between formats like JSON, TypeScript, GraphQL, CSS, and more.', ['converter', 'developer', 'code', 'open-source']),
  R('ray-so', 'Ray.so', 'https://ray.so/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free to use; paid Raycast features separate', 'Create beautiful images of code snippets for sharing.', ['code', 'snippets', 'developer', 'design']),
  R('carbon', 'Carbon', 'https://carbon.now.sh/', 'developer-tools', 'Developer Tools', 'Tool', 'Free', 'Free and open source', 'Create and share beautiful images of your source code.', ['code', 'snippets', 'developer', 'open-source']),
  R('readme-so', 'readme.so', 'https://readme.so/', 'developer-tools', 'Developer Tools', 'Tool', 'Free', 'Free and open source', 'Simple editor to quickly build and customize README files for projects.', ['readme', 'github', 'developer', 'docs']),
  R('gitignore-io', 'gitignore.io', 'https://www.toptal.com/developers/gitignore', 'developer-tools', 'Developer Tools', 'Tool', 'Free', 'Free to use', 'Generate useful .gitignore files for your projects and tech stack.', ['git', 'developer', 'tools', 'workflow']),
  R('insomnia', 'Insomnia', 'https://insomnia.rest/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free plan available; paid team plans', 'API client for designing, debugging, and testing HTTP, GraphQL, gRPC, and WebSocket APIs.', ['api', 'developer', 'testing', 'rest']),
  R('dbeaver', 'DBeaver', 'https://dbeaver.io/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Community edition free and open source', 'Database tool for developers and DBAs with support for many SQL and NoSQL databases.', ['database', 'sql', 'developer', 'open-source']),
  R('stackblitz', 'StackBlitz', 'https://stackblitz.com/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free plan available; paid plans for teams', 'Instant full-stack web development environment in the browser.', ['developer', 'ide', 'web-dev', 'coding']),
  R('codesandbox', 'CodeSandbox', 'https://codesandbox.io/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free plan available; paid plans for teams', 'Cloud development environment for prototyping and building web apps.', ['developer', 'ide', 'web-dev', 'coding']),
  R('replit', 'Replit', 'https://replit.com/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free plan available; paid plans for more power', 'Browser-based IDE and app-building platform for coding, collaboration, and deployment.', ['developer', 'ide', 'coding', 'collaboration']),
  R('bitbucket', 'Bitbucket', 'https://bitbucket.org/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free plan available; paid plans for teams', 'Git code hosting and collaboration with CI/CD for teams.', ['git', 'developer', 'code-hosting', 'ci-cd']),

  R('n8n', 'n8n', 'https://n8n.io/', 'open-source', 'Open Source', 'Tool', 'Freemium', 'Community edition free and open source; paid cloud plans', 'Workflow automation platform with a visual editor and source-available codebase.', ['automation', 'workflow', 'open-source', 'self-hosted']),
  R('uptime-kuma', 'Uptime Kuma', 'https://uptime.kuma.pet/', 'open-source', 'Open Source', 'Tool', 'Free', 'Free and open source', 'Self-hosted monitoring tool for websites, APIs, and services.', ['monitoring', 'self-hosted', 'open-source', 'uptime']),
  R('appwrite', 'Appwrite', 'https://appwrite.io/', 'open-source', 'Open Source', 'Tool', 'Freemium', 'Open source; free self-host and cloud tier', 'Open-source backend platform for auth, databases, storage, functions, and messaging.', ['backend', 'open-source', 'self-hosted', 'developer']),
  R('pocketbase', 'PocketBase', 'https://pocketbase.io/', 'open-source', 'Open Source', 'Tool', 'Free', 'Free and open source', 'Open-source backend in one file with database, auth, storage, and realtime APIs.', ['backend', 'open-source', 'sqlite', 'developer']),
  R('umami', 'Umami', 'https://umami.is/', 'open-source', 'Open Source', 'Tool', 'Freemium', 'Open source; free self-host and hobby cloud plan', 'Privacy-focused, open-source web analytics alternative.', ['analytics', 'open-source', 'privacy', 'self-hosted']),

  R('pdf24-tools', 'PDF24 Tools', 'https://tools.pdf24.org/en/', 'utilities-converters', 'Utilities & Converters', 'Tool', 'Free', 'Free to use', 'Free online PDF tools for merging, splitting, compressing, converting, and editing PDFs.', ['pdf', 'converter', 'utilities', 'documents']),
  R('tinywow', 'TinyWow', 'https://tinywow.com/', 'utilities-converters', 'Utilities & Converters', 'Tool', 'Freemium', 'Free tools available; premium plan optional', 'Online tools for PDF, image, video, writing, and file conversions.', ['utilities', 'converter', 'pdf', 'tools']),
  R('whatsmydns', 'WhatsMyDNS', 'https://www.whatsmydns.net/', 'utilities-converters', 'Utilities & Converters', 'Tool', 'Free', 'Free to use', 'Global DNS propagation checker for domains and records.', ['dns', 'domain', 'networking', 'utilities']),

  R('pagespeed-insights', 'PageSpeed Insights', 'https://pagespeed.web.dev/', 'marketing-seo', 'Marketing & SEO', 'Tool', 'Free', 'Free to use', 'Analyze page performance and get recommendations for improving web speed and Core Web Vitals.', ['seo', 'performance', 'web-vitals', 'google']),
  R('gtmetrix', 'GTmetrix', 'https://gtmetrix.com/', 'marketing-seo', 'Marketing & SEO', 'Tool', 'Freemium', 'Free tests available; paid plans for more features', 'Website performance testing and monitoring with actionable reports.', ['seo', 'performance', 'monitoring', 'web']),

  R('cal-com', 'Cal.com', 'https://cal.com/', 'productivity', 'Productivity', 'Tool', 'Freemium', 'Free plan available; open-source self-host option', 'Scheduling platform for meetings and bookings with calendar integrations.', ['scheduling', 'calendar', 'productivity', 'meetings']),
  R('resend', 'Resend', 'https://resend.com/', 'developer-tools', 'Developer Tools', 'Tool', 'Freemium', 'Free tier available; paid plans for higher volume', 'Email API for developers to send transactional and marketing emails.', ['email', 'api', 'developer', 'smtp']),
];

async function run() {
  await initDb();
  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  for (const r of resources) {
    // avoid duplicate by id or by exact name+domain
    const byId = await query('SELECT id FROM resources WHERE id=? LIMIT 1', [r.id]);
    const byName = await query('SELECT id FROM resources WHERE LOWER(name)=LOWER(?) LIMIT 1', [r.name]);
    const existing = byId.rows[0] || byName.rows[0];
    const tagsJson = JSON.stringify(r.tags);

    if (existing) {
      // Update only if same id (safe). If same name but different id, skip to avoid duplicates.
      if (byId.rows.length) {
        await query(
          'UPDATE resources SET name=?, domain=?, url=?, category_id=?, category_label=?, type=?, pricing=?, pricing_detail=?, description=?, long_description=?, tags=?, status=?, updated_at=NOW() WHERE id=?',
          [r.name, r.domain, r.url, r.category_id, r.category_label, r.type, r.pricing, r.pricing_detail, r.description, r.long_description, tagsJson, r.status, r.id]
        );
        updated++;
      } else {
        skipped++;
      }
      continue;
    }

    await query(
      'INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      [r.id, r.name, r.domain, r.url, r.category_id, r.category_label, r.type, r.pricing, r.pricing_detail, r.description, r.long_description, null, null, tagsJson, 0, 0, r.status, null]
    );
    inserted++;
  }

  console.log(JSON.stringify({ ok: true, inserted, updated, skipped, total: resources.length }));
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
