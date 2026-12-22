import { pathToFileURL } from 'url';
import { pool } from './pool.js';

const statements = [
`CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  google_id VARCHAR(255) UNIQUE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  avatar_url TEXT,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  status ENUM('active','disabled') NOT NULL DEFAULT 'active',
  last_login_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(100) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  icon VARCHAR(100),
  visible TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS resources (
  id VARCHAR(150) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  domain VARCHAR(255),
  url TEXT NOT NULL,
  category_id VARCHAR(100),
  category_label VARCHAR(255),
  type VARCHAR(100) NOT NULL DEFAULT 'Website',
  pricing VARCHAR(100) NOT NULL DEFAULT 'Free',
  pricing_detail VARCHAR(255),
  description TEXT,
  long_description TEXT,
  logo TEXT,
  preview TEXT,
  tags JSON,
  is_new TINYINT(1) NOT NULL DEFAULT 0,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  status ENUM('published','draft') NOT NULL DEFAULT 'published',
  date_label VARCHAR(50),
  published_at DATETIME NULL,
  problems JSON,
  notes JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_resources_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
)`,
`CREATE TABLE IF NOT EXISTS collections (
  id VARCHAR(150) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image TEXT,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  status ENUM('published','draft') NOT NULL DEFAULT 'published',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS collection_resources (
  collection_id VARCHAR(150) NOT NULL,
  resource_id VARCHAR(150) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (collection_id, resource_id),
  CONSTRAINT fk_cr_collection FOREIGN KEY (collection_id) REFERENCES collections(id) ON DELETE CASCADE,
  CONSTRAINT fk_cr_resource FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE
)`,
`CREATE TABLE IF NOT EXISTS submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  domain VARCHAR(255),
  category VARCHAR(255),
  submitted_by VARCHAR(255),
  email VARCHAR(255),
  note TEXT,
  status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS click_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resource_id VARCHAR(150),
  resource_name VARCHAR(255),
  event_type VARCHAR(100) NOT NULL,
  source_page VARCHAR(255),
  meta JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS search_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  query VARCHAR(500) NOT NULL,
  results_count INT NOT NULL DEFAULT 0,
  source_page VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS saved_resources (
  user_id INT NOT NULL,
  resource_id VARCHAR(150) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, resource_id),
  CONSTRAINT fk_sr_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_sr_resource FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE
)`,
"CREATE TABLE IF NOT EXISTS settings (\n  `key` VARCHAR(100) PRIMARY KEY,\n  value_json JSON,\n  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP\n)",
`CREATE TABLE IF NOT EXISTS geo_mentions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  search_query VARCHAR(500) NOT NULL,
  ai_platform VARCHAR(100) NOT NULL,
  webatlas_mentioned TINYINT(1) NOT NULL DEFAULT 0,
  citation_url TEXT,
  cited_competitor VARCHAR(255),
  landing_page VARCHAR(255),
  notes TEXT,
  checked_at DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS blog_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(255) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content LONGTEXT,
  category VARCHAR(100),
  tags JSON,
  author_name VARCHAR(255),
  author_role VARCHAR(255),
  author_avatar TEXT,
  cover_image TEXT,
  status ENUM('draft','published','scheduled') NOT NULL DEFAULT 'draft',
  featured TINYINT(1) NOT NULL DEFAULT 0,
  read_time VARCHAR(50),
  views INT NOT NULL DEFAULT 0,
  seo_title VARCHAR(255),
  seo_description TEXT,
  published_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS ai_skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(255) NOT NULL UNIQUE,
  skill_name VARCHAR(255) NOT NULL,
  short_description TEXT,
  long_description LONGTEXT,
  official_repo_url TEXT,
  skill_path VARCHAR(500),
  skill_url TEXT,
  skill_md_url TEXT,
  author_org VARCHAR(255),
  license_name VARCHAR(255),
  supported_agents JSON,
  supported_technologies JSON,
  primary_category VARCHAR(255),
  secondary_categories JSON,
  tags JSON,
  install_instructions LONGTEXT,
  usage_examples LONGTEXT,
  last_repo_update_at DATETIME NULL,
  github_stars INT NULL,
  source_type ENUM('official','community','awesome_list','marketplace') NOT NULL DEFAULT 'community',
  verification_status ENUM('pending_review','source_checked','license_verified','verified','rejected') NOT NULL DEFAULT 'pending_review',
  security_notes TEXT,
  research_date DATE NULL,
  last_verified_at DATE NULL,
  status ENUM('draft','pending_review','published','rejected') NOT NULL DEFAULT 'pending_review',
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS ai_skill_sources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  skill_id INT NOT NULL,
  source_url TEXT,
  source_repo VARCHAR(500),
  source_kind VARCHAR(100),
  discovered_at DATE NULL,
  notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_skill_source FOREIGN KEY (skill_id) REFERENCES ai_skills(id) ON DELETE CASCADE
)`,
`CREATE TABLE IF NOT EXISTS marketing_platforms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  platform_type VARCHAR(100) NOT NULL,
  is_free TINYINT(1) NOT NULL DEFAULT 1,
  submission_requirements TEXT,
  relevance VARCHAR(50) NOT NULL DEFAULT 'medium',
  submission_instructions TEXT,
  allows_promotional_links TINYINT(1) NOT NULL DEFAULT 0,
  verification_status VARCHAR(50) NOT NULL DEFAULT 'needs_review',
  notes TEXT,
  last_checked_at DATE NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_marketing_platform_name (name)
)`,
`CREATE TABLE IF NOT EXISTS marketing_content (
  id INT AUTO_INCREMENT PRIMARY KEY,
  platform_id INT NULL,
  platform_name VARCHAR(255),
  channel VARCHAR(100) NOT NULL,
  title VARCHAR(255),
  body LONGTEXT NOT NULL,
  target_audience VARCHAR(255),
  status VARCHAR(50) NOT NULL DEFAULT 'draft',
  notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_marketing_content_platform FOREIGN KEY (platform_id) REFERENCES marketing_platforms(id) ON DELETE SET NULL
)`,
`CREATE TABLE IF NOT EXISTS marketing_queue (
  id INT AUTO_INCREMENT PRIMARY KEY,
  content_id INT NULL,
  platform_id INT NULL,
  platform_name VARCHAR(255),
  campaign_name VARCHAR(255),
  status VARCHAR(50) NOT NULL DEFAULT 'queued',
  scheduled_for DATETIME NULL,
  published_at DATETIME NULL,
  published_url TEXT,
  result_notes TEXT,
  created_by VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_marketing_queue_content FOREIGN KEY (content_id) REFERENCES marketing_content(id) ON DELETE SET NULL,
  CONSTRAINT fk_marketing_queue_platform FOREIGN KEY (platform_id) REFERENCES marketing_platforms(id) ON DELETE SET NULL
)`,
`CREATE TABLE IF NOT EXISTS marketing_seo (
  id INT AUTO_INCREMENT PRIMARY KEY,
  keyword VARCHAR(255) NOT NULL,
  intent VARCHAR(100),
  difficulty VARCHAR(50) DEFAULT 'low',
  opportunity_score INT DEFAULT 0,
  target_page VARCHAR(255),
  recommended_action TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'idea',
  notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)`,
`CREATE TABLE IF NOT EXISTS marketing_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_type VARCHAR(100) NOT NULL,
  source VARCHAR(255),
  medium VARCHAR(255),
  campaign VARCHAR(255),
  landing_page VARCHAR(500),
  referrer TEXT,
  meta JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`
];

async function ensureColumn(table, column, definition) {
  const [rows] = await pool.query(
    'SELECT COUNT(*) AS c FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?',
    [table, column]
  );
  if (!rows[0].c) await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
}

export async function initDb() {
  for (const sql of statements) {
    await pool.query(sql);
  }
  await ensureColumn('resources', 'published_at', 'DATETIME NULL');
  await ensureColumn('resources', 'problems', 'JSON');
  await ensureColumn('resources', 'notes', 'JSON');
  await ensureColumn('resources', 'last_verified_at', 'DATE NULL');
  await ensureColumn('resources', 'verification_status', "VARCHAR(50) NULL DEFAULT 'unverified'");
  await ensureColumn('resources', 'verification_source', 'VARCHAR(255) NULL');
  await ensureColumn('resources', 'official_url_status', 'VARCHAR(50) NULL');
  await ensureColumn('resources', 'pricing_verified', 'TINYINT(1) NULL');
  await ensureColumn('resources', 'free_plan_verified', 'TINYINT(1) NULL');
  await ensureColumn('submissions', 'user_id', 'INT NULL');
  await ensureColumn('submissions', 'approved_at', 'TIMESTAMP NULL');
}

export async function closeDb() {
  await pool.end();
}

export async function dbHealth() {
  const r = await pool.query('SELECT 1 AS ok');
  return r.rows[0];
}
