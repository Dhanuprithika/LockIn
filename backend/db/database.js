const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
require('dotenv').config();

const connectionString = process.env.DATABASE_URL;

const isSupabaseOrNeon =
  connectionString &&
  (connectionString.includes('supabase') || connectionString.includes('neon'));

const poolConfig = connectionString ? { connectionString } : {};

if (connectionString && (isSupabaseOrNeon || process.env.NODE_ENV === 'production')) {
  poolConfig.ssl = { rejectUnauthorized: false };
}

const pool = connectionString ? new Pool(poolConfig) : null;

async function initDB() {
  if (!connectionString || !pool) {
    console.error('Database connection error: DATABASE_URL is not set.');
    return;
  }

  try {
    const client = await pool.connect();
    try {
      await client.query(`
        CREATE TABLE IF NOT EXISTS students (
          id TEXT PRIMARY KEY,
          name TEXT,
          state_json JSONB,
          created_at TIMESTAMPTZ DEFAULT now(),
          updated_at TIMESTAMPTZ DEFAULT now()
        );
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS assessments (
          id SERIAL PRIMARY KEY,
          student_id TEXT REFERENCES students(id) ON DELETE CASCADE,
          type TEXT,
          scores_json JSONB,
          asked_questions_json JSONB,
          created_at TIMESTAMPTZ DEFAULT now()
        );
      `);

      console.log('Database connected');
    } finally {
      client.release();
    }
  } catch (err) {
    // Log error message only (never print the connection URL or passwords)
    console.error('Database connection error:', err.message || err);
  }
}

module.exports = {
  pool,
  initDB
};
