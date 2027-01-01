# Release Notes — Greymatter Cyber Triads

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
