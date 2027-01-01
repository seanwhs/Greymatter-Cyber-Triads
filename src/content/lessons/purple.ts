import type { Lesson } from "../types";

export const purpleLessons: Lesson[] = [
  {
    slug: "p-model",
    track: "purple",
    stage: 0,
    title: "The purple team model & the triad contract",
    tagline: "Purple is not a color on an org chart — it is a working agreement that red's evidence becomes blue's improvements.",
    minutes: 25,
    objectives: [
      "Define purple as a function, not a headcount",
      "Write the triad contract: artifacts, cadence, and escalation between sides",
      "Explain why purple fails when it becomes a third silo",
    ],
    sections: [
      {
        h: "A function, not a team",
        p: [
          "Purple is the connective function that converts offensive evidence into defensive improvement — performed by a dedicated team, by a rotation, or by two sides agreeing to work in the same room. The test of purple-ness is not who does it but whether the loop runs: red executes, both sides inspect telemetry together, engineering fixes the gaps, and the retest proves the fix. A 'purple team' that runs its own engagements and files its own reports is just a second red team with better branding; the function lives in the shared artifacts, not the job title.",
          "The model has a failure mode to design against: purple as bottleneck. If every red finding must pass through one purple analyst to reach blue, the loop's throughput is that analyst's calendar. Distribute the function: red packs evidence consumably, blue consumes it directly, purple owns the protocol and the scoring — not the courier work.",
        ],
        table: {
          head: ["Anti-pattern", "Why it fails", "Fix"],
          rows: [
            ["Purple as courier", "Bottleneck; details die in translation", "Red→blue direct with shared artifacts"],
            ["Purple as second red team", "Duplicates offense, defense unchanged", "Own protocol + scoring, not engagements"],
            ["Purple as report factory", "Documents without fixes", "Measure gap closure, not page count"],
          ],
        },
      },
      {
        h: "The triad contract",
        p: [
          "The contract is one page and signed behaviorally: what red delivers (operator log, technique tags, UTC, artifacts — within 24h), what blue delivers (telemetry exports for the engagement window, detection layer, tuning time), what purple delivers (joined timeline within 5 days, four-bucket gap analysis within 10, retest calendar), and the cadence (monthly drills, quarterly retests, annual program review). The contract's enforcement is the metrics review: artifact lateness shows up as loop-latency metrics, and the conversation stays professional because it is numeric.",
        ],
        bullets: [
          "Contract = deliverables + deadlines + cadence, one page",
          "Enforced by loop metrics, not by goodwill",
          "Distribute the function; purple owns protocol and scoring",
        ],
      },
      {
        h: "Why the triad beats three silos",
        p: [
          "Three silos produce three impressive reports and zero improvements: red collects findings, blue collects alerts, purple collects documentation — and nothing joins. The triad produces one shared object: the joined timeline with coverage scores, which all three sides read differently but act on together. That shared object is the whole management insight of the purple model — one measurement, three agendas, one roadmap.",
        ],
      },
    ],
    keyPoints: [
      "Purple is a function measured by the loop, not a job title",
      "The triad contract: deliverables, deadlines, cadence — one page, enforced by metrics",
      "Distribute the work; purple owns protocol and scoring, not courier duty",
      "One shared object (joined timeline + scores) aligns three agendas",
    ],
    cross: {
      red: "You are half the contract: evidence within 24h, packed consumably, or the loop stalls at step one.",
      blue: "You are the other half: telemetry exports and tuning time are contract deliverables, not favors.",
      purple: "Own the protocol and the scoring integrity — the function fails the day scores become negotiable.",
    },
    lab: {
      title: "Draft the triad contract",
      brief: "Write the one-page contract for the lab program: deliverables, deadlines, cadence, and the metric that enforces each line.",
      steps: [
        "List red, blue, purple deliverables with deadlines",
        "Set the cadence (drills, retests, review)",
        "Attach the enforcing metric to each line",
        "Get it signed behaviorally: first month's calendar filled",
      ],
      artifact: "One-page triad contract + first-month calendar",
      rubric: [
        "Every deliverable has an owner and deadline",
        "Every line has an enforcing metric",
        "Calendar shows the cadence concretely",
      ],
    },
    related: ["p-loop", "r-bridge", "b-loop"],
  },
  {
    slug: "p-loop",
    track: "purple",
    stage: 0,
    title: "The closed feedback loop",
    tagline: "Hypothesize → simulate → inspect → engineer → retest — and the artifacts that prove each step happened.",
    minutes: 30,
    objectives: [
      "Run the loop's five stages and their mandatory artifacts",
      "Score coverage 0–4 with the variant matrix",
      "Re-enter the loop via the four-bucket gap tree",
    ],
    sections: [
      {
        h: "Five stages, five artifacts",
        p: [
          "The loop is the purple method: (1) Hypothesize — 'technique X should be visible in telemetry Y' — written as a testable statement with its success criterion; (2) Simulate — execute the technique safely (atomic or full-chain, in scope, logged); (3) Inspect — jointly read the telemetry: did the event arrive, parse, alert, and route? (4) Engineer — fix what failed: onboard the source, repair the parser, tune the logic, fix the routing; (5) Retest — re-run the same technique and prove the score moved. Each stage has a mandatory artifact: hypothesis card, execution manifest, inspection result, engineering ticket, retest score. The artifacts are the loop — conversations without artifacts are meetings.",
        ],
        table: {
          head: ["Stage", "Artifact", "Owner"],
          rows: [
            ["Hypothesize", "Hypothesis card (technique, telemetry, criterion)", "Purple"],
            ["Simulate", "Execution manifest (UTC, IDs, artifacts)", "Red"],
            ["Inspect", "Inspection result (arrived/parsed/alerted/routed)", "Joint"],
            ["Engineer", "Ticket with owner + fix class", "Blue/Eng"],
            ["Retest", "Score 0–4 + variant matrix row", "Purple"],
          ],
        },
      },
      {
        h: "The four-bucket re-entry",
        p: [
          "When inspection finds a failure, the gap tree classifies it: Missing Telemetry (the event never existed — onboard the source), Broken Parsing (event exists but fields are wrong — fix the normalizer), Flawed Logic (event parsed but the rule missed it — tune or write), Broken Routing (rule fired but nobody saw — fix routing/ownership). The bucket decides the fix and the fix's owner, which is why the classification is mandatory: 'it failed' is not actionable, 'broken parsing on field X for source Y' is a ticket with an ETA.",
          "Coverage scores make progress visible: 0 no telemetry, 1 telemetry nobody watches, 2 alert untuned, 3 alert tuned and triaged, 4 detected plus automated or playbook response. The variant matrix tracks evasion-awareness per technique: score each variant family (base, masqueraded, obfuscated, renamed) — a technique covered only in its base form is a score with an asterisk, and the matrix is where the asterisk lives.",
        ],
        bullets: [
          "Every loop turn ends with a retest — the score diff is the ROI",
          "Four buckets: missing telemetry, broken parsing, flawed logic, broken routing",
          "Variant matrix: coverage per variant family, not just the base technique",
        ],
      },
      {
        h: "Loop health",
        p: [
          "Measure the loop itself: turns completed per month, artifact latency per stage, score deltas per technique, and the bucket distribution (a program stuck in missing-telemetry needs collection work, not more simulations). Loop health is the program's KPI — it converts 'we do purple teaming' from a claim into a number leadership can fund.",
        ],
      },
    ],
    keyPoints: [
      "Five stages, each with a mandatory artifact and owner",
      "Gap tree: telemetry / parsing / logic / routing — the bucket picks the fix",
      "Coverage 0–4 plus the variant matrix; base-form-only coverage has an asterisk",
      "Loop KPIs: turns, artifact latency, score deltas, bucket distribution",
    ],
    cross: {
      red: "The execution manifest is your stage — UTC, technique-tagged, artifact-linked, delivered same-day.",
      blue: "Engineering is your stage: tickets with owners and fix classes, and the retest date reserved when the ticket opens.",
      purple: "You own stages 1, 3, 5 — hypothesis integrity, joint inspection, and the honesty of the retest score.",
    },
    lab: {
      title: "One full loop turn",
      brief: "Run one complete loop turn on a simulated technique (scheduled-task persistence) in the lab range, with all five artifacts.",
      steps: [
        "Write the hypothesis card with success criterion",
        "Execute safely; produce the execution manifest",
        "Jointly inspect: arrived/parsed/alerted/routed for each event",
        "Classify the gap (or mark score 3–4), write the ticket, set the retest date",
      ],
      artifact: "Five loop artifacts",
      rubric: [
        "Hypothesis is testable with a numeric criterion",
        "Manifest is complete (UTC, IDs, artifacts)",
        "Gap classified into one of the four buckets with a fix ticket",
      ],
    },
    related: ["p-model", "p-coverage", "p-gap"],
  },
  {
    slug: "p-coverage",
    track: "purple",
    stage: 0,
    title: "Coverage as a number",
    tagline: "Coverage is a score with evidence, a matrix with variants, and a trend with dates. Everything else is adjectives.",
    minutes: 25,
    objectives: [
      "Aggregate technique scores into program-level coverage",
      "Maintain the variant matrix and defend its asterisks",
      "Present coverage trends that survive management scrutiny",
    ],
    sections: [
      {
        h: "From technique scores to program numbers",
        p: [
          "The 0–4 scale per technique aggregates into program numbers, but aggregation hides — so slice honestly: per tactic (persistence at 2.1, credential access at 3.4), per platform (Windows 3.0, Linux 1.5, cloud 2.2), and per variant family (base techniques 3.1, evasion variants 2.0). Each slice is a different investment conversation: platform slices argue for engineering time, variant slices argue for simulation design, tactic slices argue for threat-model priorities. Publish the slices together; a single 'coverage: 78%' number is how programs learn to look good instead of be good.",
        ],
        table: {
          head: ["Slice", "Question it answers", "Audience"],
          rows: [
            ["Per tactic", "Are the boring stages covered?", "Program leads"],
            ["Per platform", "Where is the engineering debt?", "Engineering"],
            ["Per variant", "Does coverage survive evasion?", "Purple + red"],
            ["Per data source", "Which sources earn their cost?", "Architecture"],
          ],
        },
      },
      {
        h: "The variant matrix",
        p: [
          "Variant-aware coverage is the difference between a detection program and a detection illusion. The matrix rows are techniques; columns are variant families (base, masquerading, obfuscation, trusted-execution, renamed-persistence); cells are scores. The matrix exposes the asterisk: 'T1053.005 covered' often means 'the textbook schtasks line alerts.' When red replays the masqueraded variant next month and the score holds, the cell fills honestly; until then it stays marked. The matrix also drives simulation design: columns with holes are next month's battery.",
        ],
        bullets: [
          "Aggregate in slices; never one headline number",
          "Variant matrix: base coverage with an asterisk until variants hold",
          "Holes in the matrix are the simulation backlog",
        ],
      },
      {
        h: "Trends with dates",
        p: [
          "Coverage trends need dates and deltas: 'persistence 1.8 → 2.6 over Q3, driven by two onboarded sources and four tuned rules, retested 14 techniques.' The delta narrative is what survives management scrutiny — numbers without causes look like weather, numbers with causes look like engineering. Keep the retest calendar public inside the program: a score without a retest date is an opinion, and the calendar is where opinions become measurements.",
        ],
      },
    ],
    keyPoints: [
      "Slice coverage by tactic, platform, variant, source — never one number",
      "The variant matrix holds the asterisks that keep scores honest",
      "Trends need dates, deltas, and causes",
      "No retest date = opinion, not score",
    ],
    cross: {
      red: "Variant replay is your contribution to honest cells — one masqueraded variant per month keeps the matrix real.",
      blue: "Read the platform slices as your engineering backlog; the source slice is your cost review.",
      purple: "Guard the scale: the day 2s become 3s without evidence, the program's currency devalues to zero.",
    },
    lab: {
      title: "Build the sliced coverage report",
      brief: "From the loop lab's scores plus a provided historical dataset, produce the four-slice coverage report with one trend narrative.",
      steps: [
        "Aggregate scores per tactic, platform, variant, source",
        "Mark every score lacking a retest date as 'provisional'",
        "Write the one-paragraph trend narrative with causes",
        "List the three simulation designs the variant holes demand",
      ],
      artifact: "Sliced coverage report + trend narrative",
      rubric: [
        "All four slices present",
        "Provisional scores honestly marked",
        "Trend narrative cites causes, not vibes",
      ],
    },
    related: ["p-loop", "p-reporting", "b-metrics"],
  },
  {
    slug: "p-telemetry",
    track: "purple",
    stage: 1,
    title: "Endpoint telemetry coverage hunting",
    tagline: "Hunt the gaps in what you collect before hunting gaps in what you catch.",
    minutes: 30,
    objectives: [
      "Verify endpoint telemetry presence per host role and channel",
      "Test parsing integrity with canary events",
      "Produce the endpoint coverage map that feeds the loop",
    ],
    sections: [
      {
        h: "Presence before behavior",
        p: [
          "Coverage hunting starts with presence: is the channel enabled, shipping, and arriving per host role? The check is per-role because coverage is never uniform — workstations, servers, jump hosts, and CI runners drift apart with every reimage and policy change. Build the presence matrix (host role × channel × last-seen) and hunt the holes: hosts whose PowerShell channel went silent, servers missing Sysmon, fleet percentages that quietly dropped after a migration. Silence from a log source is a finding — the dashboard-of-silence principle applies to every channel.",
        ],
        table: {
          head: ["Check", "Method", "Finding it surfaces"],
          rows: [
            ["Channel enabled", "Config audit per role", "Drift after reimages"],
            ["Shipping", "Last-seen per source", "Silent agent deaths"],
            ["Arriving", "Ingest counts vs fleet counts", "Pipeline drops"],
            ["Parsing", "Canary events with known fields", "Silent schema drift"],
          ],
        },
      },
      {
        h: "Canaries for parsing",
        p: [
          "Parsing integrity is testable: inject synthetic events with known field values at the source (a benign test script generating a task-creation event with a marked name), then verify arrival with fields intact. The canary battery — one synthetic event per critical channel — runs nightly and alerts on absence or field mismatch. This is the cheapest detection infrastructure in the estate and it catches the failure mode (broken parsing) that silently disables dozens of rules at once.",
          "Behavior-level coverage comes after presence: for each technique in the threat model, does the telemetry it produces actually arrive with the fields the detection needs? The check joins the ATT&CK annotation (source, fields, analytic) with the presence matrix — techniques whose sources are present but fields are wrong are parsing tickets, not onboarding tickets.",
        ],
        bullets: [
          "Presence matrix per role × channel × last-seen; hunt the holes",
          "Nightly canary battery per critical channel; alert on absence or drift",
          "Technique coverage = sources present AND fields intact",
        ],
      },
      {
        h: "The coverage map",
        p: [
          "The output is the endpoint coverage map: per role, which techniques are observable (source + fields present), which are parsed-but-unwatched, and which are blind. The map feeds the loop directly — observable-unwatched cells are hypothesis cards, blind cells are onboarding tickets. Update the map after every fleet change; it decays like a cache, and stale maps produce confident hunts into empty telemetry.",
        ],
      },
    ],
    keyPoints: [
      "Coverage hunting = presence first, parsing second, behavior third",
      "Per-role matrices catch the drift that fleet-wide averages hide",
      "Nightly canary battery catches broken parsing before rules fail silently",
      "The coverage map decays — update after fleet changes",
    ],
    cross: {
      red: "Your per-technique telemetry expectations are the map's test cases — keep them in the same repo.",
      blue: "The canary battery is your early-warning system; fund it like detection, because it is detection.",
      purple: "Own the map's freshness; a stale map is how hunts end up testing empty pipelines.",
    },
    lab: {
      title: "Canary battery + presence matrix",
      brief: "Build the nightly canary battery for three channels in the lab range and produce the per-role presence matrix.",
      steps: [
        "Write the canary generator (benign marked events per channel)",
        "Write the arrival+field verification check",
        "Build the presence matrix for two host roles",
        "Hunt one real hole and classify it into a bucket",
      ],
      artifact: "Canary battery + presence matrix + one classified finding",
      rubric: [
        "Canaries are benign and clearly marked",
        "Verification checks fields, not just arrival",
        "Finding classified with evidence",
      ],
    },
    related: ["b-endpoint", "p-cloudel", "p-loop"],
  },
  {
    slug: "p-netel",
    track: "purple",
    stage: 1,
    title: "Network & DNS telemetry coverage",
    tagline: "The network witness needs its own coverage hunt — sensors, taps, and the statistics you can actually run.",
    minutes: 30,
    objectives: [
      "Verify network sensor placement and flow visibility per zone",
      "Test DNS/HTTP/TLS telemetry integrity with canary traffic",
      "Map which network analytics the current telemetry can support",
    ],
    sections: [
      {
        h: "Placement and visibility",
        p: [
          "Network coverage is placement-dependent: flow export configured per interface, packet sensors where east-west traffic concentrates, DNS visibility at the resolvers, cloud VPC flow at the boundaries. The placement matrix (zone × sensor × traffic class) exposes the classic holes: east-west segments with no sensors, resolver logs that skip the fallback DNS, cloud flows that never leave the provider's dashboard. Verify with test traffic — a canary beacon from a lab host through each zone proves the path end to end, and its absence is a finding with a bucket (usually missing telemetry or broken routing).",
        ],
        table: {
          head: ["Zone", "Must see", "Common hole"],
          rows: [
            ["Perimeter", "Inbound/outbound flows, DNS", "Fallback resolvers missed"],
            ["East-west", "Server-to-server flows", "No sensors on flat segments"],
            ["Cloud", "VPC flow, provider DNS", "Flow logs off 'for cost'"],
            ["Endpoints↔network join", "Per-process network events", "Agent/licensing gaps"],
          ],
        },
      },
      {
        h: "Canary traffic",
        p: [
          "Network canaries are synthetic traffic with known signatures: a DNS query with marked entropy, a periodic HTTPS beacon to a lab sinkhole, a long-connection flow with known volume. Each canary exercises one statistic (entropy, periodicity, volume baseline) and its telemetry must arrive parseable and complete. The nightly battery proves the statistics can run — because an analytics rule is only as real as the last canary that exercised its input.",
          "The analytics-support map rounds out the lesson: for each planned network analytic (beacon periodicity, DGA entropy, first-seen destinations, east-west new-pairs), does current telemetry supply the fields at the needed latency? Analytics without input support move to the backlog with a bucket classification; pretending otherwise produces hunts that quietly return nothing.",
        ],
        bullets: [
          "Placement matrix (zone × sensor × class) plus test traffic per zone",
          "Nightly canary traffic exercises each statistic end to end",
          "Analytics-support map: no field support = backlog with a bucket",
        ],
      },
      {
        h: "Feeding the loop",
        p: [
          "Network coverage findings convert like all others: missing sensors become placement tickets, broken exports become pipeline tickets, unsupported analytics become backlog entries with requirements attached. The loop's simulation stage pairs with this lesson — red's C2-rhythm drills double as network-canary exercises when both sides plan them together, and the shared execution saves a full battery run per quarter.",
        ],
      },
    ],
    keyPoints: [
      "Network coverage is placement-dependent — verify per zone with test traffic",
      "Canary traffic proves the statistics can run, nightly",
      "Analytics-support map keeps hunts honest about their inputs",
      "Share canary runs with red's C2 drills — same exercise, two outputs",
    ],
    cross: {
      red: "Your channel designs mark which statistics they'd trigger — hand that over as canary specs.",
      blue: "Fallback resolvers and 'cost-saved' flow logs are the two holes that recur everywhere; check both this week.",
      purple: "Own the canary traffic design; keep signatures marked and benign, and document every run.",
    },
    lab: {
      title: "Zone-verified canary run",
      brief: "Design and run marked canary traffic (DNS + beacon + volume) through three lab zones and verify telemetry end to end.",
      steps: [
        "Write canary specs: signature, statistic exercised, expected telemetry",
        "Run through three zones; capture the sensor views",
        "Verify fields and latency per zone",
        "Classify every gap found into a bucket",
      ],
      artifact: "Canary specs + per-zone verification + gap list",
      rubric: [
        "Canaries clearly marked and benign",
        "Each zone verified for fields AND latency",
        "Gaps classified, not just listed",
      ],
    },
    related: ["b-network", "p-telemetry", "p-loop"],
  },
  {
    slug: "p-cloudel",
    track: "purple",
    stage: 1,
    title: "Cloud & identity coverage — blind spots and cost",
    tagline: "The cloud logs everything, charges you to keep it, and lies by omission at the edges you forgot.",
    minutes: 30,
    objectives: [
      "Verify cloud audit coverage per service, region, and identity plane",
      "Hunt the cost-driven blind spots teams create deliberately",
      "Balance retention cost against coverage with a defensible policy",
    ],
    sections: [
      {
        h: "Coverage per plane",
        p: [
          "Cloud coverage hunts check four planes per provider: control plane (management actions — usually complete), identity plane (sign-ins, tokens, consents — complete but noisy), data plane (object/API access — often partial per service), and network plane (VPC flow — often off for cost). The verification is per service and region: a provider's 'we have audit logs' claim usually means the flagship services in the primary region; the edge services and secondary regions are where blind spots live. Build the service×region matrix from the provider's own audit-coverage documentation, then verify by test actions in the lab tenant.",
        ],
        table: {
          head: ["Plane", "Usually complete", "Usually blind"],
          rows: [
            ["Control", "Yes", "Rarely"],
            ["Identity", "Yes (noisy)", "Legacy auth paths"],
            ["Data", "Flagship services", "Edge services, secondary regions"],
            ["Network", "Boundaries", "Interior segments (cost)"],
          ],
        },
      },
      {
        h: "Cost-driven blind spots",
        p: [
          "The most dangerous cloud blind spots are deliberate: flow logging disabled for cost, data-plane logs sampled, retention cut to 30 days, regions excluded as 'inactive'. Each is a rational cost decision that becomes an investigation regret — the incident that touches the unsampled service or the excluded region arrives exactly once, and arrives without evidence. Hunt them by reading the cost account against the coverage matrix: every excluded service/region is a risk acceptance that someone should have signed, and most turn out to be unsigned.",
          "The defensible policy: full audit on identity and control planes (cheap, complete), selective data-plane coverage driven by threat models (the services that hold valuable data), network flow at boundaries with interior sampling, and tiered retention (hot 90d, warm 1y, cold by regulation). The policy is a table with an owner — and the cost conversation happens at the table, not during the incident.",
        ],
        bullets: [
          "Service×region matrix from provider docs, verified by test actions",
          "Every cost-driven exclusion is a risk acceptance — get it signed or undo it",
          "Full coverage on identity/control; selective data-plane by threat model",
        ],
      },
      {
        h: "Identity plane deep-dive",
        p: [
          "Identity telemetry deserves its own battery: token issuance and replay, consent grants, role assumptions, and the hybrid bridge accounts. The tests are read-only where possible (attempt role assumptions that should fail — the audit trail still lands) and the verification checks the behavioral rules fire on synthetic first-time-use events. The bridge accounts get their own canary: any interactive use should alert, and the test proves it.",
        ],
      },
    ],
    keyPoints: [
      "Verify cloud coverage per service and region — flagship claims hide edge blindness",
      "Cost-driven exclusions are unsigned risk acceptances; hunt them in the cost account",
      "Policy: full identity/control coverage, selective data-plane, tiered retention",
      "Identity battery: tokens, consents, role assumptions, bridge-account canaries",
    ],
    cross: {
      red: "Cloud chains mark every audit event they touch — that list is the coverage battery's test set.",
      blue: "The signed risk-acceptance table is your cheapest policy win: it either restores coverage or formalizes the decision.",
      purple: "Run the identity battery quarterly; bridge-account canaries are the test that catches the worst surprises.",
    },
    lab: {
      title: "Cloud coverage matrix + battery",
      brief: "Build the service×region coverage matrix for the lab tenant and run a five-test identity battery with verification.",
      steps: [
        "Build the matrix from provider docs and cost data",
        "Verify three cells with test actions",
        "Run the identity battery (read-only where possible)",
        "Classify gaps and draft the signed-acceptance table",
      ],
      artifact: "Coverage matrix + battery results + acceptance table",
      rubric: [
        "Matrix cites provider docs and cost data",
        "Battery tests verify rules, not just log arrival",
        "Every exclusion has an owner line in the table",
      ],
    },
    related: ["b-cloudlogs", "p-telemetry", "p-coverage"],
  },
  {
    slug: "p-hunting",
    track: "purple",
    stage: 2,
    title: "Structured hunts & PEAK",
    tagline: "Hunting without a framework is browsing. PEAK turns curiosity into repeatable practice.",
    minutes: 35,
    objectives: [
      "Apply the PEAK framework: perimeter, expedition, asset/known inventory",
      "Write hunt hypotheses that are testable and bounded",
      "Convert hunt output into detections and threat-model updates",
    ],
    sections: [
      {
        h: "Why structure",
        p: [
          "Unstructured hunting degenerates into whoever-shouts-loudest queries and findings that never leave the analyst's notebook. Structured hunts bound the work: a hypothesis (testable statement), a scope (which data, which window), a method (queries and joins), an exit criterion (what result means 'done'), and an output (detection candidate, threat-model update, or documented negative). The discipline matters because hunting's product is not adrenaline — it is either a durable detection or a documented negative result that saves the next hunter the same dead end.",
        ],
        table: {
          head: ["PEAK mode", "Trigger", "Output"],
          rows: [
            ["Perimeter", "Known threats, new telemetry", "Detections for known TTPs"],
            ["Expedition", "Curiosity + threat model", "Novel findings, model updates"],
            ["Asset/known", "Inventory-driven", "Environmental truths, baselines"],
          ],
        },
      },
      {
        h: "The hunt hypothesis",
        p: [
          "A good hypothesis names behavior, telemetry, and criterion: 'Service accounts interactively logging on (4624 type 2) outside provisioning windows' — behavior; 'Security logon events, joined to service-account inventory' — telemetry; 'any hit is a finding' — criterion. Bounded beats clever: hypotheses that can be answered in an afternoon keep the hunt calendar moving, and the calendar (hypothesis backlog with priorities from threat models) is what makes hunting a program rather than a hobby.",
          "The expedition mode earns its reputation for discovery, but the perimeter mode pays the rent: hunting known TTPs against new telemetry sources fills the detection layer with tested rules at a rate alert-writing never matches. Rotate deliberately; a program that only runs perimeter mode is a detection factory with a hunting budget, and one that only runs expedition mode is a research lab with an SLA problem.",
        ],
        bullets: [
          "Every hunt: hypothesis, scope, method, exit criterion, output",
          "Perimeter mode fills detections; expedition mode finds novel truth; rotate",
          "The backlog with threat-model priorities is the program",
        ],
      },
      {
        h: "Output discipline",
        p: [
          "Hunt findings convert through the loop: true anomalies become detection candidates (with the hunt data as the labeled test set), environmental truths become baselines, and documented negatives join the hunt journal — the institutional memory that prevents re-running dead ends. The hunt journal is underrated: six months in, it is the difference between a program that compounds and one that keeps re-discovering the same nothing.",
        ],
      },
    ],
    keyPoints: [
      "Structure every hunt: hypothesis, scope, method, exit, output",
      "PEAK: perimeter (known TTPs), expedition (novel), asset/known (inventory truth)",
      "Rotate modes deliberately; both extremes fail differently",
      "The hunt journal of documented negatives is institutional memory",
    ],
    cross: {
      red: "Your engagement misses are perimeter-mode backlog: techniques that sailed through are hypotheses waiting to be written.",
      blue: "Hunt findings arrive as detection candidates with labeled data — the highest-quality input your pipeline gets.",
      purple: "Own the calendar and the journal; the program compounds or resets depending on both.",
    },
    lab: {
      title: "Two hunts, two modes",
      brief: "Run one perimeter hunt (known TTP vs lab telemetry) and one asset/known hunt (service-account inventory truth) with full structure.",
      steps: [
        "Write both hunt cards (hypothesis, scope, method, exit, output)",
        "Execute and document results",
        "Convert one finding into a detection candidate",
        "Write one journal entry for a negative result",
      ],
      artifact: "Two hunt cards + results + one candidate + one journal entry",
      rubric: [
        "Cards complete before execution",
        "Conversion includes labeled test data",
        "Negative result documented honestly",
      ],
    },
    related: ["p-baseline", "p-sweeps", "b-detection"],
  },
  {
    slug: "p-baseline",
    track: "purple",
    stage: 2,
    title: "Baseline & anomaly hunts",
    tagline: "Know what normal is well enough that abnormal argues with data instead of intuition.",
    minutes: 30,
    objectives: [
      "Build entity baselines: accounts, hosts, services, and their rhythms",
      "Hunt anomalies statistically with defensible thresholds",
      "Maintain baselines through change without drowning in drift",
    ],
    sections: [
      {
        h: "Baselines as environmental truth",
        p: [
          "A baseline is a tested statement about the environment: which accounts run which binaries on which hosts at which hours; which service identities touch which APIs at what volume; which hosts talk to which destinations. Build them from clean windows (post-incident clean-up, new fleet regions, holiday troughs — any period with high confidence of health), verify with the asset/known hunt mode (does the inventory agree with the telemetry?), and version them with dates and confidence notes.",
          "Baselines power two things: anomaly detection (deviations become questions with evidence) and evasion resistance (stealth tradecraft has to mimic measured truth, not assumed truth — a payload pretending to be a backup agent fails against a baseline that knows when backup agents actually run).",
        ],
        table: {
          head: ["Entity", "Baseline content", "Anomaly signal"],
          rows: [
            ["Account", "Binaries, hosts, hours, volume", "First-time behavior"],
            ["Service identity", "APIs, rates, sources", "Rate/context shift"],
            ["Host", "Processes, destinations, ports", "New tree/pairs"],
            ["Destination", "Clients, protocols, volume", "New client classes"],
          ],
        },
      },
      {
        h: "Anomaly hunts that hold up",
        p: [
          "Statistical anomalies need defensible thresholds: percentile-based rather than magic numbers, scoped per entity class (workstations and servers deviate differently), and reviewed against ground truth (every alert logged as TP/FP — the FP log tunes the threshold). The failure mode is threshold theater: a sigma value that fires weekly and gets muted. The success pattern: anomalies route to human review with the baseline evidence attached, and the review outcome updates the baseline or the threshold.",
          "Baseline maintenance is the ongoing cost: fleet changes, new SaaS, reorganizations — baselines decay. The defense is the canary-plus-review pattern: baseline drift checks monthly, major-change triggers (migration, merger, new SaaS rollout) scheduled as baseline rebuild events, and the hunt calendar reserving expedition time for post-change anomaly waves.",
        ],
        bullets: [
          "Baselines from clean windows, verified against inventory, versioned with confidence",
          "Percentile thresholds scoped per entity class; FP log tunes them",
          "Schedule baseline rebuilds around major changes",
        ],
      },
      {
        h: "The deliverable",
        p: [
          "The baseline pack per entity class (content, version, confidence, owner) plus the anomaly rules that consume it. The pack is a program asset: red reads it to plan stealth-realistic engagements, blue consumes it in rules, and purple updates it per cycle. Baselines are the shared environmental truth that keeps all three sides arguing from the same reality.",
        ],
      },
    ],
    keyPoints: [
      "Baselines are tested environmental truth, built from clean windows",
      "They power anomaly detection AND evasion resistance",
      "Percentile thresholds per entity class; FP log tunes continuously",
      "Baseline packs are shared assets across the triad",
    ],
    cross: {
      red: "Stealth realism comes from baselines — request them before planning masquerading variants.",
      blue: "Anomaly rules consume baselines; budget review time for the FP log or the thresholds rot.",
      purple: "Own baseline versioning; the pack is your program's ground-truth store.",
    },
    lab: {
      title: "One entity baseline + anomaly rule",
      brief: "Build the service-account baseline (binaries, hosts, hours) from clean lab windows and write the first-time-behavior anomaly rule.",
      steps: [
        "Select the clean window and justify its health",
        "Build the baseline with confidence notes",
        "Write the anomaly rule consuming it",
        "Test with synthetic first-time behavior and benign drift",
      ],
      artifact: "Baseline pack + anomaly rule + test results",
      rubric: [
        "Clean-window choice argued",
        "Baseline versioned with confidence",
        "Rule tested against both synthetic classes",
      ],
    },
    related: ["p-hunting", "p-tuning", "b-triage"],
  },
  {
    slug: "p-sweeps",
    track: "purple",
    stage: 2,
    title: "IOC/IOA sweeps & pivoting",
    tagline: "One indicator, joined well, becomes a campaign map. Sweeps are where joins become journeys.",
    minutes: 30,
    objectives: [
      "Run IOC sweeps at fleet scale with hash/domain/IP sets",
      "Pivot across entities: process → host → user → network → time",
      "Turn sweep hits into scoped incidents with clean handoffs",
    ],
    sections: [
      {
        h: "The sweep discipline",
        p: [
          "A sweep is a fleet-wide query for indicators: hashes from malware triage, domains and IPs from threat intel or incidents, behavioral markers (file paths, registry keys, script patterns). The discipline: indicators carry provenance and confidence (intel feeds vary wildly in quality), queries run against the normalized schema (one sweep, every source that maps), and results triage immediately — a hash hit is a scoped host question within the hour, not a ticket for next sprint.",
          "Behavioral sweeps complement IOCs: file writes to persistence paths fleet-wide, processes with sensitive-access handles, first-seen destinations per host class. They catch what hash feeds miss (the rotated payload) and they degrade gracefully — a slightly-wrong behavioral sweep returns noise, not silence.",
        ],
        table: {
          head: ["Sweep type", "Input quality", "Best at"],
          rows: [
            ["Hash (IOC)", "High (triage output)", "Exact scope confirmation"],
            ["Network (IOC)", "Variable (intel feeds)", "Infrastructure mapping"],
            ["Behavioral (IOA)", "High (your threat models)", "Novel-variant coverage"],
            ["Config (IOA)", "High (your baselines)", "Misconfiguration + persistence"],
          ],
        },
      },
      {
        h: "Pivoting",
        p: [
          "Pivoting is the join discipline that turns one hit into a map: from process to host (what else ran there, same window), host to user (who was logged in, what did they touch), user to network (where did that identity authenticate, what did it reach), and time-window joins across entities (the campaign view). Entity resolution is the craft: matching 'jdoe' on host A, in the VPN log, and in the SaaS audit stream — which is why the normalized schema and the entity model matter before the first sweep runs.",
          "Pivot output is scoped by construction: the campaign map (entities, timeline, confidence per link) is exactly the artifact IR needs to scope the incident. Hand it off with the queries attached — reproducibility is what makes the map reviewable and the handoff trusted.",
        ],
        bullets: [
          "Indicators carry provenance and confidence; queries hit the normalized schema",
          "Behavioral sweeps degrade to noise, not silence — prefer them for novel threats",
          "Pivot with entity resolution; output = campaign map + reproducible queries",
        ],
      },
      {
        h: "Handoff and closure",
        p: [
          "A sweep that finds true positives becomes an incident with a clean handoff: campaign map, scope statement (hosts, identities, data), and the evidence queries. A sweep that finds nothing still closes with the journal entry (indicator set, sources, window, negative result) — the negative sweep is why the next similar sweep starts from memory instead of zero.",
        ],
      },
    ],
    keyPoints: [
      "Sweeps: provenance-carrying indicators, normalized-schema queries, immediate triage",
      "Behavioral sweeps catch rotated payloads; IOCs confirm exact scope",
      "Pivot across process→host→user→network→time with entity resolution",
      "Output: campaign map + queries for IR; negative results go to the journal",
    ],
    cross: {
      red: "Your operator artifacts (hashes, infrastructure) are premium sweep inputs — higher confidence than any intel feed.",
      blue: "Scope from the campaign map; re-run the attached queries to verify before declaring scope.",
      purple: "Own the entity model and the journal; both are what make sweeps compound.",
    },
    lab: {
      title: "Sweep + pivot drill",
      brief: "Given a seeded IOC set in the lab range, run the fleet sweep, pivot from the first hit, and produce the campaign map.",
      steps: [
        "Run the hash and behavioral sweeps with provenance recorded",
        "Pivot: process → host → user → network for the first hit",
        "Assemble the campaign map with confidence per link",
        "Write the handoff note with reproducible queries",
      ],
      artifact: "Sweep results + campaign map + handoff note",
      rubric: [
        "Provenance recorded per indicator",
        "Pivot chain documented with queries",
        "Map confidence honest about weak links",
      ],
    },
    related: ["p-hunting", "b-disk", "b-ir"],
  },
  {
    slug: "p-atomic",
    track: "purple",
    stage: 3,
    title: "Atomic testing & safe execution",
    tagline: "Small, reversible, logged, and boring — the four properties that make simulation safe enough to run weekly.",
    minutes: 30,
    objectives: [
      "Apply the atomic-test properties: small, reversible, logged, boring",
      "Design the safe-execution envelope: marking, canaries, teardown",
      "Integrate atomic tests into the nightly and weekly calendars",
    ],
    sections: [
      {
        h: "The four properties",
        p: [
          "An atomic test exercises one technique in isolation: small (one behavior, no chain), reversible (teardown restores state), logged (the test writes its own execution record), and boring (nothing novel — commodity technique, synthetic data, no real credentials, no real data). The properties are what make atomic tests safe enough to run continuously: a test that is small, reversible, logged, and boring can run nightly on canary hosts with nobody holding their breath.",
          "Safe execution adds the envelope: tests are marked (distinct names, synthetic identifiers — the SOC can recognize them instantly), canary-scoped (dedicated hosts or tenant subspaces), time-boxed (execution windows agreed with the SOC), and torn down (verification that nothing persisted). The envelope is the agreement with blue that lets simulations run at cadence — without it, every test is a negotiation and cadence dies.",
        ],
        table: {
          head: ["Property", "Check", "Failure without it"],
          rows: [
            ["Small", "One technique, no chain", "Blast radius unclear"],
            ["Reversible", "Documented teardown", "Persistence accumulates"],
            ["Logged", "Self-writing record", "False incidents in the SOC"],
            ["Boring", "Commodity + synthetic", "Real risk, real data exposure"],
          ],
        },
      },
      {
        h: "The atomic library",
        p: [
          "Build the library from the threat models: each technique in scope gets an atomic test with its telemetry expectation attached. Open-source atomic test frameworks provide the scaffolding; your value-add is the local envelope — the marking convention, the canary scope, the teardown verification, and the tie-in to the loop (every test maps to a hypothesis card and a coverage cell). The library grows per sprint; ten well-wrapped atomics beat a hundred raw tests nobody dares run.",
          "Cadence design: nightly canary battery (telemetry presence tests), weekly technique battery (atomic tests per host role, rotating), monthly variant replays (masqueraded forms against golden trees), and quarterly full-chain exercises (the controlled exception to 'small' — scoped, scheduled, blue-briefed). The calendar is the program's heartbeat; tests that only run when someone remembers are theater.",
        ],
        bullets: [
          "Atomic = one technique, reversible, self-logging, boring",
          "Envelope: marking, canary scope, time boxes, teardown verification",
          "Calendar: nightly presence, weekly techniques, monthly variants, quarterly chains",
        ],
      },
      {
        h: "Blue's side of the contract",
        p: [
          "Atomic tests only produce value if blue knows they exist: the marking registry is shared, the schedule is visible, and the SOC has the fast verification path ('is this a test?'). The worse failure mode is not a test causing an incident — it is a test causing a false incident that burns analyst trust in simulations, after which every future test gets argued for a week. The envelope exists to protect that trust.",
        ],
      },
    ],
    keyPoints: [
      "Atomic tests: small, reversible, logged, boring — all four or not at all",
      "Envelope: marked, canary-scoped, time-boxed, torn down",
      "Library from threat models, each test tied to a coverage cell",
      "Cadence is the heartbeat; the marking registry protects analyst trust",
    ],
    cross: {
      red: "Atomic design is where your technique fluency pays off — write tests purple can wrap in an hour.",
      blue: "Keep the marking registry current; a recognized test is a non-event, an unrecognized one is a false incident.",
      purple: "Own the envelope and the calendar; cadence is the program's product.",
    },
    lab: {
      title: "Wrap one atomic test",
      brief: "Take one technique (task persistence) and produce the fully-wrapped atomic test: marking, canary scope, teardown, telemetry expectation.",
      steps: [
        "Write the test spec with all four properties verified",
        "Define marking (names, IDs) and register it with the SOC",
        "Script the teardown with verification",
        "Run once in the canary scope and produce the manifest",
      ],
      artifact: "Test spec + marking registration + manifest",
      rubric: [
        "All four properties demonstrably true",
        "Marking registered before execution",
        "Teardown verified with evidence",
      ],
    },
    related: ["p-loop", "p-variants", "r-lifecycle"],
  },
  {
    slug: "p-variants",
    track: "purple",
    stage: 3,
    title: "Variant analysis & evasion-aware emulation",
    tagline: "The base technique passing proves one string alerts. Variants prove the detection thinks.",
    minutes: 30,
    objectives: [
      "Design variant families per technique and score them in the matrix",
      "Run evasion-aware replay without crossing into impairment",
      "Feed variant results back into detection design",
    ],
    sections: [
      {
        h: "Variant families",
        p: [
          "A variant family changes one property of a technique while keeping its intent: masquerading (name/path/arguments), obfuscation (encoding, packing), context-shifting (parent, user, timing), and infrastructure-shifting (channel, destination class). Design the families per technique from the threat models and real adversary behavior — the matrix columns come from the families, and each cell gets scored only after a live replay. The discipline that keeps variants safe: conceptual changes only (how a behavior would look), commodity implementations, canary scope, and the same envelope as any atomic test.",
          "Variant replay is the honest test of detection design: a rule matching the textbook command line fails the masqueraded variant; a rule built on parent-child plus path plausibility survives all four families. The results feed detection engineering directly — each failed variant is a rule-design lesson with labeled data attached, which is the highest-quality tuning input that exists.",
        ],
        table: {
          head: ["Family", "Property changed", "What it tests"],
          rows: [
            ["Masquerading", "Name, path, args", "Name-based logic"],
            ["Obfuscation", "Encoding, packing", "Content signatures"],
            ["Context", "Parent, user, time", "Baseline assumptions"],
            ["Infrastructure", "Channel, destination", "Reputation dependencies"],
          ],
        },
      },
      {
        h: "The line against impairment",
        p: [
          "Evasion-aware emulation stays inside stealth: it changes how activity looks, never whether the defense can know. The moment a variant would need to disable, unload, or tamper with a control, it crosses into impairment — different authority, different RoE, different risk. Design variants to be plausible-but-visible: they may evade specific logic, but the underlying events still exist in telemetry, which is exactly what makes the coverage scoring honest.",
        ],
        bullets: [
          "Variant families: masquerading, obfuscation, context, infrastructure",
          "Score cells only after live replay in canary scope",
          "Stealth only — tampering is impairment and out of bounds",
        ],
      },
      {
        h: "Feeding detection design",
        p: [
          "Variant results reshape rules: failed masquerading variants kill name-based logic and argue for tree/path analytics; obfuscation failures argue for behavior over content; context failures expose baseline assumptions worth fixing. The variant matrix becomes the detection team's design textbook — every cell a tested statement about which logic survives which realism.",
        ],
      },
    ],
    keyPoints: [
      "Variant families change one property each; design from threat models",
      "Cells score only after live replay; canary scope always",
      "Stealth-only: variants may evade logic, never blind the sensor",
      "Every failed variant is labeled tuning data for rule redesign",
    ],
    cross: {
      red: "Variant design is your stealth fluency applied safely — conceptual changes, commodity code, full logging.",
      blue: "Expect failed variants to rewrite your rules' logic class, not just their thresholds.",
      purple: "Own the matrix's honesty; a cell that scores on assumption is worse than an empty cell.",
    },
    lab: {
      title: "One technique, four variants",
      brief: "For one persistence technique, design and replay four variants (one per family) in canary scope, scoring the matrix honestly.",
      steps: [
        "Design four variants with one property changed each",
        "Verify each against the envelope (small, reversible, logged, boring)",
        "Replay and score the matrix cells",
        "Write the detection-design lesson per failed variant",
      ],
      artifact: "Variant specs + scored matrix + design lessons",
      rubric: [
        "One property per variant, intent preserved",
        "Envelope verified per replay",
        "Design lessons reference specific logic, not vibes",
      ],
    },
    related: ["r-stealth", "b-detection", "p-coverage"],
  },
  {
    slug: "p-themes",
    track: "purple",
    stage: 3,
    title: "High-value attack themes",
    tagline: "Credential theft, persistence, C2, cloud identity — the four themes where coverage buys the most dwell-time reduction.",
    minutes: 30,
    objectives: [
      "Prioritize simulation themes by dwell-time impact",
      "Design theme batteries that span techniques and platforms",
      "Measure theme coverage as a program metric",
    ],
    sections: [
      {
        h: "Why themes",
        p: [
          "Techniques are the atoms; themes are the molecules that real intrusions are made of. Four themes dominate dwell time: credential theft and reuse (how access deepens), persistence (why access lasts), command and control (how access communicates), and cloud identity (where modern access lives). Simulating by theme means batteries that chain techniques across platforms the way intrusions actually unfold — and measuring theme coverage catches the program failure where every individual technique scores 3 but no realistic sequence is covered end to end.",
        ],
        table: {
          head: ["Theme", "Dwell role", "Battery focus"],
          rows: [
            ["Credential theft", "Deepens access", "Memory/store access + reuse"],
            ["Persistence", "Extends dwell", "Autostart families + diffs"],
            ["C2", "Carries the operation", "Rhythm + channel stats"],
            ["Cloud identity", "Modern access", "Tokens, roles, consents"],
          ],
        },
      },
      {
        h: "Theme batteries",
        p: [
          "A theme battery is a themed set of atomic tests plus one controlled chain per quarter: credential theme runs store-access and reuse tests on canary hosts with synthetic secrets; persistence theme runs the autostart families plus inventory diffs; C2 theme runs rhythm canaries through the network statistics; cloud theme runs the read-only identity battery from the cloud lesson. Each battery maps to theme-coverage cells, and the quarterly chain stitches one battery's techniques into a full sequence — the only test that measures whether the estate detects the story, not just the sentences.",
        ],
        bullets: [
          "Four themes: credentials, persistence, C2, cloud identity",
          "Batteries = themed atomics; quarterly chain = the story test",
          "Theme coverage is a program metric alongside technique coverage",
        ],
      },
      {
        h: "Prioritization",
        p: [
          "Theme priority follows dwell-time math: persistence and credential themes compress the most real-world dwell (adversaries return to what worked), so their holes are the expensive ones. Let the threat models and incident history set the weights — an estate with SaaS-heavy data flows weights cloud identity above on-prem persistence — and revisit weights annually. The theme metric's trend line is one of the few program numbers that translates directly to risk language for a board: 'theme coverage up from 40% to 75% means the realistic paths to long dwell are now watched.'",
        ],
      },
    ],
    keyPoints: [
      "Themes are molecules: credentials, persistence, C2, cloud identity",
      "Batteries = themed atomics; the quarterly chain tests the story",
      "Theme coverage catches 'all techniques 3, no sequence covered'",
      "Weights follow dwell-time math from your threat models",
    ],
    cross: {
      red: "Full-chain engagements are the theme test's raw material — plan chains that tell one theme honestly.",
      blue: "Theme batteries stress your detections as sequences; expect correlation rules to earn their design cost here.",
      purple: "Own the theme metric and its weights; it is the program's risk-language number.",
    },
    lab: {
      title: "Design one theme battery",
      brief: "Design the persistence-theme battery: five atomic tests across two platforms plus the quarterly chain sketch.",
      steps: [
        "Select five techniques across Windows and Linux",
        "Wrap each as an atomic with envelope verified",
        "Sketch the quarterly chain and its success measures",
        "Map all six to theme-coverage cells",
      ],
      artifact: "Battery design + chain sketch + coverage map",
      rubric: [
        "Cross-platform spread present",
        "Every test envelope-verified",
        "Chain has measurable success criteria",
      ],
    },
    related: ["p-atomic", "p-loop", "r-creds"],
  },
  {
    slug: "p-decode",
    track: "purple",
    stage: 4,
    title: "Rules + runbooks: detection-as-collaboration",
    tagline: "A rule without a runbook is a bell with no instructions. Ship both, together, every time.",
    minutes: 30,
    objectives: [
      "Co-author rule + runbook pairs from simulation evidence",
      "Write runbooks that a T1 analyst executes without tribal knowledge",
      "Close the loop: rule versions tied to the simulations that tested them",
    ],
    sections: [
      {
        h: "The pair is the product",
        p: [
          "Every detection ships as a pair: the rule (logic, fields, tuning state) and the runbook (what the alert means, what to check first, what closes it, what escalates it). The pair is what makes a detection operational — an analyst meeting a new rule at 3am needs the runbook, and a runbook without the rule it serves is fiction. Purple's inspection stage produces both naturally: the simulation shows what the alert looks like (runbook content) and what logic catches it (rule content), with the labeled telemetry as the test set.",
        ],
        table: {
          head: ["Runbook section", "Content", "Test"],
          rows: [
            ["Meaning", "Behavior + technique ID", "New analyst can restate it"],
            ["First checks", "Enrichment + context queries", "Executes in minutes"],
            ["Close criteria", "Benign patterns that close it", "Verified against FP log"],
            ["Escalate criteria", "Confidence + severity gates", "Matches triage policy"],
          ],
        },
      },
      {
        h: "Co-authoring discipline",
        p: [
          "The pair is co-authored: detection engineering owns rule logic, purple owns the evidence and the test set, triage leads own the runbook's operational truth (they know what closes alerts at 3am). The PR contains both files and the replay evidence — one review, one deploy, one owner of record for each half. This kills the classic failure where rules ship without runbooks and analysts invent their own (inconsistent, tribal, and wrong at the edges).",
          "Version discipline ties pairs to their evidence: rule v3 exists because variant replay v3 failed the masqueraded form; the replay data stays linked in the repo. When someone asks 'why is this rule shaped like this?', the answer is a link, not an opinion — and when the next variant battery runs, the diffs land against the same history.",
        ],
        bullets: [
          "Rule + runbook ship as one PR with replay evidence",
          "Triage leads own runbook truth; detection owns logic; purple owns evidence",
          "Version pairs against the simulations that tested them",
        ],
      },
      {
        h: "Runbook quality bar",
        p: [
          "The quality test for a runbook is brutal and simple: a T1 analyst who has never seen the rule executes it correctly at 3am without asking anyone. Everything else — formatting, tooling, elegance — is subordinate. Test new runbooks in drills (purple's queue-drill exercise) and retire the ones that fail the test; a runbook that only its author can execute is a liability wearing a helpful name.",
        ],
      },
    ],
    keyPoints: [
      "Ship rule + runbook as a pair, in one PR, with replay evidence",
      "Three authors: detection (logic), purple (evidence), triage (operational truth)",
      "Version pairs against the simulations that tested them",
      "Quality bar: executes correctly by a stranger at 3am",
    ],
    cross: {
      red: "Your labeled execution data is the runbook's 'what the alert looks like' section — keep logs precise.",
      blue: "Triage leads co-author runbooks; their 3am reality is the difference between a runbook and a wish.",
      purple: "You assemble the pair; the PR without all three inputs does not merge.",
    },
    lab: {
      title: "One pair, one PR",
      brief: "From the variant lab's results, co-author the rule + runbook pair for one technique and submit as a single PR with evidence.",
      steps: [
        "Draft rule logic from the replay evidence",
        "Draft the runbook with all four sections",
        "Attach replay data and variant results",
        "Peer-review against the 3am quality bar",
      ],
      artifact: "Rule + runbook pair + evidence links",
      rubric: [
        "Both files in one change with evidence",
        "Runbook passes the stranger-at-3am read",
        "Close criteria verified against FP patterns",
      ],
    },
    related: ["b-sigma", "b-detection", "p-tuning"],
  },
  {
    slug: "p-gap",
    track: "purple",
    stage: 4,
    title: "Root-cause gap analysis",
    tagline: "'It failed' is not a finding. The four buckets turn failures into tickets with owners and ETAs.",
    minutes: 25,
    objectives: [
      "Classify failures into the four buckets with evidence",
      "Route each bucket to its fix owner and track to closure",
      "Read bucket distributions as program diagnostics",
    ],
    sections: [
      {
        h: "The four buckets",
        p: [
          "Every inspection failure lands in exactly one bucket: Missing Telemetry (the event never existed — no source, no log, no record), Broken Parsing (the event exists but fields are wrong, missing, or renamed), Flawed Logic (the event parsed correctly but no rule, or wrong rule, caught it), Broken Routing (the rule fired but the alert went nowhere — wrong queue, no owner, muted). The classification is evidence-driven: check the raw source, then the parsed event, then the rule evaluation, then the routing — walking the chain until the break point appears. Guessing the bucket from the symptom produces fix tickets that fix nothing.",
        ],
        table: {
          head: ["Bucket", "Break point", "Fix owner"],
          rows: [
            ["Missing Telemetry", "Source/log level", "Collection engineering"],
            ["Broken Parsing", "Normalizer level", "Pipeline engineering"],
            ["Flawed Logic", "Rule level", "Detection engineering"],
            ["Broken Routing", "Queue/ownership level", "SOC operations"],
          ],
        },
      },
      {
        h: "Routing and closure",
        p: [
          "Each bucket routes to a different owner, which is the classification's value: the same symptom ('nothing fired') becomes four different tickets with four different ETAs. Track closure with the retest: the ticket closes when the same technique replays and scores, not when someone marks it done. The closure metric — bucket-to-retest time — is the loop's most honest latency number.",
          "Bucket distributions diagnose the program: a program stuck in missing telemetry needs collection investment; stuck in broken parsing needs pipeline engineering and canary batteries; stuck in flawed logic needs detection design (and variant batteries); stuck in broken routing needs SOC operations hygiene — usually the cheapest and most neglected fix of the four.",
        ],
        bullets: [
          "Walk the chain (source → parse → rule → route) to find the break point",
          "Tickets close on retest, not on checkbox",
          "Bucket distribution = program diagnostic; routing fixes are the cheapest",
        ],
      },
      {
        h: "The gap report",
        p: [
          "The gap report assembles the cycle's classifications into the program artifact: per technique, the bucket, the evidence link, the ticket, the owner, and the retest date. It is the document management reads (what failed, what we are doing, when it retests) and the loop's input (the backlog is the report, live). Keep it boring and numeric; the gap report that tries to be impressive stops being useful.",
        ],
      },
    ],
    keyPoints: [
      "Four buckets: telemetry, parsing, logic, routing — evidence-driven classification",
      "Walk the chain to the break point; guessed buckets produce useless tickets",
      "Tickets close on retest; bucket-to-retest time is the honest latency metric",
      "Distribution diagnoses the program; routing gaps are the cheap wins",
    ],
    cross: {
      red: "Your execution manifest is what makes the walk possible — without UTC-tagged actions, bucket analysis is archaeology.",
      blue: "Route-queue hygiene (owners, on-call, mute audits) is your bucket; it is usually the cheapest gap to close.",
      purple: "Own the walk and the report; resist classifying from symptoms.",
    },
    lab: {
      title: "Walk the chain three times",
      brief: "Given three seeded failures in the lab pipeline (one per bucket except your choice), walk the chain and classify with evidence.",
      steps: [
        "Walk source → parse → rule → route for each failure",
        "Classify each with the evidence line that proves it",
        "Write the three tickets with owners and retest criteria",
        "Draft the one-paragraph distribution diagnosis",
      ],
      artifact: "Three classifications + tickets + diagnosis",
      rubric: [
        "Evidence lines prove the break point",
        "Tickets have owners and retest criteria",
        "Diagnosis reads the distribution, not the symptoms",
      ],
    },
    related: ["p-loop", "p-decode", "b-pipeline"],
  },
  {
    slug: "p-tuning",
    track: "purple",
    stage: 4,
    title: "Precision, resilience & the tuning cycle",
    tagline: "A detection that fires on everything protects nothing. Tune with data, retest with variants.",
    minutes: 30,
    objectives: [
      "Run the tuning cycle: FP analysis → logic refinement → replay → deploy",
      "Design for resilience: rules that survive benign change",
      "Balance precision against coverage with an explicit policy",
    ],
    sections: [
      {
        h: "The cycle",
        p: [
          "Tuning is a cycle with evidence at every step: the FP arrives (true negative for the rule), the analysis classifies it (which benign pattern matched?), the logic refines (narrow the condition, add the context join, or accept and document), the replay verifies (fires on the abuse set, silent on the FP corpus), and the deploy notes the change. One rule, one cycle, minutes of work — but only with the FP corpus maintained. Programs that skip the corpus tune by vibes, and vibes produce the muted-rule graveyard.",
          "Precision policy makes the balance explicit: P1-capable rules (auto-containment triggers) demand near-perfect precision; behavioral rules run at tuned-but-tolerant precision with runbooks carrying the ambiguity; hunt queries run at maximum recall and never alert directly. The policy stops the classic argument ('why does this noisy rule still exist?') with a documented answer instead of a shrug.",
        ],
        table: {
          head: ["Rule class", "Precision bar", "FP tolerance"],
          rows: [
            ["Auto-containment triggers", "Near-perfect", "≈ zero"],
            ["Behavioral alerts", "Tuned", "Documented, runbook-handled"],
            ["Hunt queries", "Max recall", "Human review absorbs"],
          ],
        },
      },
      {
        h: "Resilience by design",
        p: [
          "Resilient rules survive benign change: they consume stable schema fields, not vendor quirks; they reference baselines and inventories (which update) rather than hardcoded lists (which rot); they degrade loudly (a missing join field fires a data-quality alert, not silence). The variant matrix is resilience's test suite: a rule that survives the four families is resilient by evidence; a rule that survives only its original form is a string match wearing a behavior costume.",
          "The retest closes the cycle: after tuning, replay the original abuse set, the FP corpus, and the variant battery. The rule ships only when all three pass — and the retest date goes on the calendar like every other score in the program.",
        ],
        bullets: [
          "FP corpus or no tuning; vibes produce muted-rule graveyards",
          "Precision policy per rule class, written down",
          "Resilience = stable fields + living references + loud degradation",
        ],
      },
      {
        h: "The tuning log",
        p: [
          "Keep the per-rule tuning log: every FP classification, every logic change, every replay result. The log is how rules stay honest over years — and how the program proves to itself (and to auditors) that its detections are maintained instruments, not decorations. Six months of tuning logs also reveal the systemic patterns: rules that need constant tuning are usually logic-class problems (name-based logic in a masquerading world), and the log is where that pattern becomes visible enough to fix at the design level.",
        ],
      },
    ],
    keyPoints: [
      "Cycle: FP analysis → logic refinement → replay → deploy, with evidence at each step",
      "Precision policy per class: auto-containment ≈ zero FP, behavioral tuned, hunts max recall",
      "Resilience: stable fields, living references, loud degradation — tested by variants",
      "The tuning log turns years of maintenance into design insight",
    ],
    cross: {
      red: "Variant batteries are the resilience test suite — keep them honest and the rules stay real.",
      blue: "Maintain the FP corpus like a test suite; it is what makes tuning engineering instead of guessing.",
      purple: "Own the retest discipline; the cycle without its final replay is just editing.",
    },
    lab: {
      title: "Tune one rule through the cycle",
      brief: "Take the noisiest rule in the lab set and run one full tuning cycle with corpus, replay, and retest.",
      steps: [
        "Classify the FP corpus for the rule",
        "Refine logic (or reclassify the rule with the precision policy)",
        "Replay: abuse set, FP corpus, one variant",
        "Record the tuning log entry and the retest date",
      ],
      artifact: "Tuning log entry + replay results",
      rubric: [
        "FP classifications evidence-based",
        "All three replay sets run",
        "Log entry would make sense to a stranger in a year",
      ],
    },
    related: ["p-variants", "b-detection", "p-decode"],
  },
  {
    slug: "p-exercise",
    track: "purple",
    stage: 5,
    title: "The purple exercise lifecycle",
    tagline: "From planning to debrief: exercises test people and playbooks, not just detections.",
    minutes: 30,
    objectives: [
      "Plan an exercise with objectives, measures, and the RoE envelope",
      "Run it with decision-time measurement and live scoring",
      "Debrief into fixes and the next exercise's design",
    ],
    sections: [
      {
        h: "Planning",
        p: [
          "An exercise is a controlled test of the whole loop under realistic time pressure: a scenario (drawn from threat models or incident history), objectives (which capabilities it tests — detections, runbooks, containment, escalation), measures (decision times, coverage scores, handoff quality), and the envelope (scope, marking, stop conditions, blue's briefing level — fully briefed for capability drills, partially briefed for realism drills). The plan is short and numeric; an exercise without measures is a fire drill with snacks.",
        ],
        table: {
          head: ["Exercise type", "Blue briefing", "Tests"],
          rows: [
            ["Capability drill", "Full", "Detections + runbooks"],
            ["Realism drill", "Partial", "Triage + decision times"],
            ["Full-chain exercise", "None (live)", "Everything, quarterly"],
          ],
        },
      },
      {
        h: "Running and measuring",
        p: [
          "Run with a referee (purple) scoring live: time from injection to detection, time to decision, runbook adherence, handoff quality, and containment correctness. The measurement discipline mirrors real IR: timestamps, owners, rationale. Capability drills optimize for learning (pause, teach, resume); realism drills optimize for truth (no pauses, decision times recorded); the quarterly full-chain runs both halves — detection under realism, engineering under capability framing.",
          "Safety in exercises is the same envelope as atomics, scaled: marked injections, canary scope, stop conditions, and the SOC's fast verification path. The exercise that causes a real incident is the program's death — plan the envelope like the quarterly chain depends on it, because it does.",
        ],
        bullets: [
          "Plan: scenario, objectives, measures, envelope — numeric and short",
          "Referee scores live: detection/decision/handoff times",
          "Envelope: marked, canary-scoped, stop conditions, verification path",
        ],
      },
      {
        h: "Debrief",
        p: [
          "The debrief converts exercise output into the loop: findings classified into buckets, tickets with owners, runbooks rewritten where the 3am test failed, decision-time SLOs adjusted where reality disagreed, and the next exercise designed against this one's weaknesses. The exercise calendar is the program's drumbeat: monthly capability drills, quarterly realism or full-chain, annually the program review that reads the trend across all of them.",
        ],
      },
    ],
    keyPoints: [
      "Plan numeric: scenario, objectives, measures, envelope",
      "Referee scoring: detection, decision, handoff, containment times",
      "Briefing level matches exercise type; full-chain runs quarterly",
      "Debrief feeds buckets, tickets, runbooks, and next design",
    ],
    cross: {
      red: "Exercise scenarios are your chains with the safety envelope — the same craft, different purpose.",
      blue: "Treat drills as the runbooks' exam; a runbook that fails its drill gets rewritten, not excused.",
      purple: "You are planner and referee; the measures you choose define what the program optimizes for.",
    },
    lab: {
      title: "Plan and referee a capability drill",
      brief: "Plan a one-hour capability drill (persistence theme) and referee it live with the four timing measures.",
      steps: [
        "Write the plan: scenario, objectives, measures, envelope",
        "Run the drill with live scoring (or dry-run the scoring sheet)",
        "Record decision times and runbook adherence",
        "Draft the debrief: buckets, tickets, next design",
      ],
      artifact: "Exercise plan + scoring sheet + debrief draft",
      rubric: [
        "Measures numeric and pre-agreed",
        "Envelope complete before injection",
        "Debrief converts to tickets with owners",
      ],
    },
    related: ["p-loop", "b-ir", "p-reporting"],
  },
  {
    slug: "p-reporting",
    track: "purple",
    stage: 5,
    title: "Heatmaps, reporting & stakeholder communication",
    tagline: "The program reports in three languages: engineering (tickets), management (risk), and time (trends).",
    minutes: 25,
    objectives: [
      "Build the coverage heatmap that engineers actually use",
      "Write the management report in risk language with trend evidence",
      "Run the stakeholder cadence without report theater",
    ],
    sections: [
      {
        h: "The heatmap",
        p: [
          "The coverage heatmap is the program's flagship visual: techniques on one axis, variant families or platforms on the other, cells colored by score. It is only useful when it is live (generated from the scoring repo, not redrawn in slides) and sliced (tactic, platform, theme views one click away). Engineers use it as the backlog map — red cells with linked tickets; purple uses it as the simulation design view — empty variant columns; blue uses it as the coverage truth in every planning conversation.",
        ],
        table: {
          head: ["Audience", "View", "Decision it drives"],
          rows: [
            ["Engineering", "Red cells + tickets", "Sprint backlog"],
            ["Purple", "Empty variant columns", "Simulation design"],
            ["Management", "Theme/tactic trend", "Investment cases"],
          ],
        },
      },
      {
        h: "The management report",
        p: [
          "Management reads risk and trend, not technique trivia: the one-page report states theme coverage trend (with causes), the top three risks in business terms ('a realistic ransomware chain would survive our current detection for X stages'), and the investment ask tied to the gap report. Numbers with causes, risks with stages, asks with owners — the report earns its meeting slot or the cadence dies.",
          "The cadence: monthly program review (metrics + heatmap), quarterly risk report to management (trend + asks), and the annual program review that resets threat-model weights and the exercise calendar. Every artifact generated from data; the moment reporting becomes hand-crafted slides, it becomes theater and quietly stops being read.",
        ],
        bullets: [
          "Heatmap live and sliced; it is the backlog map",
          "Management page: trend with causes, top risks in stages, asks with owners",
          "Cadence: monthly metrics, quarterly risk, annual reset",
        ],
      },
      {
        h: "Anti-theater rules",
        p: [
          "Three rules keep reporting honest: every number links to evidence (scores to retests, trends to causes); every report ends in decisions (the review that decides nothing is theater); and bad news ships first (the program's credibility is built on reporting gaps before someone else finds them). The reporting layer is where the program's internal honesty meets its external credibility — protect both, always.",
        ],
      },
    ],
    keyPoints: [
      "Heatmap: live, sliced, ticket-linked — the shared backlog map",
      "Management page: theme trend, staged risks, asks with owners",
      "Cadence: monthly metrics, quarterly risk, annual reset",
      "Anti-theater: evidence links, decisions per review, bad news first",
    ],
    cross: {
      red: "Engagement results feed the heatmap same-week; late data is stale data.",
      blue: "Read the heatmap as truth, not criticism — red cells are your resourced backlog, not your report card.",
      purple: "Own the generation pipeline; hand-crafted slides are the first step toward theater.",
    },
    lab: {
      title: "One-page management report",
      brief: "From the program's lab data, write the quarterly management page: trend, three risks, one ask.",
      steps: [
        "Compute theme coverage trend with causes",
        "State the top three risks as staged chains in business terms",
        "Write the investment ask with owner and expected delta",
        "Link every number to its evidence",
      ],
      artifact: "One-page management report",
      rubric: [
        "Trend has causes, not just deltas",
        "Risks are staged and business-framed",
        "Every number carries an evidence link",
      ],
    },
    related: ["p-coverage", "b-metrics", "p-program"],
  },
  {
    slug: "p-program",
    track: "purple",
    stage: 5,
    title: "Program, platform & AI-assisted operations",
    tagline: "Programs outlive heroes. Build the platform, automate the loop's plumbing, and let models do the reading.",
    minutes: 30,
    objectives: [
      "Design the program: calendar, backlog, roles, and the platform that hosts it",
      "Automate the loop's plumbing: scoring, artifact tracking, heatmap generation",
      "Apply AI assistance honestly: where models read well and where they must not decide",
    ],
    sections: [
      {
        h: "The program architecture",
        p: [
          "A durable program has four fixed structures: the calendar (drills, batteries, retests, reviews — visible to all three sides), the backlog (hypothesis cards and gap tickets, prioritized from threat models), the roles (purple lead, red liaison, detection liaison, referee rotation — distributed, not bottlenecked), and the platform (where content, scoring, artifacts, and the heatmap live — a repo plus dashboards beats a wiki plus hope). The program's test is continuity: a new purple lead should be able to run it in week one from the artifacts alone.",
        ],
        table: {
          head: ["Structure", "Content", "Continuity test"],
          rows: [
            ["Calendar", "All cadences, visible", "New lead runs week one"],
            ["Backlog", "Hypotheses + gap tickets", "Priorities trace to threat models"],
            ["Roles", "Named rotations", "No single point of failure"],
            ["Platform", "Content, scores, artifacts", "Generated, not hand-made"],
          ],
        },
      },
      {
        h: "Automating the plumbing",
        p: [
          "The loop's plumbing automates well: scoring aggregation from manifests and inspection results, artifact deadline tracking, heatmap generation, retest calendar reminders, and bucket-routing tickets. None of these require judgment — they require discipline, which is exactly what automation supplies. The judgment stages (hypothesis quality, inspection interpretation, variant design) stay human; the plumbing around them should be invisible and reliable.",
        ],
        bullets: [
          "Four structures: calendar, backlog, roles, platform",
          "Automate scoring, tracking, heatmap, reminders — never judgment",
          "Continuity test: week-one runnability by a newcomer",
        ],
      },
      {
        h: "AI assistance, honestly",
        p: [
          "Model-assisted operations earns its place at the reading edges: summarizing inspection results across dozens of events, drafting runbook sections from replay evidence for human edit, querying the hunt journal in natural language, and clustering false-positive patterns for tuning review. The models read well; they must not decide — no autonomous scoring, no autonomous containment, no unreviewed rule logic. The pattern is model-drafts-human-decides, with the provenance of AI-drafted content marked in the artifact, because a program that cannot tell its own drafts from its evidence has corrupted its own measurement.",
        ],
        bullets: [
          "Models read: summarize, draft, query, cluster",
          "Humans decide: scores, rules, containment — always",
          "Mark AI-drafted artifacts; provenance is part of the evidence",
        ],
      },
      {
        h: "The compounding program",
        p: [
          "The end state is a program that compounds: every cycle's artifacts make the next cycle faster (labeled corpora grow, baselines sharpen, the variant matrix teaches rule design, the journal prevents dead ends). Nothing in it depends on heroics — the calendar, the backlog, the platform, and the honest metrics carry it. That compounding is the purple model's promise: not a heroic engagement season, but a defense that measurably improves every quarter, forever.",
        ],
      },
    ],
    keyPoints: [
      "Program = calendar + backlog + roles + platform; continuity is the test",
      "Automate plumbing, never judgment",
      "AI reads and drafts; humans decide and score; provenance marked",
      "The program compounds: each cycle's artifacts accelerate the next",
    ],
    cross: {
      red: "The program consumes your evidence at cadence — reliable packing is worth more than occasional brilliance.",
      blue: "The platform is shared truth; keep your detection repo joined to it, not parallel to it.",
      purple: "You are the program's steward; build it to survive your own rotation.",
    },
    lab: {
      title: "Platform skeleton",
      brief: "Stand up the program's platform skeleton: calendar, backlog template, scoring aggregation script, and heatmap stub.",
      steps: [
        "Create the calendar with one full cadence cycle",
        "Create the backlog template with threat-model traceability fields",
        "Script the score aggregation from manifest + inspection format",
        "Generate the heatmap stub from the scoring output",
      ],
      artifact: "Platform skeleton (calendar, template, script, heatmap)",
      rubric: [
        "Calendar complete for one cycle",
        "Backlog fields trace to threat models",
        "Script demonstrably generates scores from artifacts",
      ],
    },
    related: ["p-reporting", "p-loop", "b-soar"],
  },
];
