# Tutorial 01 — Product definition: from three silos to one loop

*Part 1 of 12 in "Building Greymatter Cyber Triads". Start here for the thinking; later
parts do the building.*

## The problem we were building against

Security education comes in three flavors, and they rarely speak. Offense courses teach
tradecraft with no telemetry conversation. Defense courses teach tools detached from
adversary behavior. Purple-team content is either a vendor deck or a coverage spreadsheet
nobody updates. A learner can finish all three and still not know what a red team owes a
blue team, or what a blue team owes the next engagement.

We didn't want to build three sites stapled together. The product insight was a single
organizing object: **the Closed Feedback Loop** — hypothesize → simulate → inspect →
engineer → retest. Every lesson, on every side, has to say what the loop does with its
content. That one sentence became the product definition.

## The product decisions, in order

1. **Three tracks, one discipline.** Red = offense as measurement. Blue = defense as
   engineering. Purple = the connective function. Not three curricula — one grid.
2. **Cross-triad views are mandatory.** Every lesson carries "what the other sides do with
   this". We made it a validation gate (≥2 of 3 sides present), not a style hope.
3. **Labs produce artifacts, katas grade artifacts.** If a lesson can't produce something a
   reviewer could read — a plan, a manifest, a rule, a timeline — it isn't a lesson, it's a
   lecture. The same artifact discipline powers the grading layer.
4. **Conceptual tradecraft only.** No working bypass code, no payload engineering, phishing
   at campaign-process level, impairment as consequences-only. Written into the ethics page
   and enforced as an editorial rule.
5. **Runs with zero services.** Guest mode and a demo store mean a fresh clone is a working
   school. Clerk and Neon are upgrades, never dependencies. This decision shaped everything
   downstream (see parts 7–8).
6. **Free-tier deployable.** GitHub + Vercel + Neon + Clerk at $0. That forced static-first
   rendering and tiny, boring API routes — both of which turned out to be the right call for
   quality, not just cost.

## The grid, on one page

```
        Stage 0          Stage 1          Stage 2          Stage 3            Stage 4            Stage 5
RED   Foundations      Recon & Access   Foothold &       Cloud &            Stealth &          Evidence &
                                        Movement         Objectives         Sensors            the Bridge
BLUE  Defender's       Telemetry &      Network &        Detection          Forensics &        Operations &
      Foundations      Pipelines        Identity         Engineering        Response           Growth
PURP  The Purple       Telemetry        Structured       Safe Simulation    Engineering        Program &
      Model            Coverage         Hunts                               & Retest           Growth
```

Six stages per track, three lessons per stage: 18 lessons per track, 54 total. The stage
names deliberately rhyme across tracks where the disciplines meet (telemetry appears in all
three; "operations/growth" closes every track) — that's the "one discipline" claim made
visible in the navigation.

## What we explicitly rejected

- **Video-first**: wrong medium for reference-heavy material; text+tables+labs survives
  forks and offline study.
- **An LMS**: cohorts and grading queues are v2; shipping the school first got the content
  quality bar up earlier.
- **Live lab ranges**: they expire, cost, and gate learning on infrastructure. Artifacts
  and rubrics give the same review value for $0.
- **A "hacker playground"**: the safety architecture (part 10 of the security doc) is the
  opposite of a playground — engagement-process level only.

## Success measures we committed to

- A content validator that makes broken content fail CI (part 11).
- An XP identity that's arithmetically checkable: `xp = 15·lessons + 10·quiz-passes +
  25·katas`, with the top level exactly equal to the theoretical maximum.
- A learner milestone per role path that produces a reviewable artifact.
- Deploy from push to live in under 15 minutes.

## Your takeaway if you're building your own school

Define the *one object* your pedagogy orbits (ours: the loop with its five artifacts).
Then make your non-negotiables machine-checkable. Every decision above survived contact
with production because it could be phrased as a gate, not a preference.

**Next:** [Tutorial 02 — Designing the curriculum](part-02-curriculum-design.md): how the
54-lesson grid got filled without becoming a template farm.
