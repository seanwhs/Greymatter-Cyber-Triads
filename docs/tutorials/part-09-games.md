# Tutorial 09 — Games and judgment drills: four games that train decisions

*Part 9 of 12. Practice that measures reasoning, not recall speed.*

## The design thesis

Quizzes test whether you remember the lesson. Games test whether you *decide* like the job
demands — with incomplete context, under time pressure you impose yourself, and with
explanations attached to every outcome. Four games, four judgment surfaces:

| Game | Judgment | Data |
|---|---|---|
| **Triad Duel** | Which move best serves the loop? | 24 scenes × 3 moves (one per side) |
| **Signal or Noise** | Call the telemetry line | 24 synthetic lines with verdicts |
| **Chain Builder** | Order a coherent attack chain | 8 ATT&CK chains, shuffled |
| **Detection Golf** | Pick the rule with fewest FPs | 12 holes × 3 rules |

All four share the same UX skeleton (progress bar, pick → reveal why → next), so the
learning pattern is consistent even as the content rotates. All data lives in
`src/content/games.ts` — one typed file, validator-checked shapes.

## Triad Duel: the site's thesis as a game

Every card shows a program scene and three candidate moves tagged RED/BLUE/PURPLE. The
best move isn't "your side's" — it's the one that closes the loop: produces shared
artifacts, protects analyst trust, classifies the gap into a bucket, defers to the
approval protocol.

Writing the cards was the pedagogical work: each scene had to have a *plausible wrong
answer* that a real team would pick ("Post 'EDR beaten' in the group chat"), and the `why`
line has to teach the principle, not just declare the winner ("Every failed variant is the
highest-quality tuning input that exists — a design lesson, not a scoreboard").

The wrong-move tagging (who proposed it) is deliberate comedy — red proposing to not log,
purple proposing a bottleneck — because the anti-patterns are real and recognizable.

## Signal or Noise: triage reps

24 synthetic log lines (Windows events, Sysmon, DNS, cloud sign-ins, Linux auditd, SOAR
actions) called suspicious/benign, with streak scoring. The craft was in the `why` lines:

- Suspicious lines name the **join** ("parent-child plus -enc is the join", "periodicity +
  first-seen is the C2 join") — the game teaches that single fields never convict.
- Benign lines teach the FP families (GPO task deployments in change windows, marked
  canary artifacts, service-account type-3 logons).

Two lines are special: the marked-canary "incident" and the GPO-in-window false positive —
both train the *recognition* patterns the lessons insist on, in a game where the learner
has just been burned by the opposite pattern.

## Chain Builder: tradecraft as sequence

Eight chains (phish-to-ransomware, state-aligned, cloud identity, malvertising, edge
device, Kerberoast-and-roam, insider, agent-runtime case study), steps shuffled; the
learner taps them into order, adjusts with arrows, checks. Wrong placements highlight
red/green per position; the note line delivers the chain's lesson ("Patient access via
trusted channels, quiet collection, slow exfil").

Implementation note: `shuffled` is memoized per case, placement state is indices into the
shuffle (not the steps), so replaying a chain truly reshuffles. The agent-runtime chain is
labeled case-study-level — consistent with the safety frame (part 10).

## Detection Golf: the rule-writer's eye

Twelve holes. Each shows a behavior to catch and three rules; the best one is always the
**join** — multiple independent signals (baseline + context + sequence) — while the
distractors are the classic failures (single-field logic, name-matching, blocklist
reliance). Scoring is strokes: wrong picks accumulate, and the score card converts to a
verdict ("Perfect round — eagle eyes").

The holes double as mini-detection-lessons: "alert on tasks named like Windows updates"
loses to "action path user-writable AND creator outside change window" — the same lesson
`b-detection` teaches, made playable.

## Why games don't award XP

Deliberate: arena and games are drills; the XP ledger counts lessons/quizzes/katas only.
Games are for the loop you run with yourself; XP is for the loop the program can verify.
(The arena does count lifetime correct answers toward one badge — activity, not authority.)

## Data-shape validation

The validator checks every game's shape: duel cards have exactly 3 moves with `best` in
range and a `why`; signal cases have valid verdicts; chains have ≥4 steps; golf holes have
3 options with a valid `best`. One broken edit fails CI — the games can't silently rot.

**Next:** [Tutorial 10 — Casebook, catalog, glossary, paths](part-10-library.md): building
the reference layer honestly.
