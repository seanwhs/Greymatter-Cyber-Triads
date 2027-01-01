# Tutorial 07 — The progress engine: mirrors, sessions, and the lossless merge

*Part 7 of 12. Client state that survives guests, sign-ins, and honesty.*

## The design brief

Progress had to work in four modes without four code paths:

1. **Guest, no services** (zero env vars) — browser only.
2. **Guest, Clerk configured** — same browser flow, sign-in visible.
3. **Signed in, no DB** — demo store on the server.
4. **Signed in, Neon** — full persistence.

The solution: one context (`use-progress.tsx`) that always maintains a **localStorage
mirror** and treats the server as an upgrade, plus an idempotent merge.

## The mirror

```ts
// gm.triads.progress.v1
{ completedLessons: string[], passedQuizTopics: string[],
  approvedKatas: string[], arenaCorrect: number }
```

Facts only — no XP, no badges. Derived values recompute on read using the *same pure
functions* the server uses (`lib/xp.ts` exports `deriveXp`/`deriveBadges`, imported by both
sides). Client display and server truth agree by construction, which kills an entire class
of "the dashboard says X, the API says Y" bugs.

Mirror rules:

- **Union merge** for the three arrays (`[...new Set([...a, ...b])]`).
- **Max merge** for the arena counter.
- **Write-through**: every action updates the mirror *before* the network call, so
  offline/failed requests degrade to guest behavior rather than lost progress.

## The one-time merge

On first sign-in, the provider checks `gm.triads.merged.v1`:

1. If unset and the mirror has facts → `POST /api/progress/merge` with the three arrays.
2. The server replays each fact through the **same idempotent award functions** as normal
   traffic (union-insert lessons with ON CONFLICT, first-pass quizzes, first-approval
   katas). A double merge is harmless by construction.
3. Set the flag, fetch `/api/progress`, adopt server state.

Why server-side replay instead of trusting the client's arrays as truth: the merge is just
normal writes with an odd source. No special trust path, no XP inflation surface.

## Actions are facts

The context exposes three verbs, each posting a *fact*:

| Verb | Client does | Server does |
|---|---|---|
| `markLesson(slug)` | mirror union + POST `{slug}` | validates slug → ON CONFLICT insert → +15 if first |
| `recordQuiz(topic, mode, score, total)` | mirror union (if ≥80%) + POST | validates topic → insert attempt → +10 if first pass |
| `submitKata(slug, artifacts)` | checklist mirror + POST | validates artifact IDs → upsert → +25 on first approval |

The client *displays* XP optimistically (recomputed from the mirror), but the ledger is
the server's. If the request fails, the guest mirror stands and the next merge reconciles.

## Where Clerk plugs in

The context reads `useUser()` only when the build has Clerk keys (`NEXT_PUBLIC_*` vars
inline at build time, so `!!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` is a build-time
constant client-side). Without keys, `useUser` is never called and the context behaves as
guest-always. That's the same conditional pattern as `ClerkShell` in the layout — one
gate, repeated at the two layers that need it.

## Derived state on every render

```ts
const value = useMemo(() => ({
  xp: deriveXp(facts),
  levelName: levelFor(xp).name,
  badges: deriveBadges(facts),
  trackProgress: (t) => trackProgress(facts, t),
  …verbs
}), [facts, …]);
```

Twelve badges, six levels, per-track percentages — all pure functions of the fact arrays.
Adding a badge in v2 is an edit to `deriveBadges`, not a migration; "derived on read" is
what makes progression cheap to evolve.

## Failure behavior matrix

| Situation | Result |
|---|---|
| Offline POST | Mirror keeps progress; merge reconciles later |
| Server restart (demo store) | Mirror survives; re-merge on next sign-in; UI labels `"store":"demo"` |
| Clearing merged flag | Re-merge fires — idempotent, so totals unchanged |
| Private mode | Mirror writes fail silently → session-only progress (best effort, honest) |

## What we'd change in v2

- **Sync debounce**: currently one POST per action; batching would cut request counts.
- **Server-issued flashcard scheduling**: spaced repetition needs a server clock.
- **Multi-device conflict**: last-write-wins per fact is fine for unions; a `updatedAt`
  column would enable true three-way merges for future scoreboard-style data.

**Next:** [Tutorial 08 — Server truth](part-08-server-truth.md): Neon, Drizzle, and the
idempotent XP ledger.
