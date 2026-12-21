import dotenv from 'dotenv';
import { pool, query } from './pool.js';
import { initDb } from './init.js';

dotenv.config();

function domainOf(url = '') {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

const categories = [
  { id: 'free-templates', name: 'Free Templates', slug: 'free-templates', icon: 'LayoutTemplate', visible: 1, sort_order: 22 },
  { id: 'free-learning-resources', name: 'Free Learning Resources', slug: 'free-learning-resources', icon: 'BookOpen', visible: 1, sort_order: 23 },
  { id: 'free-stock-resources', name: 'Free Stock Resources', slug: 'free-stock-resources', icon: 'Image', visible: 1, sort_order: 24 },
];

function R(id, name, url, category_id, category_label, description, tags, pricing = 'Free', pricingDetail = 'Free to use (check license/terms)') {
  return {
    id,
    name,
    url,
    domain: domainOf(url),
    category_id,
    category_label,
    type: 'Website',
    pricing,
    pricing_detail: pricingDetail,
    description,
    long_description: description,
    tags,
    status: 'published',
  };
}

const resources = [
  // Free Templates (10)
  R('tpl-notion-templates', 'Notion Templates Gallery', 'https://www.notion.so/templates', 'free-templates', 'Free Templates', 'Official Notion template gallery for work, study, projects, and personal planning.', ['templates', 'notion', 'productivity']),
  R('tpl-canva-templates', 'Canva Templates', 'https://www.canva.com/templates/', 'free-templates', 'Free Templates', 'Editable templates for social posts, presentations, documents, and more. Many templates are free to use.', ['templates', 'canva', 'design'], 'Freemium', 'Free plan available; some templates/assets are Pro'),
  R('tpl-figma-community', 'Figma Community', 'https://www.figma.com/community', 'free-templates', 'Free Templates', 'Community-made Figma templates, UI kits, wireframes, and design files.', ['templates', 'figma', 'ui', 'design'], 'Freemium', 'Many free files; some paid'),
  R('tpl-google-docs-templates', 'Google Docs Template Gallery', 'https://docs.google.com/document/u/0/?ftv=1', 'free-templates', 'Free Templates', 'Built-in Google Docs template gallery for resumes, letters, reports, and project docs.', ['templates', 'google-docs', 'documents']),
  R('tpl-slidesgo', 'Slidesgo', 'https://slidesgo.com/', 'free-templates', 'Free Templates', 'Presentation templates for Google Slides and PowerPoint across many topics.', ['templates', 'slides', 'presentations'], 'Freemium', 'Free templates available with attribution rules'),
  R('tpl-html5up', 'HTML5 UP', 'https://html5up.net/', 'free-templates', 'Free Templates', 'Responsive HTML5 and CSS3 site templates that are free to use under the Creative Commons license.', ['templates', 'html', 'css', 'web']),
  R('tpl-start-bootstrap', 'Start Bootstrap', 'https://startbootstrap.com/', 'free-templates', 'Free Templates', 'Free Bootstrap themes, templates, and UI kits for websites and apps.', ['templates', 'bootstrap', 'web'], 'Freemium', 'Free and premium themes available'),
  R('tpl-bootstrapmade', 'BootstrapMade', 'https://bootstrapmade.com/', 'free-templates', 'Free Templates', 'Bootstrap website templates for business, portfolio, and landing pages.', ['templates', 'bootstrap', 'web'], 'Freemium', 'Free templates available; pro versions sold separately'),
  R('tpl-colorlib-templates', 'Colorlib Templates', 'https://colorlib.com/wp/templates/', 'free-templates', 'Free Templates', 'Website templates for many niches, including free HTML and Bootstrap options.', ['templates', 'website', 'bootstrap'], 'Freemium', 'Free and premium templates available'),
  R('tpl-latextemplates', 'LaTeX Templates', 'https://www.latextemplates.com/', 'free-templates', 'Free Templates', 'Free LaTeX templates for resumes, CVs, academic papers, reports, and presentations.', ['templates', 'latex', 'academic', 'resume']),

  // Free Learning Resources (10)
  R('learn-freecodecamp', 'freeCodeCamp', 'https://www.freecodecamp.org/', 'free-learning-resources', 'Free Learning Resources', 'Free coding curriculum with lessons, projects, and certifications.', ['learning', 'coding', 'programming']),
  R('learn-khan-academy', 'Khan Academy', 'https://www.khanacademy.org/', 'free-learning-resources', 'Free Learning Resources', 'Free lessons and practice across math, science, computing, economics, and more.', ['learning', 'courses', 'education']),
  R('learn-mdn-web-docs', 'MDN Web Docs', 'https://developer.mozilla.org/', 'free-learning-resources', 'Free Learning Resources', 'Developer documentation and learning resources for web technologies like HTML, CSS, and JavaScript.', ['learning', 'docs', 'web-dev']),
  R('learn-w3schools', 'W3Schools', 'https://www.w3schools.com/', 'free-learning-resources', 'Free Learning Resources', 'Web development tutorials and references with interactive examples.', ['learning', 'tutorials', 'web-dev'], 'Freemium', 'Core tutorials free; paid certifications/products'),
  R('learn-the-odin-project', 'The Odin Project', 'https://www.theodinproject.com/', 'free-learning-resources', 'Free Learning Resources', 'Open-source full-stack web development curriculum with projects and community support.', ['learning', 'web-dev', 'open-source']),
  R('learn-mit-ocw', 'MIT OpenCourseWare', 'https://ocw.mit.edu/', 'free-learning-resources', 'Free Learning Resources', 'Free course materials from MIT across thousands of subjects.', ['learning', 'courses', 'university']),
  R('learn-cs50', 'CS50', 'https://cs50.harvard.edu/x/', 'free-learning-resources', 'Free Learning Resources', "Harvard's introduction to computer science, available free online.", ['learning', 'computer-science', 'course']),
  R('learn-openlearn', 'OpenLearn', 'https://www.open.edu/openlearn/', 'free-learning-resources', 'Free Learning Resources', 'Free learning resources and courses from The Open University.', ['learning', 'courses', 'education']),
  R('learn-roadmap-sh', 'roadmap.sh', 'https://roadmap.sh/', 'free-learning-resources', 'Free Learning Resources', 'Developer roadmaps, guides, and learning paths for different tech roles and skills.', ['learning', 'developers', 'roadmaps']),
  R('learn-devdocs', 'DevDocs', 'https://devdocs.io/', 'free-learning-resources', 'Free Learning Resources', 'Fast, searchable documentation browser for many developer tools and languages.', ['learning', 'docs', 'developers']),

  // Free Stock Resources (10)
  R('stock-unsplash', 'Unsplash', 'https://unsplash.com/', 'free-stock-resources', 'Free Stock Resources', 'Free high-quality photos contributed by creators around the world.', ['stock', 'photos', 'free']),
  R('stock-pexels', 'Pexels', 'https://www.pexels.com/', 'free-stock-resources', 'Free Stock Resources', 'Free stock photos and videos for personal and commercial use.', ['stock', 'photos', 'videos']),
  R('stock-pixabay', 'Pixabay', 'https://pixabay.com/', 'free-stock-resources', 'Free Stock Resources', 'Free images, videos, music, and sound effects.', ['stock', 'photos', 'videos', 'music']),
  R('stock-mixkit', 'Mixkit', 'https://mixkit.co/', 'free-stock-resources', 'Free Stock Resources', 'Free stock video clips, music tracks, sound effects, and video templates.', ['stock', 'video', 'music', 'templates']),
  R('stock-coverr', 'Coverr', 'https://coverr.co/', 'free-stock-resources', 'Free Stock Resources', 'Free stock videos for websites and creative projects.', ['stock', 'video', 'free']),
  R('stock-wikimedia-commons', 'Wikimedia Commons', 'https://commons.wikimedia.org/', 'free-stock-resources', 'Free Stock Resources', 'Large media repository with images, audio, and video files under free/open licenses (check each file).', ['stock', 'images', 'media', 'open-source']),
  R('stock-freesound', 'Freesound', 'https://freesound.org/', 'free-stock-resources', 'Free Stock Resources', 'Collaborative database of audio snippets, samples, and sound effects (license varies by file).', ['stock', 'audio', 'sound-effects'], 'Free', 'Free to use; license varies per sound'),
  R('stock-burst-shopify', 'Burst', 'https://burst.shopify.com/', 'free-stock-resources', 'Free Stock Resources', 'Free stock photos for websites, marketing, and commerce projects by Shopify.', ['stock', 'photos', 'ecommerce']),
  R('stock-lifeofpix', 'Life of Pix', 'https://www.lifeofpix.com/', 'free-stock-resources', 'Free Stock Resources', 'Free high-resolution photography for personal and commercial use.', ['stock', 'photos', 'free']),
  R('stock-stocksnap', 'StockSnap.io', 'https://stocksnap.io/', 'free-stock-resources', 'Free Stock Resources', 'Free stock photos with easy search and a large collection.', ['stock', 'photos', 'free']),
];

async function run() {
  await initDb();

  for (const c of categories) {
    await query(
      'INSERT INTO categories (id,name,slug,icon,visible,sort_order) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug), icon=VALUES(icon), visible=VALUES(visible), sort_order=VALUES(sort_order)',
      [c.id, c.name, c.slug, c.icon, c.visible, c.sort_order]
    );
  }

  let inserted = 0;
  let updated = 0;
  for (const r of resources) {
    const ex = await query('SELECT id FROM resources WHERE id=? LIMIT 1', [r.id]);
    const tagsJson = JSON.stringify(r.tags);
    if (ex.rows.length) {
      await query(
        'UPDATE resources SET name=?, domain=?, url=?, category_id=?, category_label=?, type=?, pricing=?, pricing_detail=?, description=?, long_description=?, tags=?, status=?, updated_at=NOW() WHERE id=?',
        [r.name, r.domain, r.url, r.category_id, r.category_label, r.type, r.pricing, r.pricing_detail, r.description, r.long_description, tagsJson, r.status, r.id]
      );
      updated++;
    } else {
      await query(
        'INSERT INTO resources (id,name,domain,url,category_id,category_label,type,pricing,pricing_detail,description,long_description,logo,preview,tags,is_new,featured,status,date_label) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
        [r.id, r.name, r.domain, r.url, r.category_id, r.category_label, r.type, r.pricing, r.pricing_detail, r.description, r.long_description, null, null, tagsJson, 0, 0, r.status, null]
      );
      inserted++;
    }
  }

  console.log(JSON.stringify({ ok: true, categories: categories.length, inserted, updated, total: resources.length }));
  await pool.end();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
