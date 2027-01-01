# Greymatter Cyber Triads — Documentation Index

| Document | Purpose |
|---|---|
| [PRD](PRD.md) | Product requirements: users, jobs, scope, non-goals, success measures |
| [SRD](SRD.md) | Software requirements: features, interfaces, data, acceptance criteria |
| [Architecture: System](architecture/system-architecture.md) | Runtime, pages, components, rendering strategy |
| [Architecture: Data](architecture/data-architecture.md) | Content-as-code, schema, XP identity, fallbacks |
| [Architecture: Security](architecture/security-architecture.md) | Auth, authorization, abuse resistance, content safety |
| [Deployment](DEPLOYMENT.md) | GitHub → Vercel → Neon → Clerk, step by step |
| [Release Notes](RELEASE-NOTES.md) | v1.0.0 + v1.1.0 — what shipped |
| [User Guide](guides/user-guide.md) | For learners: tracks, quizzes, katas, games, progress |
| [Admin Guide](guides/admin-guide.md) | For operators: env, data, content upkeep, moderation |
| [Developer Onboarding](guides/developer-onboarding.md) | First day: setup, invariants, gates, where things live |
| Tutorials 01–12 ([tutorials/](tutorials/)) | The full build story, part by part |
| Book + Workbook (docx, in `docs/book/`) | Print-form deep dive + companion exercises |

## The one-paragraph architecture

Content is typed TypeScript under `src/content` — it compiles into the bundle, renders as
static pages, and is gated by `scripts/validate.ts` (XP identity, quiz coverage, link
resolution). Learner state lives in Neon Postgres via Drizzle (schema in `db/schema.ts`),
written exclusively through idempotent API routes that derive XP server-side; when no
database is configured the same operations run against an in-memory demo store, and when
Clerk is unconfigured the site serves guest mode backed by `localStorage` with a one-time
lossless merge on first sign-in. Pages are static except the five API routes; the whole
thing deploys to Vercel's free tier from a `git push`.
