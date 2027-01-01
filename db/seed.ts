/**
 * Seed script — verifies the database is reachable and provisions nothing
 * destructive: users self-provision on first API write, so seeding is
 * optional. Useful for validating a fresh Neon connection:
 *   npm run db:seed
 */
import { tryDb } from "../db";
import { sql } from "drizzle-orm";

async function main() {
  const db = tryDb();
  if (!db) {
    console.error("✗ DATABASE_URL not set or invalid — cannot reach Neon.");
    console.error("  Set DATABASE_URL (pooled connection string) and re-run, or run without a DB (demo mode).");
    process.exit(1);
  }
  const result = await db.execute(sql`select 1 as ok`);
  console.log("✓ Database reachable:", result);
  console.log("✓ Schema expected (run `npm run db:push` first if you haven't).");
  console.log("✓ Users self-provision on first write — no seed data required.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("✗ Seed failed:", err.message);
    process.exit(1);
  });
