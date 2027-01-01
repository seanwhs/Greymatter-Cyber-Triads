# Data Architecture — Greymatter Cyber Triads

**Version:** 1.0

## 1. Two data worlds, one rule

**Content** (lessons, quizzes, katas, games, reference) lives in TypeScript modules and is
never read from a database. **State** (who completed what) lives in Postgres and never
touches content. The boundary is the lesson slug — the only key content and state share.

Why: content wants versioning, diffing, type-checking, and static rendering; state wants
transactions and concurrent access. Mixing them (CMS-style) costs both.

## 2. Content model (`src/content`)

```
types.ts        — single source of structural truth (Lesson, QuizQ, Kata, …)
tracks.ts       — track/stage metadata, XP values, levels
lessons/red|blue|purple.ts — 18 lessons each
lessons.ts      — registry + lookup maps
quiz/red|blue|purple-quiz.ts + quiz.ts — 270 + 30 questions
games.ts        — duel/signal/chain/golf data
attack.ts       — 14 tactics, ~140 techniques with telemetry notes
glossary.ts · casebook.ts · katas.ts · paths.ts · badges.ts
```

Rules enforced by `scripts/validate.ts`:

- unique slugs; 18 lessons per track; 6 stages × 3 lessons per track;
- every lesson: sections, objectives, ≥2 cross-triad views, lab, related links resolve;
- every quiz question: ≥3 options, in-range answer, explanation; ≥5 per lesson;
- XP identity arithmetic: Triad Master min = 54×15 + 54×10 + 12×25 = 1650;
- kata deliverable IDs unique; path step refs resolve; game data shapes valid.

The gate runs before build in CI, so a broken edit fails the pipeline, not a learner's page.

## 3. State model (`db/schema.ts`)

```
users            id, clerk_user_id (unique), handle, email, created_at, last_seen_at
lesson_progress  user_id, lesson_slug, track, stage, completed_at
                 UNIQUE(user_id, lesson_slug)   ← idempotency backbone
quiz_attempts    user_id, topic, mode, score, total, xp_awarded, created_at
kata_submissions user_id, kata_slug, artifacts(jsonb), approved, xp_awarded
                 UNIQUE(user_id, kata_slug)     ← first-approval awarding
field_notes      user_id, kata_slug, note, created_at
```

Design notes:

- **No XP column anywhere.** XP is a derived aggregate: `Σ15·lessons + Σ quiz.xp_awarded +
  Σ kata.xp_awarded`. Denormalizing it would invite drift from the identity the program
  promises; deriving on read is cheap at school scale.
- **`xp_awarded` on events, not people** — it records what this event contributed, making
  the leaderboard a pure fold and audits trivial.
- **`lesson_progress.track/stage`** are denormalized copies (fast per-track counts) that
  also make a corrupted content/state pair visible in queries.
- **artifacts as jsonb** — kata checklist state is display evidence, not query material.
  If v2 adds grading workflows, promote it to rows.

## 4. Provisioning

Users self-provision: every write route resolves the Clerk session (or demo identity),
then `upsertUser` — no webhook, no signup flow to break. `clerk_user_id` is the stable
join key; `handle` is editable display data.

Migration path: `npm run db:push` (drizzle-kit) from any machine with `DATABASE_URL`; the
schema is five tables — CI's optional DB smoke just verifies reachability.

## 5. Guest data and the merge

Guest progress mirrors into `localStorage`:

```
gm.triads.progress.v1   { completedLessons[], passedQuizTopics[], approvedKatas[], arenaCorrect }
gm.triads.merged.v1     one-time merge flag
gm.triads.kata.<slug>   per-kata checklist state
```

On first sign-in the client POSTs the mirror to `/api/progress/merge`, which replays each
fact through the same idempotent award functions — union for lessons (ON CONFLICT), max
for quizzes (first-pass check), union for katas (first-approval check). The flag prevents
re-merges; the idempotency makes even an accidental double-merge harmless.

## 6. Demo store

`src/lib/store.ts` mirrors the five-table shape in Maps with identical award semantics.
It exists so the site is fully functional with zero services and so API tests run without
provisioning. It is explicitly non-durable; responses carry `"store":"demo"` so the UI can
say so. The same fallback also catches runtime DB failures via `dbOr`.

## 7. Connection strategy

- Driver: `@neondatabase/serverless` (HTTP) + `drizzle-orm/neon-http` — no connection
  pooling to manage in serverless; Neon's pooler handles burst.
- `tryDb()` validates the URL (postgres scheme, host, db) before constructing — sandboxes
  and CI sometimes export non-Postgres `DATABASE_URL`s that would otherwise explode at
  first query.
- All DB access goes through `repo.ts`. No page, component, or route builds SQL directly.

## 8. Retention & privacy

State tables hold: slugs, scores, XP events, kata checklist booleans, optional notes.
No free-text profile data beyond handle/email (from Clerk). Field notes are capped at
2000 chars and zod-validated. Deletion path (v2): delete `users` row → cascades to all
state tables (FKs are ON DELETE CASCADE).

## 9. Content versioning

Content changes are git commits; the validate gate is the review checklist. Learner state
references lesson slugs — renaming a slug orphans progress, so slugs are immutable once
shipped (add, don't rename). The catalog labels its ATT&CK era rather than pretending to
track upstream daily.
