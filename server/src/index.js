import { app } from './app.js';
import { initDb } from './db/init.js';

const port = process.env.PORT || 5000;
const host = process.env.HOST || '0.0.0.0';

async function start() {
  try {
    await initDb();
    console.log('DB ready');
  } catch (err) {
    console.error('DB init failed (server will still start):', err.message);
  }
  app.listen(port, host, () => console.log(`WebAtlas API running on http://${host}:${port}`));
}

start();
