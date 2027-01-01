# Tutorial 04 — Writing 54 lessons that don't feel templated

*Part 4 of 12. The writing system behind the curriculum.*

## The template trap

Structured content risks sameness: every lesson sounds the same, reads like a form, and
learners tune out by lesson five. The fix isn't abandoning structure — it's making the
structure carry *registers* that rotate. Three sentences of rules did more for voice than
any style guide:

1. **Sections argue, they don't list.** Every section opens with a claim ("Hop discipline
   keeps the scorecard honest"), then earns it.
2. **Concrete beats exhaustive.** One worked example ("a payload renamed as a backup agent
   defeats name-based alerting at zero cost") outvalues five bullet generalities.
3. **Every lesson has a signature table.** If the lesson's core insight can't compress into
   a 3×3 table, the insight isn't sharp enough yet.

## The section rhythm

Most lessons landed on a 3–4 section arc:

- **Frame** — what the thing actually is, stated sharper than the obvious (stealth as a
  "discrimination failure", impairment as "breaking what the defense can know").
- **Mechanics** — the families/axes/stages, usually the signature table.
- **Consequence** — what this means for the reader's side, with the telemetry story.
- **Practice hook** — handing off to the lab.

The frame section is where lessons live or die. "What Stealth means" opening with "Stealth
is not the art of hiding; it is the art of looking like everyone else" sets a register the
table can't. Spend the best sentence of every lesson there.

## Cross-triad views as voice enforcers

The `cross` fields do double duty: they're the anti-silo mechanism *and* the anti-template
mechanism. Writing "what blue does with this" for a red lesson forces a viewpoint, and
viewpoints are what make pages feel authored. The register rule (imperative to the named
side) keeps them punchy: "blue: Build the source-role matrix for your estate — it is an
afternoon of work and it out-detects a shelf of signatures."

## Key points as the recall contract

Five key points per lesson, each a claim a flashcard could test:

- Bad: "Lateral movement is important."
- Good: "Source-host × target-role relationships are the defense's highest-value lateral
  sensor."

The flashcards component (part 6) uses these directly, so the key-point layer doubles as
the review layer. Writing them as testable claims made the flashcard feature free.

## Lab design: artifact first

Write the **artifact line** before the steps. "Operator log + joined timeline" is the
lesson's practice thesis; steps are just how you get there. Rubrics are three checkable
claims — if a rubric line can't be verified by a reviewer looking at the artifact, it's a
vibe, not a criterion.

## The safety frame, applied during writing

The editorial rules (no working bypass code, impairment as consequences, phishing as
process) were applied as *writing constraints*, not afterthoughts:

- Stealth lessons describe **what telemetry shifts**, never what tool to run.
- The impairment lesson's lab writes a **runbook**, not a technique ("execution sections
  marked 'not run'").
- Every offensive lesson's consequence section **is** the blue view — safety framing and
  pedagogy turned out to be the same constraint.

## Volume strategy that kept quality up

54 lessons is a lot of prose. The discipline that held:

- **Word budget ~230–300** per lesson. Density over breadth; taglines carry the pitch.
- **Write per stage, not per track** — three lessons that share a stage keep each other
  honest (stage 1 of red: OSINT → recon → access form one argument).
- **The validator as spell-check for pedagogy**: ≥2 cross views, ≥3 key points of presence,
  lab present. Mechanical checks let the writer's energy go to the frame sentence.

## Honest limits

- Some lessons read better than others; the trade-off was shipping the grid complete. The
  fix loop is content PRs, not waiting for perfection.
- Tables occasionally compress too hard — that's the density budget doing its job.
- Cross-triad views for a lesson's own track sometimes echo the body; acceptable, flagged
  by register.

**Next:** [Tutorial 05 — Quiz engineering](part-05-quiz-engineering.md): 300 questions,
the pass line, and an arena that targets weakness.
