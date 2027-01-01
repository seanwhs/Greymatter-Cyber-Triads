# Tutorial 08 — Server truth: Neon, Drizzle, and the idempotent XP ledger

*Part 8 of 12. The state layer, built to survive replays.*

## The schema is the invariant

Five tables (`db/schema.ts`):

```ts
users             id, clerk_user_id (unique), handle, email, timestamps
lesson_progress   user_id, lesson_slug, track, stage      UNIQUE(user_id, lesson_slug)
quiz_attempts     user_id, topic, mode, score, total, xp_awarded
kata_submissions  user_id, kata_slug, artifacts, approved, xp_awarded
                                                        UNIQUE(user_id, kata_slug)
field_notes       user_id, kata_slug, note
```

The two unique constraints ARE the idempotency design. Everything else — the `xp_awarded`
columns on event rows, the derived-on-read XP — follows from refusing to store an XP total
anywhere.

## No XP column, by design

XP is a fold over events:

```
xp(user) = 15 × |lesson_progress|
         + Σ quiz_attempts.xp_awarded
         + Σ kata_submissions.xp_awarded
```

The leaderboard computes this in one pass over (≤500 users × events). Storing a total
would invite drift from the identity the program promises — and the validate gate checks
that identity arithmetically, so the two can't silently diverge. Events record what they
contributed (`xp_awarded`), which makes audits trivial: "where did this user's XP come
from?" is a SELECT, not an investigation.

## The award functions

Three shapes, each idempotent by mechanism:

```ts
// Lesson: INSERT … ON CONFLICT DO NOTHING RETURNING
const inserted = await db.insert(lessonProgress)
  .values({ userId, lessonSlug: slug, track, stage })
  .onConflictDoNothing({ target: [userId, lessonSlug] })
  .returning();
return { first: inserted.length > 0, xpAwarded: first ? 15 : 0 };

// Quiz: insert always; XP only if no prior passing run for the topic
const passedBefore = prior.some(r => r.total > 0 && r.score/r.total >= 0.8);
if (!passedBefore) xpAwarded = 10;

// Kata: upsert; XP only on the transition to approved
const newlyApproved = approved && !row.approved;
```

Replay any request — or replay the whole guest merge — and totals converge. The API cycle
test in the docs (complete → +15, replay → +0) is the behavioral proof; the validate gate
is the arithmetic proof (Triad Master = 1650 = max).

## Input validation: facts in, awards out

Every route zod-parses its body, then validates *against content*:

- `POST /api/progress` — slug must exist in `lessonBySlug` (else 404).
- `POST /api/quiz` — topic must exist for lesson mode; score ≤ total; mode enum.
- `POST /api/kata` — artifact IDs filtered against the kata's declared deliverables; the
  server recomputes `approved` from the cleaned set (client can't claim approval with a
  subset of artifacts).

The client never sends XP. This is the anti-forgery design in one sentence (see the
security architecture doc §3 for the residual-risk honesty).

## Identity without webhooks

`upsertUser` runs on every write: resolve Clerk session → `SELECT` by `clerk_user_id` →
`UPDATE last_seen_at` or `INSERT … ON CONFLICT DO NOTHING RETURNING` (with the rare
lost-race `SELECT` again). Self-provisioning kills the sync-webhook failure mode — there
is no "user exists in Clerk but not in the DB" state that matters.

## The `dbOr` pattern: one code path, two backends

```ts
async function dbOr<T>(dbPath: (db: Database) => Promise<T>, demoPath: () => T): Promise<T>
```

Every repo function provides a Neon path and a demo-store path with identical semantics.
`tryDb()` returns null for missing/invalid `DATABASE_URL` (scheme/host validation —
sandboxes and CI export `file:` URLs that would otherwise explode at first query), and
`dbOr` also catches *runtime* DB errors into the fallback. The site 500s neither for
misconfiguration nor for a Neon blip; responses carry `"store"` so the UI can label truth.

The demo store (`lib/store.ts`) mirrors the five-table shape in Maps with the same award
logic. It's the same code shape twice — deliberate duplication in exchange for a zero-env
working school and a test backend.

## Connection strategy

`@neondatabase/serverless` (HTTP driver) + `drizzle-orm/neon-http`: no TCP pool to manage
in serverless; Neon's pooler absorbs bursts. Rule: **only `repo.ts` touches the database**
— pages, components, and routes go through the repository, which keeps the fallback
pattern enforceable in one file.

## Ops notes

- `npm run db:push` (drizzle-kit) creates the schema; `db:seed` is a reachability check.
- Deletion: `DELETE FROM users WHERE …` cascades everything (FKs are ON DELETE CASCADE).
- Scaling: reads are the hot path (dashboard/leaderboard); the leaderboard's bounded
  full-scan is a feature at school scale — swap to a materialized rollup when users ≫ 5k.

**Next:** [Tutorial 09 — Games and judgment drills](part-09-games.md): four games that
train decisions, not trivia.
