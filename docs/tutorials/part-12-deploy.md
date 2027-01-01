# Tutorial 12 — Deploy: GitHub → Vercel → Neon → Clerk, and operating a $0 school

*Part 12 of 12. From repo to live school, and the small ops story after.*

## The staging order that worked

Deploy in four stages, each independently valuable:

1. **Vercel with zero env vars** — the site is live in guest mode. Every static page works;
   progress lives per-browser. This stage exists to decouple "is the app deployed" from
   "are the services wired".
2. **+ Neon** — `DATABASE_URL` (pooled string) upgrades writes to persistence.
3. **+ Clerk** — accounts, sign-in, merge, leaderboard identity.
4. **+ Domain** — `NEXT_PUBLIC_SITE_URL` fixes absolute URLs in sitemap/robots.

Each stage is a redeploy with one env var; each upgrade is visible in the UI (`/api/stats`
reports its store; the header switches from guest chip to account chip).

## Why static-first made the free tier easy

~90 of ~95 routes prerender at build: the CDN serves learners, and the five API routes are
tiny zod-validated handlers. Vercel Hobby limits (bandwidth, function invocations) are far
from a school's realistic load; Neon's free tier holds five small tables; Clerk's free
tier counts monthly actives, and session resolution is the only auth work. The cost model
scales with *learners who return*, which is the metric worth scaling with.

## The verify checklist (per stage)

- Stage 1: probe `/`, `/learn/r-lifecycle`, `/api/stats` (200, `"store":"demo"`).
- Stage 2: `db:push` locally → complete a lesson signed-in → row in `lesson_progress`;
  `/api/stats` says `"neon"`.
- Stage 3: guest progress → sign in → XP jumps once; second browser sees the same progress.
- Stage 4: `/sitemap.xml` shows the new domain; submit to Search Console if you care.

The full troubleshooting table lives in [DEPLOYMENT.md](../DEPLOYMENT.md); the three
gotchas worth reprinting: pooled vs direct Neon strings (pooled for the app, direct for
`db:push`), pk/sk must come from the same Clerk application, and the merge flag is
per-browser by design.

## Operating rhythm after launch

- **Content updates**: PR → CI (validate/typecheck/build) → merge → Vercel redeploys.
  Slugs immutable; additions over renames.
- **Watch**: `/api/stats` (growth), Neon usage (≈ nothing), Clerk MAU (≈ nothing), CI
  status (the real health signal).
- **Backups**: content is git; state is five tables — a nightly `pg_dump` script or Neon's
  branch snapshots cover it when the school grows past "expendable".

## Lessons the build taught (honest list)

1. **Env-var reality beats env-var theory**: a sandbox exported a `file:` URL as
   `DATABASE_URL`, which turned "missing DB" into "500 at first query" until `tryDb` grew
   scheme validation and `dbOr` grew runtime fallback. Assume environment lies.
2. **Type-level literal unions leak**: `"store":"neon" as const` vs `"demo" as const`
   produced type mismatches inside `dbOr` generics — widening the union at the boundary
   fixed it. Keep shared-shape types explicit.
3. **Client pages can't export `metadata`** — the arena and leaderboard needed the
   page/component split. Small cost, standard pattern.
4. **Next 16 specifics**: params are Promises; no `eslint` key in config; middleware
   registers as proxy; Clerk v7's `clerkMiddleware` returns a Next middleware whose second
   argument must be forwarded.
5. **The validator pays for itself immediately**: its first run caught two catalog-citation
   bugs and the XP drift — before any learner could.

## Forking the school

The repo is deliberately self-contained: content (`src/content`), engine (`hooks`/`lib`),
schema (`db`), gates (`scripts`), docs (this tree). A fork with your own curriculum:

1. Rewrite `src/content` against the same types (keep the validator; it's the teaching).
2. Rebrand: colors in `globals.css`, wordmark in `logo.tsx`, track names in `tracks.ts`.
3. Deploy per this tutorial. The book and workbook (docx, in `docs/book/`) document the
   same build story in long form if you want the full narrative.

## Where to go next (v2 ideas, in the PRD's order)

Instructor dashboards (cohort progress), kata review queues, casebook submissions with
provenance review, scheduled flashcards, arena duels. The schema and gates were built so
none of these require breaking v1's invariants.

— End of the series. The loop is yours to run: hypothesize → simulate → inspect →
engineer → retest. It works on schools too.
