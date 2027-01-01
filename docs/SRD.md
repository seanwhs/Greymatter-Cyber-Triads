# SRD — Greymatter Cyber Triads

**Version:** 1.0 · **Companion to:** [PRD](PRD.md)

## 1. Functional requirements

### 1.1 Curriculum

| ID | Requirement | Status |
|---|---|---|
| C-1 | Lessons are grouped as 3 tracks × 6 stages × 3 lessons; tracks expose stage blurbs and belt counts | ✅ `src/content/tracks.ts` |
| C-2 | Each lesson renders: breadcrumb, objectives, sections (paragraphs/bullets/tables), key points, optional ATT&CK mapping, cross-triad views, lab (brief/steps/artifact/rubric), quiz, related links | ✅ `src/app/learn/[slug]` |
| C-3 | All 54 lessons statically prerendered via `generateStaticParams` | ✅ build output |
| C-4 | Cross-triad views require ≥2 of 3 sides per lesson | ✅ validate gate |
| C-5 | Lesson ATT&CK citations must resolve to catalog IDs | ✅ validate gate |

### 1.2 Assessment

| ID | Requirement | Status |
|---|---|---|
| A-1 | ≥5 quiz questions per lesson, each with ≥3 options, valid answer index, and explanation | ✅ validate gate |
| A-2 | Lesson quiz records a run via `POST /api/quiz`; first pass (≥80%) banks +10 XP exactly once | ✅ repo.recordQuiz |
| A-3 | Arena runs are weakness-weighted (unbanked topics twice) and include 3 cross-triad questions | ✅ `src/components/quiz/arena.tsx` |
| A-4 | Katas grade artifacts: submission with all deliverables done → approved, +25 XP once | ✅ repo.submitKata |
| A-5 | Kata checklists persist per-browser between sessions | ✅ localStorage mirror |

### 1.3 Progression

| ID | Requirement | Status |
|---|---|---|
| P-1 | XP identity: `xp == 15×lessons + 10×quiz-passes + 25×katas`; Triad Master = 1650 = theoretical max | ✅ validate gate + API test |
| P-2 | Completion endpoints idempotent: replay awards 0 XP | ✅ verified by API cycle |
| P-3 | XP never client-supplied; client sends facts (slugs, scores), server derives awards | ✅ API routes |
| P-4 | Guest mode: localStorage mirror; sign-in triggers one-time lossless merge (`POST /api/progress/merge`) | ✅ useProgress + merge route |
| P-5 | Badges derived on read (never stored); 12 badges incl. track belts and Triad Master | ✅ lib/xp.deriveBadges |
| P-6 | Leaderboard derived from XP aggregates; demo store fallback labeled in UI | ✅ /api/leaderboard |

### 1.4 Library & tools

| ID | Requirement | Status |
|---|---|---|
| L-1 | Casebook: 14 entries with year, actor, summary, ATT&CK highlights, triad readings, public-reporting sources | ✅ |
| L-2 | ATT&CK catalog: 14 tactics, ~140 techniques, telemetry note each | ✅ /reference/attack |
| L-3 | Glossary ≥100 terms | ✅ 116 terms |
| L-4 | Role paths reference only existing lessons; each ends in a milestone artifact | ✅ validate gate |
| L-5 | Calculators state assumptions and units | ✅ /tools |

### 1.5 Platform

| ID | Requirement | Status |
|---|---|---|
| T-1 | Site fully functional with zero env vars (guest mode + demo store) | ✅ verified |
| T-2 | With Clerk configured: session sync, persisted progress, leaderboard identity | ✅ conditional provider |
| T-3 | With Neon configured: writes persist to Postgres | ✅ Drizzle repo |
| T-4 | Invalid/non-Postgres `DATABASE_URL` degrades to demo store, not 500s | ✅ tryDb validation + dbOr fallback |
| T-5 | Sitemap + robots generated from content | ✅ sitemap.ts/robots.ts |
| T-6 | CI: validate → typecheck → build on every push/PR | ✅ .github/workflows/ci.yml |

## 2. API surface

| Route | Method | Body | Response | Auth |
|---|---|---|---|---|
| `/api/progress` | GET | — | `{authed, handle, completedLessons, passedQuizTopics, approvedKatas, arenaCorrect, store}` | demo-user fallback |
| `/api/progress` | POST | `{slug}` | `{ok, first, xpAwarded}` | demo-user fallback; 401 when Clerk configured + signed out |
| `/api/progress/merge` | POST | `{completedLessons?, passedQuizTopics?, approvedKatas?}` | `{ok, mergedLessons, mergedQuizzes, mergedKatas}` | same |
| `/api/quiz` | POST | `{topic, mode: lesson\|arena, score, total}` | `{ok, xpAwarded, passing}` | same |
| `/api/kata` | POST | `{slug, artifacts[], note?}` | `{ok, approved, xpAwarded}` | same |
| `/api/leaderboard` | GET | — | `{rows[], store}` | public |
| `/api/stats` | GET | — | `{users, lessons, quizRuns, katas, store}` | public |

All bodies zod-validated; unknown slugs/topics 404; score>total 400.

## 3. Data model

`users`, `lesson_progress` (unique user+slug), `quiz_attempts`, `kata_submissions` (unique
user+slug), `field_notes` — see [data architecture](architecture/data-architecture.md).

## 4. Non-functional requirements

- **Performance**: content pages static (CDN-edge); API routes dynamic; no DB reads on content pages.
- **Accessibility**: semantic landmarks, keyboard-operable quiz/games, aria-labels on icon buttons.
- **Portability**: no vendor lock-in in content layer; Clerk swap path documented (lib/auth.ts + middleware.ts).
- **Observability (v1)**: structured console errors on DB fallback; `/api/stats` for liveness.

## 5. Acceptance (v1.0 verified)

1. `npm run validate` → all checks pass (54/18/18/18, 300 Qs, XP identity, link resolution).
2. `npm run typecheck` → clean. 3. `npm run build` → ~90 routes prerendered.
4. API cycle test: complete → +15; quiz → +10; replay → +0; merge → lossless; kata → +25.
5. All 25 probed routes return 200; sitemap serves.
