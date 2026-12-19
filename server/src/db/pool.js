import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load server/.env regardless of process cwd (VPS/start from repo root).
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

const url = process.env.MYSQL_URL || process.env.DATABASE_URL;

const base = {
  waitForConnections: true,
  connectionLimit: 10,
  allowPublicKeyRetrieval: true,
};

export const pool = url
  ? mysql.createPool(typeof url === 'string' ? { uri: url, ...base } : { ...url, ...base })
  : mysql.createPool({
      host: process.env.MYSQL_HOST || 'localhost',
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE || 'webatlas',
      ...base,
    });

export async function query(sql, params = []) {
  const [result] = await pool.execute(sql, params);
  if (Array.isArray(result)) return { rows: result, rowCount: result.length, insertId: null };
  return { rows: [], rowCount: result.affectedRows || 0, insertId: result.insertId ?? null, result };
}

export async function dbHealth() {
  const [rows] = await pool.execute('SELECT NOW() AS now');
  return rows[0];
}
