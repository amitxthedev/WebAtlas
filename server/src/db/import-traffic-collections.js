import dotenv from 'dotenv';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();

const collections = [
  {
    id: 'collection-free-photoshop-alternatives',
    title: 'Free Photoshop Alternatives',
    description: 'Free photo and image editing tools that can replace common Photoshop workflows for many projects.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-video-audio-photopea',
      'res-video-audio-gimp',
      'res-design-ui-krita',
      'res-design-ui-inkscape',
    ],
  },
  {
    id: 'collection-free-ui-design-tools',
    title: 'Free UI Design Tools',
    description: 'Free tools for interface design, wireframing, and prototyping.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-design-ui-figma',
      'res-design-ui-penpot',
      'res-productivity-excalidraw',
      'res-design-ui-framer',
    ],
  },
  {
    id: 'collection-free-ai-chatbots',
    title: 'Best Free AI Chatbots',
    description: 'Popular AI chat tools people use for writing, coding, research, and everyday questions.',
    featured: 1,
    status: 'published',
    resourceIds: [
      'res-ai-tools-chatgpt',
      'res-ai-tools-claude',
      'res-ai-tools-gemini',
      'res-ai-tools-perplexity',
      'res-ai-tools-microsoft-copilot',
      'res-ai-tools-jan',
    ],
  },
  {
    id: 'collection-free-ai-image-generators',
    title: 'Free AI Image Generators',
    description: 'AI image tools with free plans or open-source options for creating visuals.',
    featured: 1,
    status: 'published',
    resourceIds: [
      'res-ai-tools-stable-diffusion',
      'res-ai-tools-leonardo-ai',
      'res-ai-tools-adobe-firefly',
      'res-ai-tools-midjourney',
    ],
  },
  {
    id: 'collection-free-website-hosting',
    title: 'Free Website Hosting Platforms',
    description: 'Hosting and deployment platforms with free tiers for websites, apps, and side projects.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-developer-tools-vercel',
      'res-developer-tools-netlify',
      'res-developer-tools-cloudflare-pages',
      'res-developer-tools-render',
      'res-developer-tools-railway',
    ],
  },
  {
    id: 'collection-free-pdf-tools',
    title: 'Free PDF Tools Online',
    description: 'Useful tools for editing, converting, compressing, and working with PDF files.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-utilities-converters-pdf24-tools',
      'res-utilities-converters-ilovepdf',
      'res-utilities-converters-smallpdf',
      'tinywow',
    ],
  },
  {
    id: 'collection-free-developer-playgrounds',
    title: 'Free Developer Playgrounds',
    description: 'Online coding environments for prototyping, testing ideas, and sharing code quickly.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'stackblitz',
      'codesandbox',
      'replit',
      'res-developer-tools-codepen',
    ],
  },
  {
    id: 'collection-free-open-source-self-hosted-tools',
    title: 'Free Open-Source Self-Hosted Tools',
    description: 'Open-source tools you can self-host for automation, monitoring, analytics, and backend needs.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'n8n',
      'uptime-kuma',
      'appwrite',
      'pocketbase',
      'umami',
    ],
  },
  {
    id: 'collection-free-developer-utilities',
    title: 'Free Developer Utilities',
    description: 'Handy browser-based tools developers use for formatting, debugging, and quick conversions.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'jsoncrack',
      'it-tools',
      'jwt-io',
      'crontab-guru',
      'transform-tools',
      'readme-so',
    ],
  },
  {
    id: 'collection-free-remote-work-tools',
    title: 'Free Tools for Remote Work',
    description: 'Practical free tools for meetings, scheduling, and team communication.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'cal-com',
      'res-productivity-notion',
      'res-productivity-trello',
      'res-productivity-slack',
    ],
  },
];

async function run() {
  await initDb();
  let upserted = 0;
  let linked = 0;

  for (const c of collections) {
    await query(
      `INSERT INTO collections (id, title, description, image, featured, status)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description), image=VALUES(image), featured=VALUES(featured), status=VALUES(status)`,
      [c.id, c.title, c.description, null, c.featured ? 1 : 0, c.status]
    );
    upserted++;

    // Replace links for idempotency
    await query('DELETE FROM collection_resources WHERE collection_id = ?', [c.id]);
    for (let i = 0; i < c.resourceIds.length; i++) {
      const rid = c.resourceIds[i];
      const exists = await query('SELECT id FROM resources WHERE id = ? LIMIT 1', [rid]);
      if (!exists.rows.length) continue;
      await query(
        'INSERT INTO collection_resources (collection_id, resource_id, sort_order) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE sort_order=VALUES(sort_order)',
        [c.id, rid, i + 1]
      );
      linked++;
    }
  }

  console.log(JSON.stringify({ ok: true, upserted, linked, total: collections.length }));
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
