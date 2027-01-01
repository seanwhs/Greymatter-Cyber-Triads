# Tutorial 11 — Gates: the validator, the XP identity, and CI that fails loudly

*Part 11 of 12. How a 54-lesson content base stays honest with one script.*

## Why a content validator

The curriculum is code, so it gets code's tools: the validator (`scripts/validate.ts`) is
to pedagogy what typecheck is to logic. It runs in ~2 seconds, needs no services, and
fails the build on eight families of mistakes. Every authoring session runs it; every CI
push runs it; the repo's health is its output.

## The eight checks (and what each caught during the build)

1. **Slug uniqueness & track counts** — 54 lessons, 18/18/18, 6×3 per track. Caught the
   grid drift the week the tracks were being balanced.
2. **Per-lesson completeness** — sections, objectives, key points, lab, ≥2 cross-triad
   views, related links resolve, ATT&CK IDs exist in the catalog. *Caught two real bugs on
   its first run*: lessons citing sub-techniques missing from the catalog.
3. **Quiz coverage** — ≥5 per lesson, ≥3 options, in-range answer, explanation present.
   300 questions, zero orphans.
4. **XP identity arithmetic** — `levels[last].min === 54×15 + 54×10 + 12×25`. *Caught a
   real drift*: Triad Master sat at 1600 while the max was 1650 — the gate forced the
   design decision (top level = literally everything).
5. **Katas** — unique slugs, unique deliverable IDs, ≥5 deliverables, 4 per track.
6. **Paths** — every step ref resolves to a lesson.
7. **Games** — move/option counts, valid `best` indices, verdict enums, `why` present.
8. **Reference floors** — 14 tactics, technique-ID format regex, glossary ≥100, casebook
   = 14 with complete triad views and sources.

## The XP identity as the keystone check

```
max XP = 54 lessons × 15 + 54 quiz passes × 10 + 12 katas × 25 = 1650
Triad Master min = 1650
```

This single line of arithmetic ties three layers together: the content grid (54/54/12),
the award values (`xpValues`), and the level table. Change any one without the others and
CI fails. It also mirrors the runtime invariant the API tests — the server can never award
more than the identity allows because every award path is one of the three mechanisms.

## Tooling choice: tsx

The validator is TypeScript (imports the content modules directly — the same truth the
site renders) run via `tsx`:

```json
"validate": "tsx scripts/validate.ts"
```

Node's native type-stripping requires file extensions on internal imports, which the
bundler-resolution TS codebase doesn't use — `tsx` resolves both worlds. One dependency,
already present for the seed script.

## CI: three gates, one job

`.github/workflows/ci.yml` on every push/PR:

```yaml
- npm ci
- npm run validate      # content integrity
- npm run typecheck     # tsc --noEmit
- npm run build         # no env vars required — guest mode proves it
- (optional) db:seed    # only when DATABASE_URL secret exists
```

The build-without-secrets step is the quiet hero: it *proves* the zero-service guarantee
on every commit. Red CI names the failing gate in its step name — the error message is the
checklist.

## What the validator deliberately doesn't check

- **Prose quality** — rubrics and cross-views are gate-checked for presence, not eloquence.
  That's PR review's job; gates catch structure, humans catch voice.
- **Factual currency of the ATT&CK catalog** — the catalog labels its era; syncing upstream
  is a content task, not a build task.
- **Rendering** — pages prerender in the build step; a JSX error fails the build, not the
  validator. Separate concerns, separate gates.

## The failure UX

Every ✗ line names the lesson/kata/path and the exact problem ("lesson r-cloud cites
unknown ATT&CK id: T1098.001") — the fix is usually obvious without opening a doc. Failures
exit non-zero, so CI red is unambiguous. During the build, the validator's first run
produced three failures; fixing them took ten minutes precisely because the messages were
specific.

## Extension pattern

New content type → add its shape checks to the validator in the same PR. The validator
is the curriculum's schema-enforcer; letting content outpace it recreates the drift the
gates exist to prevent. (The casebook's triad-views check was added exactly this way.)

**Next:** [Tutorial 12 — Deploy](part-12-deploy.md): GitHub → Vercel → Neon → Clerk, and
operating a free-tier school.
