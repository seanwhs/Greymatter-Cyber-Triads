# PRD — Greymatter Cyber Triads

**Version:** 1.0 · **Status:** Shipped · **Owner:** Program

## 1. Problem

Cybersecurity is taught in silos. Offense courses teach tradecraft without telemetry;
defense courses teach tools without adversaries; purple-team material is either marketing
or a spreadsheet. Professionals become strong in one room of the house and lost in the
others, and security programs pay for it: red produces findings nobody consumes, blue
produces alerts nobody tunes, purple produces documents nobody reads.

## 2. Product goal

A single self-serve school that teaches the three sides **as one discipline**, organized
around the Closed Feedback Loop — hypothesize → simulate → inspect → engineer → retest —
so that every offensive lesson names what the defense sees, every defensive lesson names
what the adversary does, and the purple track owns the artifacts that join them.

## 3. Users and jobs

| User | Job to be done |
|---|---|
| SOC analyst (T1/T2) | Make defensible triage decisions fast; understand where alerts come from |
| Detection engineer | Turn hypotheses into tested rules that survive variants |
| Threat hunter | Hunt with structure, journal negatives, convert findings to detections |
| Purple team lead | Run the loop: contract, calendar, scoring, platform |
| Red operator | Execute authorized chains with instrument-grade logging and handoff |
| Cloud defender | Detect identity-plane abuse in audit streams |
| Program owner | Fund and steer by coverage, latency, and closure metrics |
| Career switcher | Find an ordered entry path with verifiable milestones |

## 4. Scope — v1.0 (shipped)

1. **Curriculum**: 54 lessons (3 tracks × 6 stages × 3 lessons) with objectives, sections,
   tables, key points, ATT&CK mappings, cross-triad views, and artifact-producing labs.
2. **Assessment**: 300 quiz questions (5/lesson + 30 cross-triad), 80% pass line, weakness-
   weighted arena; 12 artifact-graded katas.
3. **Practice**: 4 judgment games (Triad Duel, Signal or Noise, Chain Builder, Detection Golf).
4. **Library**: casebook (14 entries), ATT&CK reference catalog, 116-term glossary, 7 role paths.
5. **Progression**: XP identity `xp = 15L + 10Q + 25K`, 6 levels (Trace→Triad Master), 12
   badges, leaderboard. Server-derived, idempotent, guest-merge on sign-in.
6. **Tools**: 5 SOC calculators.
7. **Platform**: Next.js 16 full-stack, Clerk auth (optional), Neon Postgres (optional),
   guest mode, CI gates, one-command deploy story.
8. **Docs**: this suite + book and workbook (docx).

## 5. Non-goals (v1.0)

- No hands-on attack tooling: conceptual tradecraft only (see Ethics & Scope page in-app).
- No instructor/LMS features, cohorts, or paid tiers (candidates for v2).
- No hosted lab range; katas assume the learner's own sandbox and grade artifacts, not live
  environments.
- No mobile app; responsive web only.

## 6. Success measures

| Measure | Target |
|---|---|
| Content integrity gate (`npm run validate`) | 0 failures, enforced in CI |
| Build | ~90 static pages, zero runtime errors, guest mode works with no env vars |
| XP integrity | Idempotent replay awards 0 XP (verified by API cycle test) |
| Learner milestone | Completing any role path's milestone produces a reviewable artifact |
| Deploy time | < 15 min from GitHub push to live Vercel URL |

## 7. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Content rot (ATT&CK evolves) | Catalog labeled with version-era note; validate gate catches broken refs; single-source data files |
| Learners game the kata checklists | Rubrics define "done" per artifact; XP ceiling is the full curriculum; leaderboard honesty is by construction |
| Free-tier limits (Neon/Clerk/Vercel) | Demo store + guest mode degrade gracefully; static pages cost ~nothing; Neon pooled driver suits serverless |
| Offensive content misuse | Ethics page, RoE-framed lessons, no working exploit/bypass code, impairment taught as consequences-only |

## 8. Open decisions for v2

- Instructor dashboard (cohort progress, grading queue for katas).
- Community submissions for casebook entries with provenance review.
- Spaced-repetition scheduling for flashcards (currently recall-style).
- Live multi-player arena duels.
