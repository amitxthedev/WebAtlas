import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import resourceRoutes from './routes/resources.js';
import categoryRoutes from './routes/categories.js';
import collectionRoutes from './routes/collections.js';
import submissionRoutes from './routes/submissions.js';
import analyticsRoutes from './routes/analytics.js';
import adminRoutes from './routes/admin.js';
import settingsRoutes from './routes/settings.js';
import geoMonitoringRoutes from './routes/geoMonitoring.js';
import blogRoutes from './routes/blog.js';
import adminBlogRoutes from './routes/adminBlogs.js';
import contributorsRoutes from './routes/contributors.js';
import aiSkillsRoutes from './routes/aiSkills.js';
import marketingRoutes from './routes/marketing.js';
import { dbHealth } from './db/pool.js';
import { createRateLimit } from './middleware/rateLimit.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Load server/.env regardless of process cwd (VPS/start from repo root).
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

export const app = express();
const clientDist = path.resolve(__dirname, '../../dist');
const isProd = process.env.NODE_ENV === 'production';

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: { policy: 'same-site' },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
}));
app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map((s) => s.trim()).filter(Boolean) : isProd ? false : true, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan(isProd ? 'combined' : 'dev'));
app.use('/api/', createRateLimit({ windowMs: 60_000, max: 120, keyPrefix: 'api' }));
app.use('/api/auth', createRateLimit({ windowMs: 15 * 60_000, max: 30, keyPrefix: 'auth', message: 'Too many auth attempts, please try again later.' }));

app.get('/api/health', async (_req, res) => {
  try {
    const db = await dbHealth();
    res.json({ ok: true, service: 'webatlas-api', db });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/collections', collectionRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/geo-monitoring', geoMonitoringRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/admin/blogs', adminBlogRoutes);
app.use('/api/admin/marketing', marketingRoutes);
app.use('/api/contributors', contributorsRoutes);
app.use('/api/ai-skills', aiSkillsRoutes);

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found', path: req.path }));

if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  app.use((req, res) => res.status(404).json({ error: 'Not found', path: req.path }));
}

app.use((err, _req, res, _next) => {
  const status = err.status || (err.type === 'entity.parse.failed' ? 400 : 500);
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) console.error(err);
  else if (status >= 500) console.error(err.message || err);

  let message = err.message || 'Internal server error';
  if (status === 400 && err.type === 'entity.parse.failed') message = 'Invalid JSON body';
  if (isProd && status >= 500) message = 'Internal server error';
  res.status(status).json({ error: message });
});
