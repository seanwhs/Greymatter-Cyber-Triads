# Admin Guide — Greymatter Cyber Triads

For whoever operates an instance: env, data, content upkeep, and the small amount of care a
free-tier deployment needs.

## 1. Operating modes

| Mode | When | Behavior |
|---|---|---|
| **Demo** | No/invalid `DATABASE_URL` | Writes land in an in-memory store; resets on restart; UI labels itself |
| **Neon** | Valid pooled `DATABASE_URL` | Progress persists; leaderboard live |
| **Guest-only** | No Clerk keys | Progress in localStorage; no accounts |
| **Accounts** | Clerk configured | Sync + merge + leaderboard identity |

Check current mode: `GET /api/stats` → `"store"` field. The deployment guide covers the
upgrade path between modes.

## 2. Routine care

- **Nothing** needs cron jobs, backups-from-the-app, or patch runs for content — content is
  code and CI is the gatekeeper. Your entire routine is:
  1. Watch CI on content PRs (validate → typecheck → build).
  2. Glance at `GET /api/stats` occasionally (growth, store label).
  3. Neon/Clerk/Vercel email you about quota — all far above a school's typical load.

## 3. Database operations

All state lives in five tables (`users`, `lesson_progress`, `quiz_attempts`,
`kata_submissions`, `field_notes`). SQL you'll actually use:

```sql
-- learners by activity
SELECT handle, count(lp.*) AS lessons, u.created_at
FROM users u LEFT JOIN lesson_progress lp ON lp.user_id = u.id
GROUP BY u.id, handle, u.created_at ORDER BY lessons DESC LIMIT 20;

-- XP audit for one learner (identity: 15L + quiz.xp_awarded + kata.xp_awarded)
SELECT
  (SELECT count(*) FROM lesson_progress WHERE user_id = $1) * 15
  + (SELECT COALESCE(sum(xp_awarded),0) FROM quiz_attempts WHERE user_id = $1)
  + (SELECT COALESCE(sum(xp_awarded),0) FROM kata_submissions WHERE user_id = $1)
  AS xp;

-- delete a learner (cascades everything)
DELETE FROM users WHERE clerk_user_id = '<id>';
```

Schema changes: edit `db/schema.ts` → `npm run db:push`. There are no seed users; identity
provisions on first write.

## 4. Content upkeep

- **Slugs are permanent.** Learner progress references them; add lessons, don't rename.
- New lesson checklist: add to the track file → add ≥5 quiz questions → run
  `npm run validate` (it will tell you exactly what's missing) → PR → CI green → push.
- ATT&CK evolution: when you refresh the catalog, update `attack.ts`, keep the
  version-era note honest, and re-run validate — lesson citations are checked against it.
- Casebook entries: keep the "public reporting" source lines real; the triad readings are
  yours to argue but the facts are citations.

## 5. Content safety policy (operating the curriculum)

The site ships conceptual tradecraft. As the operator:

- Keep it that way: reject PRs adding working exploit/bypass code, product-specific evasion,
  or live-target instructions. The security architecture doc lists the editorial rules.
- The ethics page and RoE lesson are load-bearing; don't soften them.
- If you fork the school for a class, pair katas with instructor review — the checklists
  are honesty-based by design.

## 6. Common requests

| Request | Answer |
|---|---|
| "Reset my progress" | Guest: clear site data in the browser. Account: `DELETE FROM users WHERE clerk_user_id=…` (cascades) |
| "Progress didn't merge" | The merge is one-time per browser (`gm.triads.merged.v1`). Clearing that key re-arms it — idempotent, so safe |
| "Leaderboard shows store:demo" | `DATABASE_URL` missing/invalid on that deployment |
| "A quiz question is wrong" | It's a data fix: `src/content/quiz/*-quiz.ts`, PR + validate gate |
| "Can we add a cohort/instructor mode?" | v2 candidate — the schema already supports reads for it |

## 7. When something breaks

1. `GET /api/stats` — is the API alive? Which store?
2. Vercel logs — `[repo] DB error — falling back to demo store` means Neon rejected a query;
   re-check the pooled URL.
3. CI red on a content PR — the validator's ✗ lines are the checklist.
4. Clerk misbehaving — verify pk/sk come from the same application; middleware is a no-op
   without both keys, so a partially-configured env looks like guest mode.
