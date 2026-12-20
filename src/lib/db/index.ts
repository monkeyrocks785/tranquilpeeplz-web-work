import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

/**
 * Postgres connection for the Aiven DATABASE_URL in .env.
 *
 * The pooled client is used everywhere except Vercel serverless functions,
 * where a long-lived pool can exhaust connections — there we use the
 * unpooled DATABASE_URL_UNPOOLED if it is set.
 */
const dbUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error(
    "DATABASE_URL is missing. Copy .env.example to .env and fill it in.",
  );
}

const globalForDb = globalThis as unknown as {
  __pgPool?: Pool;
  __db?: ReturnType<typeof drizzle<typeof schema>>;
};

function createPool(connectionString: string) {
  return new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
    // Aiven requires TLS; `?sslmode=require` in the URL handles it.
    ssl: connectionString.includes("sslmode=require")
      ? { rejectUnauthorized: false }
      : undefined,
  });
}

/* Reuse the pool across HMR reloads in dev. */
const pool = globalForDb.__pgPool ?? createPool(dbUrl);
if (process.env.NODE_ENV !== "production") globalForDb.__pgPool = pool;

export const db = globalForDb.__db ?? drizzle(pool, { schema });
if (process.env.NODE_ENV !== "production") globalForDb.__db = db;

export { pool };
export type Db = typeof db;
