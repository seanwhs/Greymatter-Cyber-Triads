# Greymatter Cyber Triads

**One school for red, blue and purple cyber teams.** A full-stack Next.js training platform
built around the Closed Feedback Loop: red executes authorized adversary chains, blue owns
telemetry and response, purple runs the loop that turns every engagement into durable coverage.

```
RED (attack & emulate)  →  evidence  →  BLUE (detect & respond)
              ↑                                          ↓
              └──── retest & score ← PURPLE (hunt & close the loop)
```

## What's inside

| | |
|---|---|
| **Curriculum** | 54 lessons — 3 tracks × 6 stages × 3 lessons, each with objectives, sections, key points, ATT&CK mapping, cross-triad views and a lab |
| **Quizzes** | 300 questions (5 per lesson + 30 cross-triad arena), 80% pass line, weakness-weighted arena |
| **Katas** | 12 artifact-graded exercises (4 per track) — checklists of deliverables, not opinions |
| **Casebook** | 14 documented intrusions/detections from public reporting, retold as triad lessons |
| **Reference** | 14-tactic ATT&CK catalog with telemetry notes · 116-term glossary |
| **Games** | Triad Duel (24 scenarios) · Signal or Noise (24 telemetry calls) · Chain Builder (8 chains) · Detection Golf (12 holes) |
| **Paths** | 7 role paths (SOC analyst → detection engineer → hunter → purple lead → red operator → cloud defender → program owner) |
| **Tools** | 5 SOC calculators: log volume, triage queue (Erlang-C), chain-detection probability, hunt cost, blind window |
| **Progress** | XP identity `xp = 15·lessons + 10·quiz-passes + 25·katas`, 6 levels, 12 badges, leaderboard — all server-derived and idempotent |

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind CSS v4 ·
shadcn/ui · Clerk (auth, optional) · Neon Postgres + Drizzle ORM (optional) · Zod validation.

**Runs with zero external services**: without Clerk keys the site is in guest mode (progress in
`localStorage`, merged on first sign-in); without `DATABASE_URL` writes land in an in-memory demo
store. Every integration is a graceful upgrade, never a hard dependency.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000 — fully functional in guest/demo mode
```

Gates:

```bash
npm run validate     # content integrity (XP identity, quiz coverage, link resolution)
npm run typecheck    # tsc --noEmit
npm run build        # production build, ~90 static pages
```

## Deploy (GitHub + Vercel, free tier)

1. **Push** this repo to GitHub.
2. **Neon**: create a free project at [neon.tech](https://neon.tech), copy the pooled connection
   string, run `npm run db:push` locally with `DATABASE_URL` set (creates tables), then set
   `DATABASE_URL` in Vercel's environment variables.
3. **Clerk**: create an app at [clerk.com](https://clerk.com), copy the publishable + secret keys
   into Vercel env vars. Free tier covers this site's auth needs.
4. **Import** the repo in Vercel → deploy. `npm run build` needs no services; env vars upgrade it
   to persisted progress + accounts automatically.

Full walkthrough: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Repository layout

```
src/app/            App Router pages + API routes (progress, quiz, kata, leaderboard, stats)
src/content/        The curriculum: lessons/{red,blue,purple}.ts, quiz/, games.ts, attack.ts,
                    glossary.ts, casebook.ts, katas.ts, paths.ts, badges.ts, tracks.ts
src/components/     shadcn/ui subset + site/lesson/games/kata/tools components
src/hooks/          use-progress — client progress engine (localStorage ⇄ server merge)
src/lib/            repo (Drizzle⇄demo), xp derivation, auth adapter, demo store
db/                 Drizzle schema + client + seed
scripts/            validate.ts (content gate) — runs in CI
docs/               PRD, SRD, architecture guides, user/admin/onboarding guides,
                    deployment, release notes, 12-part build tutorial, book + workbook
```

## Content philosophy (the short version)

Conceptual tradecraft only. Offensive lessons are engagement-process level: planning, scoping,
logging, reporting — every technique framed by what the defense sees. No working bypass code,
no payload engineering, phishing taught at campaign-design level, impairment taught as
consequences-only. Read [ethics](/ethics) before stage 2 of any track.

## License

MIT — see [LICENSE](LICENSE).
