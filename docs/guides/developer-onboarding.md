# Developer Onboarding — Greymatter Cyber Triads

Your first day, in order. Budget: 45 minutes to a working environment and a merged PR.

## 0. Prerequisites

Node ≥ 20.9 (24 recommended), npm 10+, git. That's all — no Docker, no databases, no
accounts needed to develop.

## 1. Setup (5 minutes)

```bash
git clone https://github.com/<you>/greymatter-cyber-triads.git
cd greymatter-cyber-triads
npm install
npm run dev        # http://localhost:3000 — fully functional with zero env vars
```

Open three tabs: `/` (home), `/learn/r-lifecycle` (a lesson), `/dashboard` (your progress as
a guest). Complete the lesson, pass the quiz, reload — progress persisted locally. That's the
whole product loop.

## 2. Run the gates (2 minutes)

```bash
npm run validate    # content integrity — the gate CI enforces
npm run typecheck   # tsc strict
npm run build       # ~90 static routes, needs no services
```

If any of these fail on `main`, fix that before anything else — CI blocks merges on them.

## 3. The five invariants (memorize these)

1. **Content is code.** Lessons/quizzes/katas/games live in `src/content/**` as typed TS.
   Pages never read a database; the only content/state join key is the lesson slug.
2. **Slugs are immutable.** Learner progress references them. Add lessons; never rename.
3. **The client sends facts, the server derives XP.** No request carries XP; award logic is
   idempotent (`ON CONFLICT` / first-pass / first-approval) and lives in `src/lib/repo.ts`.
4. **Every integration is optional.** No Clerk keys → guest mode. No/invalid `DATABASE_URL`
   → demo store (`dbOr` fallback). The site must always run with zero env vars.
5. **The validate gate is the review checklist.** It enforces XP identity arithmetic, quiz
   coverage, link resolution, cross-triad completeness, and game/kata/path shapes. If your
   change touches content, `npm run validate` is your first feedback loop.

## 4. Where things live

```
src/content/         ← the curriculum (start here for content work)
  types.ts             structural truth — change types here first
  tracks.ts            tracks/stages/levels/XP values
  lessons/{red,blue,purple}.ts
  quiz/{red,blue,purple}-quiz.ts + quiz.ts (index + arena set)
  games.ts · attack.ts · glossary.ts · casebook.ts · katas.ts · paths.ts · badges.ts
src/app/             ← pages + API
  learn/[slug]/        the lesson renderer
  api/{progress,quiz,kata,leaderboard,stats}/   zod-validated routes
  layout.tsx           ClerkShell gate + ProgressProvider
src/components/      shadcn/ui subset + feature islands (quiz, games, kata, tools)
src/hooks/use-progress.tsx   the client progress engine (mirror ⇄ server merge)
src/lib/             repo (dbOr), xp derivation, auth adapter, demo store
db/                  Drizzle schema/client/seed
scripts/validate.ts  the content gate
docs/                everything you're reading
```

## 5. Common tasks, recipes

**Add a lesson** → append to the right `lessons/<track>.ts` (track, stage, ≥2 cross-triad
views, lab, related slugs that exist) → add 5 questions to `quiz/<track>-quiz.ts` →
`npm run validate` → it passes or tells you what's missing.

**Add a quiz question** → same file as its lesson's topic → validate enforces shape.

**Add a page** → server component + content import → no DB reads (invariant #1) → add it to
the sitemap list in `src/app/sitemap.ts`.

**Change XP rules** → `src/lib/xp.ts` (derive) + `src/content/tracks.ts` (levels) +
`scripts/validate.ts` (identity arithmetic) — all three move together or the gate fails.
That's the point.

**Add an API route** → zod schema, `getIdentity()` for auth, `dbOr` for storage, idempotent
award logic if it grants anything.

## 6. Optional: work with services locally

Copy `.env.example` → `.env.local` and fill what you need:

- **Neon**: `DATABASE_URL` (pooled URL) → `npm run db:push` → `npm run db:seed` to verify.
- **Clerk**: publishable + secret keys → restart dev; sign-in buttons appear; merge fires
  on first sign-in.

Without these, everything still runs — that's deliberate, and it's what makes Vercel
preview deploys usable without provisioning.

## 7. Testing & verification

- `npm run validate` — content (fast, run it constantly).
- API cycle (manual): with dev running,
  `curl -X POST localhost:3000/api/progress -d '{"slug":"r-lifecycle"}' -H 'content-type: application/json'`
  twice → second response must be `{first:false, xpAwarded:0}`.
- Build: `npm run build` then `npx next start` and probe routes — CI does the same.

## 8. PR checklist

- [ ] `npm run validate` green · [ ] `npm run typecheck` green · [ ] `npm run build` green
- [ ] No new DB reads on content pages · [ ] New slugs added, not renamed
- [ ] If XP-related: all three touchpoints updated · [ ] If content: ≥2 cross-triad views
- [ ] Docs updated if invariants/structure changed

## 9. Where the docs go deeper

[PRD](../PRD.md) for scope · [SRD](../SRD.md) for behavior contracts ·
[system architecture](../architecture/system-architecture.md) for rendering and the
progress engine · [data architecture](../architecture/data-architecture.md) for schema
rules · [security architecture](../architecture/security-architecture.md) for the threat
model · [tutorials](../tutorials/) for the full build story, part by part.
