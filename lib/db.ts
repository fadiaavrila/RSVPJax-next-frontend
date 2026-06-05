import { Pool } from 'pg';

const globalForPg = global as typeof globalThis & {
  pool: Pool | undefined;
};

const pool =
  globalForPg.pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:
      process.env.NODE_ENV === 'production'
        ? { rejectUnauthorized: false }
        : false,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPg.pool = pool;
}

export default pool;
