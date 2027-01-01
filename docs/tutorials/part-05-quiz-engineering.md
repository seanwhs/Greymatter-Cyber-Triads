# Tutorial 05 — Quiz engineering: 300 questions, a pass line, and a weakness-weighted arena

*Part 5 of 12. Assessment as a system, not an afterthought.*

## The question format

Flat and boring on purpose:

```ts
{ topic: "r-lifecycle", q: "...", o: ["...", "...", "..."], a: 0, w: "why" }
```

Five fields. `topic` is the lesson slug (the join key to everything), `o` is 3–5 options,
`a` the answer index, `w` the explanation. The validator enforces: ≥5 questions per lesson,
≥3 options, answer index in range, explanation present. Three options beat five when the
distractors are real — wrong answers written by someone who understands *why they're
tempting*.

## The distractor discipline

The difference between a quiz and a trivia game is the wrong answers. Rules we wrote by:

1. **Every distractor is a real misconception.** "Coverage score 2 means…" with distractor
   "no telemetry exists" — that's the score-0 learner's actual confusion.
2. **No joke options.** Humor costs credibility at exactly the wrong moment.
3. **The `w` line teaches.** It doesn't repeat the answer; it explains the *reasoning* the
   correct option encodes ("RoE is the contract for behaviour, and every ambiguity is
   treated as a no until it is written down").
4. **Options are parallel in length and register** — the correct answer shouldn't win by
   being longest (the classic tell).

## Coverage math

270 lesson questions (5 × 54) + 30 cross-triad arena questions = 300. The 30 arena
questions are special: each requires reasoning about *how the sides interlock* (bucket
routing, merge semantics, coverage illusions). They're the exam's differential item — a
learner can pass every lesson quiz and still learn from the triad round.

## The pass line and XP coupling

80% pass, +10 XP, once per topic. The "once" is server-enforced (part 8): the first
passing run banks XP; retakes record history without re-awarding. This made retakes free
of incentive weirdness — you retake to learn, not to farm.

## The quiz engine (client)

`components/lesson/quiz-block.tsx`: shuffled order, immediate feedback, explanation panel
on every answer, honest score card at the end listing every question with its reasoning.
Two deliberate choices:

- **No timer.** Timers measure anxiety; the product teaches reasoning.
- **Retake re-shuffles.** Order effects are real; a retake that's identical is a memory
  test, not understanding.

## The weakness-weighted arena

The arena (`components/quiz/arena.tsx`) builds each 10-question run from a pool where
**unbanked topics appear twice** and every run includes 3 cross-triad questions. The
weighting reads from the progress store — the same facts the server knows. Effectively a
poor man's spaced repetition: what you haven't banked shows up more, what you've banked
keeps the denominator fresh.

Lifetime arena correct answers feed a badge (30 = Arena Veteran). Arena runs record
`mode: "arena"` so the server can treat them separately from lesson quizzes (no XP, no
pass line — they're drills).

## What the arena does NOT do

- **No leaderboards on speed.** The leaderboard is XP-based; the arena is practice.
- **No adaptive difficulty claims.** The weighting is a heuristic, not IRT. Honest
  labeling in the UI: "weighted toward unbanked topics", full stop.
- **No streak shaming.** Streaks exist in games (where they're fun), not in the arena.

## Authoring workflow for scale

Write questions *after* the lesson, from the key points and the cross-triad views — they're
the testable claims by construction. One question per key point (usually), one per cross
view, and one that requires joining two sections. If a key point can't become a question,
it's not a key point — edit the lesson.

**Next:** [Tutorial 06 — Scaffolding the Next.js 16 app](part-06-scaffolding-nextjs.md):
App Router, Tailwind v4, the shadcn subset, and the lesson renderer.
