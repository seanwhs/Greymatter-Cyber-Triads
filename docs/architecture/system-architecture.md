# System Architecture — Greymatter Cyber Triads

**Version:** 1.0 · Next.js 16 App Router · React 19 · Turbopack

## 1. Runtime topology

```
            ┌────────────────────────────────────────────┐
            │                Vercel (free tier)          │
            │                                            │
  Browser ──┤  Static pages (CDN):  ~90 routes           │
            │  Dynamic routes (Node): /api/*  (5)        │
            │  Middleware (proxy): Clerk gate, optional  │
            └───────┬───────────────────────┬────────────┘
                    │ optional              │ optional
            ┌───────▼──────┐        ┌───────▼──────┐
            │ Clerk        │        │ Neon Postgres│
            │ (auth)       │        │ (Drizzle)    │
            └──────────────┘        └──────────────┘
```

Both integrations are optional at runtime. The decision function is the same everywhere:
**read env → configured? → use service : use fallback** (guest localStorage / in-memory
demo store). This is what makes the repo runnable on a fresh clone with zero setup, and
what makes Vercel preview deploys work without provisioning anything.

## 2. Layer map

| Layer | Location | Rule |
|---|---|---|
| Content (source of truth) | `src/content/**/*.ts` | Typed modules; never read from DB; compiled into bundle |
| Pages | `src/app/**/page.tsx` | Server components; static unless data-ambiguous |
| Client islands | `src/components/**` + hooks | Only where interaction exists: quiz, games, katas, dashboard, tools |
| API | `src/app/api/**/route.ts` | Zod-validated; idempotent writes; server-derived XP |
| Repository | `src/lib/repo.ts` | `dbOr(dbPath, demoPath)` — Neon path with demo fallback |
| Identity | `src/lib/auth.ts` | Clerk session, or `demo-user` when Clerk unconfigured |
| Schema | `db/schema.ts` | Drizzle pg-core tables |
| Gates | `scripts/validate.ts`, CI | Content integrity, typecheck, build |

## 3. Rendering strategy

- **Static (SSG/CDN):** home, tracks, all 54 lessons, 12 katas, 4 games, casebook,
  reference pages, paths, tools, about/ethics — everything whose output depends only on
  content modules. `generateStaticParams` enumerates all dynamic slugs.
- **Client islands:** quiz engine, games, kata checklists, dashboard, arena, calculators.
  They import the same content modules (bundle cost is the price of offline-quality data;
  acceptable and cacheable).
- **Dynamic:** the five API routes only. They never run on a static page's request path.
- **Middleware:** one gate — runs Clerk's `clerkMiddleware` only when keys exist; otherwise
  a plain pass-through. No protected routes by design (dashboard works in guest mode);
  write APIs enforce identity instead.

## 4. The progress engine (client)

`use-progress.tsx` owns learner state with a **write-through mirror**:

1. On mount: read `localStorage["gm.triads.progress.v1"]`.
2. If signed in (Clerk): `GET /api/progress`; if the local mirror has unmerged facts and
   `gm.triads.merged.v1` is unset, `POST /api/progress/merge` once, then adopt server state.
3. Every action (`markLesson`, `recordQuiz`, `submitKata`) updates local state optimistically,
   writes the mirror, and POSTs the **fact** to the API. The server decides XP.
4. Derived values (XP, level, badges) recompute on read — same pure functions the server
   uses (`lib/xp.ts`), so client display and server truth agree by construction.

Consequences: guest progress survives refresh and merges losslessly at sign-in; signed-in
progress survives device changes; neither can be inflated by the client (facts are
validated slugs, XP is server arithmetic).

## 5. Idempotency pattern (server)

```
INSERT ... ON CONFLICT DO NOTHING RETURNING   → row inserted? award XP : award 0
first-pass check: SELECT prior passing runs   → none? award 10 : award 0
kata approval:   existing row approved?       → newly approved? award 25 : award 0
```

Every award is a pure function of stored facts + insert outcomes, so replaying any
request — or replaying a whole merge — converges to the same totals. This is the invariant
`scripts/validate.ts` checks arithmetically (Triad Master = 1650 = theoretical max) and the
API cycle test verifies behaviorally.

## 6. Failure modes and behavior

| Failure | Behavior |
|---|---|
| No `DATABASE_URL` | Demo store; `/api/*` label responses `"store":"demo"` |
| Invalid `DATABASE_URL` (e.g. `file:` URL from a sandbox) | `tryDb` validation → demo store |
| DB error at request time | `dbOr` catches → demo store + console error (site keeps serving) |
| No Clerk keys | Guest mode; APIs issue `demo-user` identity (server writes still work) |
| Clerk configured, signed out | APIs return 401 on writes; UI shows sign-in affordances |
| Clerk misconfigured at build | Provider gated on env presence; build never imports with missing keys |

## 7. Scaling notes

- Content growth = data files + validate gate; no migrations needed for content.
- State growth: Neon free tier comfortably serves a school-sized cohort; the XP
  leaderboard query is a full scan over ≤500 users by design (bounded, indexed upstream).
- v2 paths: instructor dashboards read the same schema; casebook submissions add one
  moderation-gated table; nothing in v1 blocks them.

## 8. Component map (client islands)

| Island | File | State |
|---|---|---|
| Quiz engine | `components/lesson/quiz-block.tsx` | local; records via progress store |
| Arena | `components/quiz/arena.tsx` | local + weakness weighting from progress |
| Flashcards / complete | `components/lesson/lesson-actions.tsx` | progress store |
| Kata checklist | `components/kata/kata-checklist.tsx` | local mirror + submit |
| Games (4) | `components/games/*` | local; arena XP not awarded (deliberate) |
| Calculators | `components/tools/soc-calculators.tsx` | local form state |
| Header XP chip | `components/site/header.tsx` | progress store |
| Dashboard / Leaderboard | pages | progress store / fetch |
