# Release Notes — Greymatter Cyber Triads

## v2.0.0 — "The Frontier" (2027-01)

The 2026-2027 expansion: a new curriculum layer (16 frontier lessons), two new games,
a daily-drill habit engine, and a working-library overhaul that folds in the AI era
and the post-quantum migration. Built on research into ATT&CK v20.2, 2025-2026 incident
reporting, PQC standards status and the agentic-security landscape.

### What was wrong first (fix log)
- **XP identity was broken in the shipped tree**: three extension lessons had been bolted
  on after release, pushing the real max XP to 1725 while levels still capped at 1650 —
  `npm run validate` failed on `main`. Fixed by re-deriving the identity from content.
- **Three hunt lessons and their quizzes were orphaned**: present in the repo but imported
  nowhere. Now wired in, quiz coverage topped to 5 per lesson, `related` links fixed.

### Curriculum — 76 lessons (+19)
- **16 frontier lessons** (6 red / 5 blue / 5 purple) in `src/content/lessons/frontier.ts`,
  each with full sections, key points, cross-triad views and artifact-graded labs:
  - *AI era*: the AI attack surface (authority triangle), indirect prompt injection as an
    operation, AI runtime telemetry & the session record, agent incidents (trifecta scoping,
    poison-input lifecycle), hunting in AI runtime logs, safe AI simulation, AI coverage
    quadrant + canary battery, agent-incident exercises.
  - *Post-quantum*: HNDL as an offensive objective, cryptography-as-telemetry (negotiated-group
    views, seam detections), migration assurance (waves as retest units).
  - *Identity & edge*: token crime (OAuth/consent/session chains), identity-plane defense
    (mutation chain, helpdesk verification), edge appliance tradecraft and defense.
- **Wired hunt lessons**: hunt hypothesis design, credential-access hunting, cloud-identity
  hunting — 3 previously-orphaned lessons now live in the grid.

### Quizzes — 440 questions (+130)
- 5 per new lesson (80 frontier + 15 hunt top-ups), 20 new arena questions (60 total) covering
  trifecta scoping, migration-wave evidence, C0068, HNDL canaries and the mutation chain.

### Games — 8 (+2)
- **Agent Lockdown** (`/games/lockdown`): 16 agent-session lines, call allow/flag/block on the
  lethal-trifecta shape — the AI-runtime triage drill.
- **Migration Board** (`/games/migration`): 10 post-quantum program decisions; the defensible
  plan always produces a telemetry artifact.
- Attribution Lab grows to 18 fragments with the six new intel profiles.

### Library overhaul
- **Intel Library 12 → 18 profiles**: LockBit 3.0 (and Operation Cronos), Qilin (the Synnovis
  tide), Silk Typhoon (provider pivots), Akira (hypervisor blind spots), the DPRK IT-worker
  pipeline, Ghost (patch-debt benchmark). Salt Typhoon enriched with documented tradecraft
  (Demodex, Guest Shell, CALEA systems, config-plane tells).
- **Detection recipes 28 → 42**: token replay, legacy-auth contradiction, identity mutation
  chain, push-bombing, hypervisor tampering, appliance web shells, agent trifecta, first-seen
  grants, TLS downgrade, shadow certificates, device-farm joins, backup tampering, CI runner
  enrollment.
- **Telemetry atlas 16 → 22 sources**: TLS/CT telemetry, hypervisor logs, backup-platform
  audit, secrets-management audit, chat/collaboration audit, CI/CD build-pipeline audit.
- **Casebook 21 → 36 entries**: XZ Utils (full reconstruction), Synnovis/Qilin, CDK Global,
  Blue Yonder, Salt Typhoon (documented scope), the appliance/provider trust waves, the
  Nx/s1ngularity build-pipeline attack, Anthropic GTG-1002 (AI-orchestrated espionage),
  Postmark MCP (first malicious MCP server), Campaign C0068 / the Hugging Face agent incident,
  Binance $6.36B heist, FBI data breach (patch debt), Canvas/Instructure megabreach, Berlin
  Rhysida (ClickFix + refused ransom), the DPRK IT-worker pipeline.
- **Glossary 195 → 267 terms**: the PQC lexicon (ML-KEM to shadow certificates), the AI-runtime
  lexicon (session records to model-drafts-human-decides), the identity and edge lexicons.
- **ATT&CK catalog**: +7 techniques (T1040, T1557, T1557.002, T1210, T1696 family) verified
  against the live matrix; v19 crosswalk intact.
- **Hunts 10 → 17, playbooks 8 → 12, field notes 8 → 12, expansion entries 6 → 12,
  katas 12 → 18 (6/track, incl. the agent-injection scenario card and the AI session record
  kata), role paths 7 → 9** (AI Security Engineer, Crypto Migration Lead).

### Tools & habit
- **Daily Drill** (`/daily`): deterministic date-seeded five questions per day, streak counter
  in localStorage, separate from the XP identity (habit, not currency).
- **3 new SOC calculators** (8 total): Agent blast radius (authority-triangle exposure),
  PQC countdown (waves, quarters, renewal load), Detection debt (ownerless/untested/decay).

### Identity & gates
- **XP identity re-derived and verified**: Triad Master at 2350 = 76×15 + 76×10 + 18×25.
  Levels: Trace → Signal (250) → Sentinel (700) → Operator (1250) → Huntmaster (1850).
- **Badges 15 → 17**: Quantum Ready (the PQC trio) and AI Sentinel (all nine AI-era lessons).
  Belt badges now track full track length (25/25/26).
- **Validator v2**: all pins updated (60 arena Qs, 36 cases, 42 recipes, 22 sources, 6 katas/track,
  267 terms, 17 badges), plus shape checks for both new games and the frontier content merges.
  CI gate unchanged: validate → typecheck → build (zero env vars).

### Release-note lineage

## v1.1.0 — "The Library" (2027-01)

A content-and-tools expansion: the curriculum stays the spine (XP identity untouched —
still 1650 at Triad Master), while the reference shelf around it grew into a working
library. Everything below ships static, guest-mode-first, Vercel-free-tier-friendly.

### New library sections
- **Threat Intel Library** (`/intel`, `/intel/[id]`): 12 documented profiles — Cozy Bear,
  Sandworm, Volt Typhoon, Salt Typhoon, Lazarus, Kimsuky, Charming Kitten, FIN7,
  Cobalt/Carbanak, Scattered Spider, ShinyHunters, Cl0p. Each: motive, sectors/surfaces,
  the chain they run, detection notes, safe emulation plans, lesson/casebook cross-links,
  and the public reporting it distills.
- **Detection Recipe Book** (`/detections`): 28 recipes with hypothesis, event logic, the
  join that carries conviction, pitfalls, FP budgets, and first-response moves — mapped to
  ATT&CK IDs, telemetry sources and intel profiles, all cross-resolved.
- **Telemetry Atlas** (`/reference/telemetry`): 16 sources (Sysmon → IdP → SaaS audit → OT
  mirror → AI-agent runtime) with events worth paying for, join fields, honest volume notes,
  silent-death failure modes, and a minimum-viable first step.
- **Drill Playbooks** (`/playbooks`): 8 runnable exercises — detection regression night,
  identity-chain breaker, the 76-hour ransomware tabletop, purple kickoff, edge-drift audit,
  authorized help-desk proofing test, hunt sprint, board-review dry run.
- **Field Notes** (`/notes`): 8 essays — why detections die, declared vs tested coverage,
  the ATT&CK v19/v20 remap, the vishing decade, edge-devices-as-endpoints, the metrics
  rework, bootstrapping purple from nothing, agents as improvised service accounts.
- **Career Compass** (`/resources`): certification ladders mapped to triad sides, practice
  ranges with cost bands, and the source-layer reading shelf.

### Curriculum & framework alignment
- **ATT&CK catalog modernized to the v19/v20 era**: 15 tactics — Defense Evasion split into
  **Stealth (TA0005)** and **Defense Impairment (TA0112)**; new v20 AI techniques (T1698/T1699
  under Execution, T1700, T1608.007, T1685.007) plus T1621, T1697, T1219, T1613, T1114.003,
  T1568.002 and more; a **v19 crosswalk** table (retired T1562-class IDs resolve with
  successor labels) on `/reference/attack` plus a migration field note.
- **Casebook +7** (21 total): Colonial Pipeline, MGM & Caesars, LastPass, Change Healthcare,
  Operation ENDGAME & the loader economy, the 2025 UK retail vishing wave, LockBit's
  humiliation & the Qilin tide.
- **Glossary 116 → 189 terms**; lesson ATT&CK labels updated to the new tactic names.
- **Arena +10 cross-triad questions** (40; total 310) covering the v19 split, OAuth/device-code
  abuse, the lethal trifecta, agent impairment, tested-vs-declared reporting.

### Practice & UX
- **Two new games**: Attribution Lab (12 TTP fragments → which documented profile) and
  Breach Budget (10 boardroom allocation scenarios). Games total: 6.
- **⌘K command palette**: lazy-loaded site-wide search over lessons, katas, profiles,
  recipes, sources, ATT&CK IDs, cases, playbooks, notes, and glossary — opens via ⌘K/Ctrl+K,
  "/", or the header pill. Anchors added on reference pages so results land on the card/row.
- Header menu restructured (Practice gains Playbooks; Library gains Intel/Recipes/Telemetry/
  Notes/Compass), footer gains a Perspectives column, homepage adds a library showcase,
  sitemap covers the new routes (~127 static pages).

### Engineering
- **Clerk Core 3 compatibility**: `<SignedIn>`/`<SignedOut>` replaced with `<Show when="signed-in|signed-out">` in the header and dashboard (removed control components throw during prerender under Core 3 apps — this was the Vercel build failure at *Collecting page data*). Verified with a Clerk-keys-present build.
- `scripts/validate.ts` extended: intel/recipe/telemetry/playbook/note integrity, cross-module
  reference resolution (d- ids, profiles, telemetry sources, lesson links), new game shapes,
  updated counts. Content-as-code stays the gate: typecheck + validate + build, zero services.

## v1.0.0 — "The Loop" (2027-01-01)

The first release of the merged school: one platform teaching red, blue and purple as a
single discipline organized around the Closed Feedback Loop.

### Curriculum
- **54 lessons** across 3 tracks × 6 stages × 3 lessons:
  - **Red** (Offense & Emulation): emulation lifecycle, ATT&CK as a language, RoE/ethics/law,
    OSINT & surface mapping, active enumeration, initial access tradecraft, execution & C2
    channel design, credentials & escalation, lateral movement, cloud identity, persistence
    anatomy, staging & exfiltration, stealth, impairment (consequences-only), sensor
    awareness, evidence & verifiable capability, reporting, the handoff bridge.
  - **Blue** (Defense & Response): the defender's loop, adversary economics, ATT&CK for
    defenders, Windows/Sysmon, Linux/auditd, pipelines & retention economics, network & DNS
    hunts, email defense, cloud audit & identity, Sigma & detection-as-code, detection
    lifecycle, malware triage & YARA, memory forensics, disk forensics, IR & containment,
    triage & queue math, SOAR boundaries, SOC metrics.
  - **Purple** (Hunting & the Loop): triad contract, the closed loop, coverage scoring,
    endpoint/network/cloud coverage hunting, PEAK hunts, baselines, sweeps & pivoting,
    atomic testing, variant analysis, attack themes, rule+runbook pairs, gap analysis
    (4-bucket tree), tuning, exercises, reporting, program & AI-assisted ops.
- Every lesson: objectives, sections, key points, ATT&CK mapping, **cross-triad views**,
  lab with artifact + rubric, 5-question quiz.

### Assessment & practice
- **300 quiz questions** (270 lesson + 30 cross-triad arena), 80% pass line.
- **12 artifact-graded katas** (4 per track).
- **4 games**: Triad Duel, Signal or Noise, Chain Builder, Detection Golf.
- Weakness-weighted quiz arena.

### Library & tools
- **Casebook**: 14 documented incidents/failures from public reporting as triad lessons
  (Mirai → NotPetya → SUNBURST → Kaseya → Log4Shell → Lapsus$ → MOVEit → 3CX → Snowflake →
  CrowdStrike outage → Salesloft Drift → Shai-Hulud → voice-phishing → agent-runtime theme).
- **ATT&CK reference**: 14 tactics, ~140 techniques with telemetry notes.
- **Glossary**: 116 terms. **Role paths**: 7 journeys with milestone artifacts.
- **5 SOC calculators**: log volume, triage queue (Erlang-C), chain-detection probability,
  hunt cost, blind window.

### Platform
- Next.js 16 (App Router, Turbopack), React 19, Tailwind v4, shadcn/ui subset.
- Clerk auth (optional, gated) + Neon Postgres via Drizzle (optional) + in-memory demo
  store + guest-mode localStorage with one-time lossless merge.
- XP identity `xp = 15L + 10Q + 25K` (max 1650 = Triad Master), 6 levels, 12 badges,
  leaderboard; all server-derived, idempotent (verified: replay awards 0 XP).
- Content gate (`npm run validate`) enforced in CI: slugs, quiz coverage, XP arithmetic,
  link resolution, game/kata/path shapes.
- ~90 statically prerendered routes; 5 zod-validated API routes; sitemap/robots generated.
- Docs suite: PRD, SRD, system/data/security architecture, deployment, user/admin/onboarding
  guides, 12-part build tutorial, book + workbook (docx).

### Known limitations
- Kata grading is self-graded by design (checklist honesty); instructor review is a v2 item.
- Flashcards are recall-style, not yet scheduled spaced repetition.
- ATT&CK catalog is labeled by version era rather than auto-synced upstream.
- Demo store (no `DATABASE_URL`) is non-durable across restarts — by design and labeled in UI.

### Upgrade path
First release. See [DEPLOYMENT.md](DEPLOYMENT.md) to go live; v2 candidates are listed in
the PRD's open decisions.
