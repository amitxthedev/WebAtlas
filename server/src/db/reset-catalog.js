import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { pool } from './pool.js';

const tables = ['collection_resources', 'saved_resources', 'click_events', 'collections', 'resources', 'categories'];

try {
  for (const table of tables) {
    await pool.query('DELETE FROM ??', [table]);
  }
  console.log(`Cleared ${tables.length} catalog tables.`);
  await pool.end();
} catch (err) {
  console.error(err);
  process.exit(1);
}

const here = fileURLToPath(new URL('.', import.meta.url));
for (const script of ['init.js', 'seed-full-catalog.js']) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url))], {
    cwd: here,
    stdio: 'inherit',
  });
  if (result.status !== 0) process.exit(result.status || 1);
}

