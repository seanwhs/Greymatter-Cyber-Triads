# Security Architecture — Greymatter Cyber Triads

**Version:** 1.0

## 1. Threat model (the site itself)

The site is a training platform. Assets: learner progress data, content integrity, service
availability. Adversaries: casual API abuse, progress forgery, spam identity, content
tampering via PR, dependency compromise. Not in scope: nation-state pursuit of a
free training site's data (nothing sensitive is stored).

## 2. Identity and authorization

| Concern | Design |
|---|---|
| Auth provider | Clerk (free tier), conditional: gates check env presence before rendering/integrating |
| Session use | Server-side only — `auth()` in API routes; no token handling in app code |
| Signed-out writes | **401** when Clerk is configured; `demo-user` identity is issued *only* when Clerk is entirely unconfigured (local/preview), which also means data goes to the ephemeral demo store |
| Protected pages | None — dashboard/leaderboard are readable by guests by design (progress is low-sensitivity) |
| Identity records | `clerk_user_id` unique key; email/handle synced from session on write paths |

**Documented deviation:** Clerk (a commercial service) instead of FOSS-only auth. Swap path
is deliberately contained: `src/lib/auth.ts` + `middleware.ts` — everything else talks to
`getIdentity()`.

## 3. Progress integrity (anti-forgery)

The invariant: **the client sends facts, the server derives awards.**

- Client cannot POST "give me 100 XP" — no such field exists in any schema or route.
- Facts are validated against content: unknown lesson slugs/topics → 404; score > total → 400;
  artifact IDs must match the kata's declared deliverables (server filters unknown IDs).
- Award functions are idempotent (ON CONFLICT / first-pass / first-approval), so replay
  attacks — or honest double-clicks — converge to the same XP.
- Kata "approval" is a completed checklist, not a graded judgment: forging it buys a badge,
  not authority. The design accepts self-graded honesty as the product; the leaderboard
  therefore measures activity, and reviewable artifacts (milestones) are the real credential.

Residual risk: a signed-in user scripting the API to "complete" all 54 lessons. Accepted:
it devalues only their own leaderboard entry, and v2's instructor grading closes it for
cohort use.

## 4. Input handling

- Every API body is zod-validated with length caps (slugs ≤100, notes ≤2000, arrays ≤200).
- No string is interpolated into SQL — Drizzle parameterizes everything.
- No `dangerouslySetInnerHTML` anywhere; lesson content is structured TS rendered by React
  (tables/bullets), not markdown string parsing.
- Field notes are stored verbatim but rendered with React text nodes (auto-escaped).

## 5. Content integrity

- Content is code: PR review + `scripts/validate.ts` + typecheck + build gate every change.
- The validate gate also blocks content-level safety regressions (missing cross-triad
  views, unresolved references).
- Ethics/safety framing is part of the content contract (see §7).

## 6. Secrets and configuration

- `.env*` files are git-ignored; `.env.example` documents every variable with a dummy value.
- `NEXT_PUBLIC_*` vars are public by design (Clerk publishable key, site URL).
- `CLERK_SECRET_KEY` and `DATABASE_URL` are server-only — used exclusively in server
  components/routes (`src/lib/*`, `db/*`).
- The demo store requires no secrets; therefore a leaked-default posture (no env) is the
  safest default.

## 7. Content safety (the security architecture of the curriculum itself)

The site teaches dual-use tradecraft; its defense is editorial architecture:

1. **Conceptual-only rule** — no working bypass/exploit code against named products; no
   payload engineering; phishing at campaign-process level; agent-runtime abuse as
   case-study + detection analysis only.
2. **Impairment = consequences, not execution** — lessons teach predicting telemetry loss
   and writing runbooks; disabling named products is explicitly out of scope.
3. **RoE-first sequencing** — ethics/RoE lesson is stage 0 and referenced by the ethics
   page ("mandatory reading before stage 2").
4. **Cross-triad framing** — every offensive lesson carries "what the blue team sees",
   making detection the point of every technique.
5. **Synthetic data rule** — labs/katas operate on synthetic artifacts; real data never
   leaves the environment (stated in RoE, phishing, and exfil lessons).
6. **Casebook discipline** — real incidents summarized from public reporting with sources
   named and analysis attributed to the program.

## 8. Platform hardening notes

- Middleware matcher excludes static assets; no auth logic in middleware beyond Clerk's
  own request processing (no route protection by design).
- API responses never echo secrets; error paths return generic 400/401/404/500.
- DB errors fall back to the demo store with a server-side console log — failures degrade
  rather than leak stack traces to clients.
- Rate limiting (v2 candidate): per-IP token bucket on write routes; Neon's pooler bounds
  DB fan-out meanwhile.

## 9. Dependency posture

- Pinned caret ranges; `npm ci` in CI; lockfile committed.
- Minimal dependency surface: Next/React/Tailwind/radix subset/drizzle/neon/clerk/zod/lucide.
- `npm audit` in CI is a candidate for v2 (kept out of the required gate to avoid noise).

## 10. Incident response for the site

| Scenario | Action |
|---|---|
| Learner data deletion request | `DELETE FROM users WHERE clerk_user_id = …` cascades all state (v2: admin tooling) |
| Content defect discovered | PR fix; validate+build gates; redeploy (static pages re-render) |
| Clerk/Neon outage | Site serves statically; writes degrade to demo store; no data loss beyond the outage window |
| Compromised dependency | Lockfile + minimal surface shrink blast radius; rebuild after pin bump |
