import { Pool } from "pg";

const globalForPg = globalThis as unknown as { smallPikinPool?: Pool };

export const db = globalForPg.smallPikinPool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
  max: 5,
});

if (process.env.NODE_ENV !== "production") globalForPg.smallPikinPool = db;
