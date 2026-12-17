import pkg from 'pg';
const { Pool } = pkg;

// Используйте DATABASE_URL или стандартные переменные окружения PostgreSQL (PG*).
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ?
    { rejectUnauthorized: false } : false
});

export default pool;
