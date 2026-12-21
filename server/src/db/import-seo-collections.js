import dotenv from 'dotenv';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();

const collections = [
  {
    id: 'collection-best-free-note-taking-apps',
    title: 'Best Free Note-Taking Apps',
    description: 'Free note-taking apps for writing, organizing ideas, and building a personal knowledge system.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-writing-notes-notion',
      'res-writing-notes-obsidian',
      'res-writing-notes-logseq',
      'res-writing-notes-joplin',
    ],
  },
  {
    id: 'collection-free-ai-writing-tools',
    title: 'Free AI Writing Tools',
    description: 'AI writing tools that help with drafts, editing, and rewriting.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-ai-tools-copy-ai',
      'res-writing-notes-grammarly',
      'res-writing-notes-hemingway-editor',
      'res-ai-tools-notion-ai',
    ],
  },
  {
    id: 'collection-free-video-editing-tools',
    title: 'Free Video Editing Tools',
    description: 'Free tools for editing videos, clips, and social content.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-video-audio-davinci-resolve',
      'res-content-creation-capcut',
      'res-content-creation-descript',
      'res-ai-tools-runway',
    ],
  },
  {
    id: 'collection-free-screen-recording-tools',
    title: 'Free Screen Recording Tools',
    description: 'Free tools for recording your screen, demos, and tutorials.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-content-creation-obs-studio',
      'res-productivity-loom',
      'res-utilities-converters-screenpal',
      'res-utilities-converters-sharex',
    ],
  },
  {
    id: 'collection-free-website-builders',
    title: 'Free Website Builders',
    description: 'Website builders you can use to launch pages and sites without starting from scratch.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-no-code-builders-webflow',
      'res-no-code-builders-wix',
      'res-no-code-builders-carrd',
      'res-design-ui-framer',
    ],
  },
  {
    id: 'collection-free-seo-tools',
    title: 'Free SEO Tools',
    description: 'SEO tools for keyword research, site audits, and search performance.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-marketing-seo-google-search-console',
      'res-marketing-seo-ahrefs',
      'res-marketing-seo-semrush',
      'res-marketing-seo-ubersuggest',
    ],
  },
  {
    id: 'collection-free-analytics-tools',
    title: 'Free Analytics Tools',
    description: 'Analytics tools for tracking website traffic and understanding user behavior.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-marketing-seo-google-analytics',
      'res-marketing-seo-plausible',
      'umami',
      'res-marketing-seo-hotjar',
    ],
  },
  {
    id: 'collection-free-project-management-tools',
    title: 'Free Project Management Tools',
    description: 'Free tools for managing tasks, projects, and team workflows.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-productivity-trello',
      'res-productivity-asana',
      'res-productivity-clickup',
      'res-productivity-notion',
    ],
  },
  {
    id: 'collection-free-image-optimization-tools',
    title: 'Free Image Optimization Tools',
    description: 'Tools for compressing, resizing, and optimizing images for the web.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-utilities-converters-squoosh',
      'res-utilities-converters-tinypng',
      'res-utilities-converters-remove-bg',
      'res-utilities-converters-freeconvert',
    ],
  },
  {
    id: 'collection-free-design-assets',
    title: 'Free Design Assets',
    description: 'Free photos, illustrations, and design assets for creative projects.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'stock-unsplash',
      'stock-pexels',
      'res-free-assets-undraw',
      'res-free-assets-google-fonts',
    ],
  },
  {
    id: 'collection-free-icon-libraries',
    title: 'Free Icon Libraries',
    description: 'Free icon sets for web, app, and product design.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-free-assets-lucide',
      'res-free-assets-heroicons',
      'res-free-assets-tabler-icons',
      'res-free-assets-feather-icons',
    ],
  },
  {
    id: 'collection-free-learning-platforms',
    title: 'Free Learning Platforms',
    description: 'Free platforms for learning coding, tech, and other skills online.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'learn-khan-academy',
      'learn-freecodecamp',
      'res-learning-courses-coursera',
      'res-learning-courses-edx',
    ],
  },
  {
    id: 'collection-free-ai-tools-for-students',
    title: 'Free AI Tools for Students',
    description: 'AI tools that can help students research, study, and write more efficiently.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-ai-tools-chatgpt',
      'res-ai-tools-notebooklm',
      'res-ai-tools-perplexity',
      'res-student-resources-grammarly',
    ],
  },
  {
    id: 'collection-free-no-code-builders',
    title: 'Best Free No-Code Builders',
    description: 'No-code tools for building websites, apps, and landing pages.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-no-code-builders-webflow',
      'res-no-code-builders-wix',
      'res-no-code-builders-bubble',
      'res-no-code-builders-carrd',
    ],
  },
  {
    id: 'collection-free-email-marketing-tools',
    title: 'Free Email Marketing Tools',
    description: 'Email tools for newsletters, campaigns, and audience communication.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-marketing-seo-mailchimp',
      'res-marketing-seo-convertkit',
      'res-marketing-seo-buffer',
      'resend',
    ],
  },
  {
    id: 'collection-free-privacy-security-tools',
    title: 'Free Privacy & Security Tools',
    description: 'Free tools to improve online privacy, security, and account safety.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-cybersecurity-privacy-bitwarden',
      'res-cybersecurity-privacy-proton-mail',
      'res-cybersecurity-privacy-have-i-been-pwned',
      'res-cybersecurity-privacy-privacy-badger',
    ],
  },
  {
    id: 'collection-free-devops-tools',
    title: 'Free DevOps & Deployment Tools',
    description: 'Tools for deploying, managing, and running apps and infrastructure.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-developer-tools-docker',
      'res-developer-tools-coolify',
      'res-developer-tools-portainer-community-edition',
      'hosting-cloudflare-workers',
    ],
  },
  {
    id: 'collection-free-browser-utilities',
    title: 'Free Browser Utilities',
    description: 'Useful browser tools and utilities for everyday work and privacy.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-utilities-converters-dark-reader',
      'res-cybersecurity-privacy-privacy-badger',
      'res-utilities-converters-sharex',
      'res-utilities-converters-lightshot',
    ],
  },
  {
    id: 'collection-free-tools-for-creators',
    title: 'Free Tools for Creators',
    description: 'Free tools for creating content, visuals, and social media posts.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-content-creation-canva',
      'res-content-creation-capcut',
      'res-content-creation-unsplash',
      'res-content-creation-remove-bg',
    ],
  },
  {
    id: 'collection-free-tools-for-startups',
    title: 'Free Tools for Startups',
    description: 'Useful free tools for launching, building, and running an early-stage startup.',
    featured: 0,
    status: 'published',
    resourceIds: [
      'res-startup-business-notion',
      'res-startup-business-slack',
      'res-developer-tools-vercel',
      'res-no-code-builders-webflow',
    ],
  },
];

async function run() {
  await initDb();
  let upserted = 0;
  let linked = 0;
  const missing = [];

  for (const c of collections) {
    await query(
      `INSERT INTO collections (id, title, description, image, featured, status)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description), image=VALUES(image), featured=VALUES(featured), status=VALUES(status)`,
      [c.id, c.title, c.description, null, c.featured ? 1 : 0, c.status]
    );
    upserted++;

    await query('DELETE FROM collection_resources WHERE collection_id = ?', [c.id]);
    for (let i = 0; i < c.resourceIds.length; i++) {
      const rid = c.resourceIds[i];
      const exists = await query('SELECT id FROM resources WHERE id = ? LIMIT 1', [rid]);
      if (!exists.rows.length) {
        missing.push(`${c.id}:${rid}`);
        continue;
      }
      await query(
        'INSERT INTO collection_resources (collection_id, resource_id, sort_order) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE sort_order=VALUES(sort_order)',
        [c.id, rid, i + 1]
      );
      linked++;
    }
  }

  console.log(JSON.stringify({ ok: true, upserted, linked, missing, total: collections.length }));
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
