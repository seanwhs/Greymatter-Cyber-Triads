# Deployment Guide — Greymatter Cyber Triads

**Target:** GitHub + Vercel + Neon + Clerk, all free tiers. Total cost: $0.

## 0. What you need

- A GitHub account
- A Vercel account (sign in with GitHub)
- ~10 minutes

The site builds and serves with **no environment variables at all** (guest mode + demo
store). Every step below upgrades it; you can deploy first and add services later.

## 1. Push to GitHub

```bash
cd greymatter-cyber-triads
git init
git add -A
git commit -m "Greymatter Cyber Triads v1.0"
git branch -M main
git remote add origin https://github.com/<you>/greymatter-cyber-triads.git
git push -u origin main
```

CI runs on push: `npm run validate` → `typecheck` → `build`. Green is the norm; a red CI
means content or types broke — the error names the check.

## 2. Deploy to Vercel (works immediately)

1. [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
2. Framework preset auto-detects **Next.js**. Leave build settings at defaults
   (`npm run build`, output auto).
3. **Deploy.** First build needs no services. You get a live URL.

Set `NEXT_PUBLIC_SITE_URL` (Project → Settings → Environment Variables) to the final
domain so `sitemap.xml`/`robots.txt` emit correct absolute URLs.

## 3. Add Neon Postgres (persist progress)

1. [neon.tech](https://neon.tech) → create a **free** project (e.g. `greymatter-triads`).
2. Dashboard → **Connection string** → choose **Pooled** → copy.
3. Locally, create the tables:

   ```bash
   DATABASE_URL="<pooled-url>" npm run db:push
   DATABASE_URL="<pooled-url>" npm run db:seed   # reachability check (optional)
   ```

4. In Vercel: Settings → Environment Variables → add `DATABASE_URL` (all environments) →
   **Redeploy**.

Verify: make progress as a guest, sign in, reload from another browser — progress persists
and the leaderboard row exists. `/api/stats` returns `"store":"neon"`.

> The pooled connection string (`…-pooler…`) is the right choice for serverless. The
> direct string works for `db:push` locally; both point at the same database.

## 4. Add Clerk (accounts + sync)

1. [clerk.com](https://clerk.com) → **Create application** (enable Google/GitHub/email as
   you like). Free tier is generous for a training site.
2. Copy **Publishable key** (`pk_…`) and **Secret key** (`sk_…`).
3. Vercel env vars:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard`
   - `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard`
4. Redeploy.

Verify: header shows Sign in / Start free; sign in → dashboard shows your handle; guest
localStorage progress merges once (watch XP jump, not double).

## 5. Custom domain (optional)

Vercel → Settings → Domains → add your domain, follow DNS instructions. Update
`NEXT_PUBLIC_SITE_URL` to match.

## 6. Environment variable reference

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | no | Neon pooled URL; without it → demo store |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | no | Without it → guest mode |
| `CLERK_SECRET_KEY` | no | Server session resolution |
| `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` | no | Post-sign-in landing |
| `NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL` | no | Post-sign-up landing |
| `NEXT_PUBLIC_SITE_URL` | no | Absolute URLs in sitemap/robots |

## 7. Updating content

Edit files under `src/content/` → commit → push. CI validates; Vercel rebuilds. Slugs are
permanent (learners' progress references them) — add lessons, don't rename.

## 8. Troubleshooting

| Symptom | Cause → fix |
|---|---|
| Build fails on Vercel but passes locally | Check Node version (Vercel default is fine for Next 16); re-run `npm run validate` + `typecheck` locally |
| Progress resets per request | Missing/invalid `DATABASE_URL` → demo store; verify env var name exactly `DATABASE_URL` and value is the **pooled** URL |
| `/api/stats` says `"store":"demo"` with Neon configured | URL rejected by `tryDb` (wrong scheme/host) — re-copy the pooled connection string |
| Sign-in loops | Clerk keys mismatched (pk/sk from different apps) — re-copy both |
| Merge not firing | Guest mirror empty, or `gm.triads.merged.v1` already set in that browser (by design) |
| Leaderboard empty | Nobody signed in yet — it fills from server-derived XP |

## 9. Cost envelope (free tiers)

| Service | Free tier | This site's use |
|---|---|---|
| Vercel | Hobby: personal projects, 100 GB-hrs | Static pages + 5 tiny API routes |
| Neon | Free: ~0.5 GB storage, pooled | Five small tables, few writes/learner |
| Clerk | Free: 10k MAU | Session resolution only |
| GitHub Actions | Free for public repos | validate + typecheck + build per push |
