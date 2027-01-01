# Tutorial 03 — Content engineering: typed modules, one registry, zero CMS

*Part 3 of 12. The data model of the curriculum.*

## The choice: content-as-code

Three options existed for the curriculum: a CMS, markdown files, or typed TypeScript
modules. We chose TypeScript, and the reasons are the architecture:

- **Types are the first validator.** A lesson missing `keyPoints` fails `tsc` before it
  fails a learner. Add the structural rules (≥2 cross-triad views, rubric length) and the
  compile+validate stack catches almost every authoring mistake at edit time.
- **Zero content reads at runtime.** Content pages are pure functions of imported modules —
  they render statically on Vercel's CDN with no database in the request path.
- **Refactors are mechanical.** Renaming a field is one codemod away because everything is
  one language. A CMS makes the same change a migration.
- **Forking the school is `git clone`.** No admin UI, no export/import stories.

The cost: authors write TS. Mitigated by the shape — every file is data, no logic.

## The type layer (`src/content/types.ts`)

One file holds every interface. The load-bearing ones:

```ts
interface Lesson {
  slug: string; track: Track; stage: number;
  title: string; tagline: string; minutes: number;
  objectives: string[];
  sections: { h: string; p: string[]; bullets?: string[];
              table?: { head: string[]; rows: string[][] } }[];
  keyPoints: string[];
  attack?: { tactic: string; techniques: [string, string][] };
  cross: Partial<Record<Track, string>>;   // ≥2 enforced by the gate
  lab: { title; brief; steps; artifact; rubric };
  related: string[];
}
```

Design notes:

- **Sections as structured data** (not markdown strings): paragraphs, bullets, tables. The
  renderer maps them to components; React escapes everything; no markdown parser
  dependency, no XSS surface.
- **`attack.techniques` as tuples** `[id, note]` — the gate checks the ID against the
  catalog (`attackById`), so a typo'd technique ID fails CI.
- **`cross` partial but gated** — the type says optional, the validator says ≥2. Types
  catch structure; the gate catches pedagogy.
- **Quiz questions stay flat** (`topic, q, o, a, w`) — five fields, one file per track, no
  nesting. 300 questions in three files beat 300 files in three folders.

## The registry pattern (`lessons.ts`, `quiz.ts`)

Three per-track lesson files export arrays; the registry concatenates and builds lookup
maps:

```ts
export const allLessons = [...redLessons, ...blueLessons, ...purpleLessons];
export const lessonBySlug = Object.fromEntries(allLessons.map(l => [l.slug, l]));
export const lessonsByTrack = (t) => allLessons.filter(l => l.track === t);
```

Everything downstream — pages, validator, XP derivation — consumes the registry, never the
raw arrays. Adding a track (green? an "exec" track?) means one new file and one registry
line.

## The slug contract

Slugs are `r-`, `b-`, `p-` prefixed (`r-lifecycle`, `b-sigma`, `p-loop`) — the prefix
disambiguates in logs, progress data, and quiz topics. Rules, enforced socially and by
the validator:

1. **Immutable once shipped** — progress rows reference slugs.
2. **Keystroke-friendly** — they appear in URLs and APIs.
3. **Prefix + kebab** — no digits (they're fine, but consistency keeps regexes honest).

## Reference data (`attack.ts`, `glossary.ts`, `casebook.ts`)

- **ATT&CK catalog**: 14 tactics, each with techniques as `[id, name, telemetry-note]`
  triples, plus derived `attackById`. The telemetry note is the point — it's the defender's
  question, answered per technique. Honest labeling: the file says "recent Enterprise
  versions; check the live matrix when planning" rather than pretending daily sync.
- **Glossary**: flat `{term, def}` pairs, sorted at render time. 116 terms, each one line —
  the format IS the value proposition (no filler definitions).
- **Casebook**: `{year, name, actor?, summary, attack[], triad{red,blue,purple},
  reporting[]}`. The `reporting` line names public sources without fabricating URLs; the
  triad readings are the program's analysis, attributed as such.

## Configuration-like data (`tracks.ts`)

Track metadata, XP values, and levels share one file — and the XP identity becomes
checkable: `levels[last].min === 54×15 + 54×10 + 12×25`. When the validator checks that
arithmetic, curriculum design and progression math can't drift apart.

## What we'd tell a fork

Copy the pattern, not the prose: define your types file first, keep files as pure data,
build a registry, write the validator before you write more than five lessons (part 11),
and resist the CMS until content changes hurt more than code changes.

**Next:** [Tutorial 04 — Writing lessons that don't feel templated](part-04-writing-lessons.md).
