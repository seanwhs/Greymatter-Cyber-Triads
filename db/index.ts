import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "./schema";

/**
 * Returns a Drizzle client bound to Neon when DATABASE_URL is a valid
 * Postgres URL, otherwise null — callers fall back to the in-memory demo
 * store so the whole site runs (and builds) with zero external services.
 *
 * Validation guards against sandbox/CI environments that export a
 * non-Postgres DATABASE_URL (e.g. file: URLs), which would otherwise fail
 * at first query instead of cleanly falling back.
 */
export function tryDb() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "postgres:" && parsed.protocol !== "postgresql:") return null;
    if (!parsed.hostname || !parsed.pathname || parsed.pathname === "/") return null;
    const sql = neon(url);
    return drizzle(sql, { schema });
  } catch {
    return null;
  }
}

export type Db = ReturnType<typeof tryDb>;
export type Database = NonNullable<Db>;
export { schema };
