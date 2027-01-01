# Tutorial 10 — The library: casebook, ATT&CK catalog, glossary, role paths

*Part 10 of 12. Reference layers that earn their navigation slots.*

## The casebook: real incidents as triad lessons

Fourteen entries, each a documented intrusion or failure retold through three questions:
what should red emulate, what should blue have caught, what should purple test. Sources
are public reporting (vendor analyses, CISA advisories, corporate disclosures) — named in
each entry's `reporting` line without fabricated URLs. The triad readings are explicitly
the program's analysis, not the sources' words.

The arc was chosen to teach *change*: Mirai (commodity automation) → NotPetya (supply
chain + destruction) → SUNBURST (patient stealth) → Kaseya (trust compounding) → Log4Shell
(cheap paths collect crowds) → Lapsus$ (the human layer) → MOVEit (data inventory) → 3CX
(second-order supply chain) → Snowflake (token replay at scale) → the CrowdStrike outage
(*detection pipeline failure as an incident*) → Salesloft Drift (OAuth trust) → Shai-Hulud
(developer identity) → voice phishing (human, again) → agent runtimes (the new trusted
execution).

The CrowdStrike entry is the honest outlier: not an attack, a resilience failure of the
detection supply chain itself. Including it says something about what the program values.

Every entry's `attack` line lists ATT&CK highlights as data; the gate doesn't validate
these against the catalog (case summaries paraphrase techniques), but the structure keeps
the ATT&CK habit in the reading.

## The ATT&CK catalog: a defender's answer per technique

`attack.ts`: 14 tactics, ~140 techniques, each as `[id, name, telemetry-note]`. The note
is the product — "what would this look like in my telemetry?" answered per technique
("process-access rights anomalies — the highest-value endpoint rule"). The page renders
one table per tactic with an era note ("recent Enterprise versions; check the live matrix
when planning") — honest about drift rather than pretending daily sync.

The catalog exists for three consumers: lessons cite it (validator-checked), the reference
page renders it, and `attackById` powers the lesson-page technique cards. One file, three
uses — the same economy as the rest of the content layer.

## The glossary: 116 one-line definitions

Format is the feature: every definition is one sentence, no filler ("Erlang-C: queueing
math for staffing; near saturation, wait time explodes non-linearly — headroom is a
control"). Terms were harvested from the lessons' own vocabulary during writing — the
glossary is the curriculum's index, not a generic dictionary. New terms get added when a
lesson coins one; the validator's ≥100 check is a floor, not a target.

## Role paths: journeys with milestones

Seven paths (SOC analyst, detection engineer, threat hunter, purple lead, red operator,
cloud defender, program owner), each:

- `steps`: ordered lessons with a per-step "why" line — sequenced for the job, not the
  table of contents;
- `milestone`: the artifact that proves readiness ("Ship three rule+runbook pairs with
  replay evidence and a passing variant battery").

The paths were sketched before the lessons (part 2) and validated after: the gate checks
every step ref resolves. Cross-track mixing is the point — the detection-engineer path
includes `p-variants` and `p-gap`; the red-operator path includes `b-*` telemetry lessons.
One-discipline claim, made operational.

## The tools: five calculators that state assumptions

Log volume (events → GB → $ by tier), triage queue (Erlang-C intuition with the
saturation warning), chain-detection probability (coverage scores → catch odds, with the
honest "rough model, real intuition" caveat), hunt cost, blind window. Every calculator
prints its assumptions under the results — the lessons insist on stating assumptions, so
the tools model the behavior.

## Reference pages as thin renderers

All four library pages are server components doing zero computation beyond sorting/
grouping: casebook entries in order, catalog grouped by tactic, glossary sorted A→Z, paths
as cards. The content files carry all the weight — pages are projections. This is what
lets the docs claim "content growth = data files + validate gate; no migrations".

## Attribution discipline

Public reporting is summarized, not copied; analysis is attributed; sources are named
without invented URLs; the agent-runtime entry is labeled "an evolving theme, not settled
history". The casebook's credibility is the program's credibility — treat it like a
research artifact, not content marketing.

**Next:** [Tutorial 11 — Gates](part-11-gates.md): the validator, the XP identity, and CI
that fails loudly.
