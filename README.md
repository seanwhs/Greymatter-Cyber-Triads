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
| **Curriculum** | 76 lessons — 3 tracks × 6 stages (25–26 per track) including the 16-lesson Frontier set (AI era, post-quantum, identity & edge), each with objectives, sections, key points, ATT&CK mapping, cross-triad views and a lab |
| **Quizzes** | 440 questions (5 per lesson + 60 cross-triad arena), 80% pass line, weakness-weighted arena |
| **Daily drill** | 5 date-seeded questions a day with streaks — the habit engine, separate from XP |
| **Katas** | 18 artifact-graded exercises (6 per track) — checklists of deliverables, not opinions |
| **Casebook** | 36 documented intrusions from public reporting, retold as triad lessons — from XZ Utils and Salt Typhoon to GTG-1002, Postmark MCP and Campaign C0068 |
| **Reference** | 15-tactic ATT&CK catalog (v19 split: Stealth + Defense Impairment, v19 crosswalk, v20 AI techniques T1698/T1699/T1700/T1685.007, verified against the live matrix) with telemetry notes · 267-term glossary |
| **Intel library** | 18 documented threat profiles — chain, detection notes, safe rehearsal plans (Cozy Bear → Volt Typhoon → Scattered Spider → Silk Typhoon → Qilin → Akira → Ghost → the DPRK IT-worker pipeline) |
| **Recipes & sensors** | 42 detection recipes (hypothesis → join → pitfalls → response) · 22-source telemetry atlas with cost & silent-death notes |
| **Playbooks & notes** | 12 runnable drill playbooks (agent incident, PQC wave, helpdesk redline, appliance day) · 12 field-note essays · Career Compass (cert ladder, ranges, reading) |
| **Games** | Triad Duel (24) · Signal or Noise (24) · Chain Builder (8) · Detection Golf (12) · Attribution Lab (18 fragments) · Breach Budget (10) · Agent Lockdown (16) · Migration Board (10) |
| **Paths** | 9 role paths (SOC analyst → detection engineer → hunter → purple lead → red operator → cloud defender → program owner → AI security engineer → crypto migration lead) |
| **Tools** | 8 SOC calculators: log volume, triage queue (Erlang-C), chain-detection probability, hunt cost, blind window, agent blast radius, PQC countdown, detection debt |
| **Progress** | XP identity `xp = 15·lessons + 10·quiz-passes + 25·katas` — Triad Master at 2350 = 76×15 + 76×10 + 18×25 — 6 levels, 17 badges, leaderboard — all server-derived and idempotent |

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind CSS v4 ·
shadcn/ui · Clerk (auth, optional) · Neon Postgres + Drizzle ORM (optional) · Zod validation.

Search everything with **⌘K**. A ⌘K index covers lessons, profiles, recipes, techniques and terms.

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
npm run build        # production build, ~190 static pages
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
src/app/            App Router pages (/intel, /detections, /playbooks, /notes, /resources,
                    /reference/telemetry, + /games/{attributor,budget}) + API routes
src/content/        The curriculum: lessons/{red,blue,purple}.ts, quiz/, games.ts, attack.ts,
                    glossary.ts, casebook.ts, katas.ts, paths.ts, badges.ts, tracks.ts,
                    + libraries: intel.ts, detections.ts, telemetry.ts, playbooks.ts,
                      notes.ts, resources.ts
src/components/     shadcn/ui subset + site/lesson/games/kata/tools components
                    (+ command palette: ⌘K search across every module)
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
