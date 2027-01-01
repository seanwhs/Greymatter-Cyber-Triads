# Tutorial 02 — Designing the curriculum: the grid, the views, the labs

*Part 2 of 12. How 54 lessons got planned before a single one was written.*

## Start from the reader, not the topic list

The failure mode of training sites is topic lists: authors dump what they know, order it
alphabetically, and call it a curriculum. We started from reader journeys instead — the
seven role paths shipped in `/paths` were designed *before* the lessons, as sketches. If a
lesson couldn't earn a slot in at least one journey, it was a nice essay, not curriculum.

The journeys forced sequencing questions the topic list would have hidden: does a SOC
analyst need detection-engineering depth before triage math? (No — loop first, triage
second, detection lifecycle later.) Does a red operator need sensor awareness before
stealth? (Yes — you can't reason about stealth without knowing what the sensor records.)

## The three tracks as three verb sets

Each track got a verb set that shaped its stage names:

- **Red**: plan → access → move → achieve → evade → *prove*. Note the last verb: the red
  track ends in evidence and handoff, not in exfil. That ordering IS the triad philosophy.
- **Blue**: know → see → join → decide → act → improve. The blue track's last stage is
  metrics, mirroring red's reporting — both tracks end by feeding the loop.
- **Purple**: contract → cover → hunt → simulate → engineer → institutionalize. The purple
  track starts with a working agreement and ends with a platform, because purple without
  continuity is a heroic season.

## The stage grid constraints

Fixed structure, not vibes: 6 stages × 3 lessons per track. Constraints do real work:

- Three-per-stage forces **triads of ideas** — if a stage only has two strong lessons,
  the third one surfaces what you were too lazy to teach.
- Six-per-track keeps each track ~4–6 study hours of core reading plus labs.
- The grid is validated (`6 stages × 3 lessons per track` is a check in
  `scripts/validate.ts`) — the structure can't silently rot.

## Cross-triad views: the anti-silo mechanism

The defining feature: every lesson carries `cross: { red?, blue?, purple? }` — one-to-two
sentences per side saying what that side *does* with the lesson. Rules we set:

1. At least two of three sides, validated by the gate.
2. The lesson's own side may appear (usually as a reflexive instruction: "red: log the
   channel design, not just the actions").
3. No views repeating the lesson body — each must be an *action* the named side takes.

Example from `r-bridge` (the handoff lesson): blue's view is "Ask for the joined timeline
as a deliverable, not a favor" — an instruction, not a summary. That's the register.

## Labs as artifacts

Every lesson ends with a lab: `brief → steps → artifact → rubric`. The artifact line is
the design center — it names the deliverable ("Operator log + joined timeline",
"Canary battery + presence matrix") so the lesson's practice has a product. The rubric is
three checkable claims, not adjectives ("Budget is stated before execution and
respected throughout").

Katas (part 9's sibling) then grade these artifacts as checklists. Lesson lab → kata
checklist is a deliberate two-step: lessons teach, katas certify.

## Sequencing the hard topics

Two ordering decisions deserve honesty:

- **RoE/ethics in stage 0 of red** and the ethics page gating stage 2. Safety framing
  can't be a footnote; it's load-bearing for everything downstream (see
  `r-ethics` and `/ethics`).
- **Impairment taught as consequences-only**, late in red (stage 4) — late enough that
  learners understand telemetry first, framed so that predicting what breaks is the
  skill and executing is out of scope.

## Writing order that worked

1. Stage names + blurbs per track (the grid).
2. Lesson titles + taglines per stage (the promise).
3. Cross-triad view drafts (they force you to know why the lesson exists).
4. Sections + key points (the body).
5. Labs (the practice), objectives (retro-fit to match reality), then quizzes (part 5).

Objectives last sounds backwards; it isn't — objectives written before content become
fiction. Write the content, then state honestly what it teaches.

**Next:** [Tutorial 03 — Content engineering](part-03-content-engineering.md): turning the
grid into typed TypeScript that compiles, renders, and validates.
