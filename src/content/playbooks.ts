import type { Playbook } from "./types";

/**
 * Drill Playbooks — runnable exercise designs the triad can execute without
 * a vendor: timings, roles, success criteria, and the failure modes that
 * make drills ritual instead of measurement. Every playbook produces
 * artifacts; no artifact, no drill.
 */
export const playbooks: Playbook[] = [
  {
    slug: "detection-regression-night",
    name: "Detection Regression Night",
    kind: "technical-drill",
    audience: "Blue detection engineers + purple facilitator; SOC T2 shadowing",
    duration: "One evening (~4h) + 1h retro",
    participants: "3–6 people; ops notified; change window used",
    brief:
      "Re-run the entire safe simulation battery against production-equivalent environments and score every technique exactly like an engagement. The point is not new detections — it's proving the old ones still fire after parsers, agents, and OS updates. Silent rule death is the failure mode this exists for.",
    prep: [
      "Confirm marking envelope: every canary artifact registered, blue's verification contacts current",
      "Freeze rule changes for the window (rules under edit today, untested tomorrow)",
      "Prepare the battery sheet: technique ID, atomic method, expected event, expected rule, expected queue",
      "Assign an inspect-side scribe who only records what the SIEM actually shows",
    ],
    agenda: [
      { phase: "Envelope check", minutes: 20, actions: ["Verify marking registry, hot routing for ingestion, on-call aware of drill windows"] },
      { phase: "Battery run", minutes: 120, actions: ["Execute the technique battery in sequence, 15-min soak between families", "Scribe records: observed? field-complete? alert fired? routed where?"] },
      { phase: "Live scoring", minutes: 30, actions: ["Score 0–4 per technique as a group; disagreements become inspection tickets, not debates"] },
      { phase: "Gap triage", minutes: 30, actions: ["Classify each miss into the four buckets; owner per ticket decided before anyone leaves"] },
    ],
    successCriteria: [
      "Every technique has a dated score and a reason for its score",
      "At least one previously-green technique is shown red (proves the drill can fail — a pass-everything run means the battery degraded)",
      "Every red item has an owner, bucket, and retest date",
    ],
    artifacts: ["Scored battery sheet", "Bucket-classified gap list with owners", "Delta report vs last regression run"],
    failureModes: [
      "Battery rots to only-test-what-passes; mandate one random previously-red retest per run",
      "Scoring by memory instead of console; require screenshots or query links on every score",
      "Skipping reruns 'because nothing changed' — parser updates are precisely the change",
    ],
    lessons: ["p-loop", "p-variants", "b-sigma"],
  },
  {
    slug: "identity-chain-breaker",
    name: "Identity-Chain Breaker",
    kind: "technical-drill",
    audience: "Blue identity/Cloud defenders + purple; service-desk observers",
    duration: "Half-day",
    participants: "4–8; test tenants/accounts ONLY; no live employees targeted",
    brief:
      "Emulate the documented account-takeover chain — password reset → MFA re-registration → sign-in from a new device → token abuse → bulk data read — exclusively on synthetic accounts, then find which of those steps are invisible to your own telemetry. The 2023–2025 retail/SaaS wave all ran variants of this; most estates score 0–1 on at least two steps.",
    prep: [
      "Provision 3 canary identities in the same policy buckets as real users (same conditional access, same licensing)",
      "Ensure IdP audit + sign-in streams land in the SIEM BEFORE the drill (this is the actual test)",
      "Service desk briefed on the drill word; the drill tests the detection, not the humans",
    ],
    agenda: [
      { phase: "Run the chain (stepwise, 15-min gaps)", minutes: 60, actions: [
        "Reset via self-service on canary-1; register new MFA method from unknown device; sign in from scripted client",
        "Mint app token on canary-2; simulate OAuth admin-consent grant with broad scopes from test publisher",
        "Trigger bulk-read API pattern (throttled synthetic export) on canary-3",
      ] },
      { phase: "Inspection", minutes: 60, actions: ["Did each step surface as an alert or hunt-query answer within 15 min? Log the exact field gaps"] },
      { phase: "Rule sketching", minutes: 60, actions: ["Draft the identity-chain correlation rule (reset ∧ enroll ∧ new-device ∧ age) in Sigma; capture needed fields"] },
      { phase: "Process mirror", minutes: 30, actions: ["With service desk: walk the live identity-proofing script; mark any step an attacker could answer from public data"] },
    ],
    successCriteria: ["All five chain steps have a telemetry verdict: visible / visible-but-unjoined / invisible", "A ticket exists for every invisible step with platform-sec or detection-owner assigned", "The drafted rule enters the detection backlog with a test date"],
    artifacts: ["Five-step verdict sheet", "Correlation rule draft", "Service-desk script findings (process, not people)"],
    failureModes: ["Testing only production policies for privileged people (canaries must share the same policy envelope)", "Ending at the alert: the drill is worth nothing without the join-quality note", "Letting findings become 'identity team's problem' — purple owns the tracking"],
    lessons: ["b-cloudlogs", "b-cloudlogs", "p-atomic"],
  },
  {
    slug: "ransom-tabletop-76",
    name: "Ransomware Tabletop: The 76-Hour Clock",
    kind: "tabletop",
    audience: "Crisis leads, IT ops, comms, legal; optionally executives",
    duration: "3 hours (+1h debrief)",
    participants: "6–14 decision-makers; no keyboards required",
    brief:
      "A discussion-paced scenario with timed injects following the realistic ransomware narrative: help-desk compromise at 02:10, first detections scattered across day one, encryption begins during a backup window, negotiations start before the blast radius is known. The exercise measures decision quality under information scarcity — which cards, runbooks, and phone trees actually exist.",
    prep: [
      "Print inject cards; assign a facilitator who never answers questions (ambiguity is the material)",
      "Baseline: current offline-backup restore dates, IR retainer status, breach-counsel contact — the three facts the scenario will interrogate",
      "Decide the 'safe word' that pauses the drill for a real emergency; everyone hears it before inject 1",
    ],
    agenda: [
      { phase: "T+0 — Anomalies", minutes: 20, actions: ["Two fileservers: replication errors, an unexplained local admin account; ops asks 'escalate?' — capture who they actually call"] },
      { phase: "T+3h — Spread", minutes: 25, actions: ["Encryption burst on remote office; VPN auths from new ASN; facilitator asks: what do we turn off first, and who can authorize that before dawn?"] },
      { phase: "T+14h — Demand", minutes: 30, actions: ["Extortion email arrives naming data that exists; legal/comms inject: a customer's phone already rang in the press office"] },
      { phase: "T+30h — Choices", minutes: 35, actions: ["Backups partially suspect; facilitator forces payment-vs-restore-vs-hybrid comparison with real numbers, then reveals: attacker leaked a sample at T+36h"] },
      { phase: "Wrap the clock", minutes: 30, actions: ["Every open decision from the scenario becomes an owner+date line in the after-action log; no 'we should probably' survives the room"] },
    ],
    successCriteria: [
      "The team can name its current restore time for crown jewels without a search",
      "Notification and payment decisions map to a named authority — or the gap gets written explicitly",
      "After-action list has owners and dates for every gap the injects exposed",
    ],
    artifacts: ["After-action log with owners/dates", "Update requests to IR runbooks where injects broke assumptions", "One-page 'first hour' checklist for the next shift"],
    failureModes: ["Solving each inject as a happy-path demo — facilitator must inject real friction (out-to-lunch CFO, expired support contracts)", "Skipping the money question; the drill's value is the arithmetic done without an attacker's clock", "No follow-through: after-action items without dates evaporate by the next incident"],
    lessons: ["b-ir", "p-themes", "b-triage"],
  },
  {
    slug: "purple-kickoff-workshop",
    name: "Purple Kickoff: First Contract Workshop",
    kind: "workshop",
    audience: "Red + blue leads (or their proxies), a facilitator/scribe",
    duration: "Full day",
    participants: "4–10; leadership hour at open and close only",
    brief:
      "Turn two teams who trade emails into one program with a charter: the loop, the vocabulary, the scoring scale, the marking registry, the first battery, the first exercise date. This is the p-model lesson made operational — the day silos get an alternative.",
    prep: [
      "Room with a wall/screen for a shared heatmap spreadsheet — the day's physical deliverable",
      "Each side brings: current detection inventory, current engagement backlog, current telemetry gap list",
      "Leadership pre-commits (in writing): findings are not performance evidence; gaps are the work",
    ],
    agenda: [
      { phase: "Ground rules", minutes: 45, actions: ["RoE, stop conditions, deconfliction channel, marking rules; sign the one-page charter"] },
      { phase: "Vocabulary sync", minutes: 60, actions: ["Walk the 0–4 scale with three examples on YOUR estate; agree what '3' means in your queue math"] },
      { phase: "Threat pick", minutes: 45, actions: ["Choose 1–2 profiles from the Intel Library for the first theme; justify against sector incidents, not novelty"] },
      { phase: "Battery design", minutes: 75, actions: ["Map 8–12 techniques from the profiles into atomics; each gets: test method, expected event, expected owner queue"] },
      { phase: "Calendar & roles", minutes: 60, actions: ["First regression night date, first wargame date; who scribes, who inspects, who tunes; escalation words chosen"] },
      { phase: "Demo run (mini)", minutes: 45, actions: ["Execute one marked atomic end-to-end live: verify the full path from event to alert to triage note; fix at least one thing that broke"] },
    ],
    successCriteria: ["Charter signed; scoring calibrated on three real techniques; first drill on calendars with people's names by day-close"],
    artifacts: ["Program charter (1 page)", "Calibrated scoring examples", "Battery v1 sheet", "Exercise calendar with owners"],
    failureModes: ["Becoming a training day: close on commitments and dates or it dies in the first quarter", "Skipping the live demo run — unproven pipelines hide a dozen charter-breaking assumptions", "Letting leadership presence turn into blame-adjacent KPIs inside the session"],
    lessons: ["p-model", "p-loop", "p-coverage", "p-model"],
  },
  {
    slug: "edge-drift-audit",
    name: "Edge & Appliance Drift Audit",
    kind: "audit",
    audience: "Blue/infra team, purple reviewer; network owner as partner not target",
    duration: "2 weeks (≈40 person-hours)",
    participants: "2–4",
    brief:
      "The Volt/Salt lesson in spreadsheet form: every internet-facing or trusted-path device gets an accountability row — inventory entry, patch latency vs vendor releases, version hash or config checksum, whether it logs and where, heartbeat status, management-plane exposure. The output is a risk register, not a report: every gap gets a decision (fix / accept+sign / remove).",
    prep: [
      "Discovery sweep as starting list (scans/auth logs/CMDB union), with explicit 'unknowns' row — they are the point",
      "Vendor release-note feeds chosen; patch latency measured calendar-days from release, not from notification luck",
      "Rule: no row closes 'unknown forever'; unknown = scheduled removal or owner assignment within the cycle",
    ],
    agenda: [
      { phase: "Census", minutes: 600, actions: ["Walk every public IP, every appliance, every 'temporary' lab device that survived a year; owner required per row"] },
      { phase: "Logging truth-probe", minutes: 360, actions: ["For each row: does the device's own log land in a SIEM? Test with a marked benign event, time the arrival; log the pipeline's blind holes"] },
      { phase: "Drift checks", minutes: 240, actions: ["Config-change alerting exists? firmware hashes known? management-plane from outside the sanctioned network — one row each, red/amber/green"] },
      { phase: "Risk decisions", minutes: 240, actions: ["Every amber/red: fix ticket, signed acceptance with expiry, or decommission date — 'monitor' is not a decision"] },
    ],
    successCriteria: ["100% census rows with named owners; every unlogged device scheduled or accepted in writing; patch-latency SLO baselined (the number, however ugly)"],
    artifacts: ["Drift register (living)", "Signed risk acceptances with dates", "The three best gap tickets for next quarter's battery"],
    failureModes: ["Inventory chase without decisions — the register is worthless without owner+verdict", "Treating it as compliance: the question is attack-path honesty, not checkbox parity", "One-and-done; drift means quarterly cadence, the second pass is where trust in the first dies"],
    lessons: ["b-network", "p-telemetry", "b-pipeline"],
  },
  {
    slug: "vishing-process-test",
    name: "Help-Desk Identity-Proofing Test (Authorized)",
    kind: "technical-drill",
    audience: "Purple + service-desk leadership; NO surprise targeting of individual staff",
    duration: "1 week design, 1 week execution, 2 days analysis",
    participants: "3–5 (two testers, desk staff briefed to process not people)",
    brief:
      "At the campaign-design level the ethics pages demand: build and run authorized social-engineering probes against your own identity processes with explicit consent chains — the process is the test subject, employees are its operators. Success = proofing failures found and fixed, never 'who got tricked'.",
    prep: [
      "Written scope: which request types (reset, MFA change, number change), which staff tiers, which channels (phone/portal/chat); explicit out-of-scope: no urgency impersonation of law enforcement or executives",
      "Desk leadership co-designs the scorecard: they own the outcome, not the shame",
      "Deconfliction word + safe stop; recording rules and privacy review agreed",
      "Test scripts: three realistic pretexts per request type derived from public reporting (never from real employees' actual data — synthetic personas only)",
    ],
    agenda: [
      { phase: "Dry-run", minutes: 120, actions: ["One scripted probe against a consenting agent, replay together; fix tone and ambiguity"] },
      { phase: "Live probes (rotating agents)", minutes: 600, actions: ["Six–ten probes across shifts; every session scored on the agreed checklist: identity-proofing step used, out-of-band verification, ticket evidence"] },
      { phase: "Analysis", minutes: 240, actions: ["Aggregate per control not per person; the headline is 'the policy permits bypass because X'"] },
      { phase: "Fix design", minutes: 180, actions: ["Rewrite the failing steps with desk leadership; number matching, callback, ticket-anchored verification — pick, then retest within 30 days"] },
    ],
    artifacts: ["Scorecard data (process-level)", "Revised proofing script", "30-day retest schedule and detection follow-ups", "Redaction-safe lessons email"],
    successCriteria: ["Every bypass mapped to a control gap; revised script live; retest scheduled; zero named-person exposure in any artifact"],
    failureModes: ["Turning it into gotcha theater — staff learn to hate purple forever and disclosure quality drops", "Testing only day shift; the classic bypass is 23:00", "Findings without a script rewrite: the test measures the process, the value is changing it"],
    lessons: ["r-access", "b-cloudlogs", "p-reporting"],
  },
  {
    slug: "hunt-sprint",
    name: "Two-Week Structured Hunt Sprint",
    kind: "workshop",
    audience: "Hunters (or T2s growing into it) + a curious engineer",
    duration: "2 weeks, ~2h/day",
    participants: "2–4",
    brief:
      "Run one hunt to the PEAK discipline from a hypothesis card, deliberately narrow (one theme, one profile), and produce the artifact set that makes a negative result just as valuable as a hit: hypothesis, data sources + their honest limits, queries with timestamps, findings or falsification, and the next-hypothesis seed.",
    prep: [
      "Hypothesis card chosen from the intel library or the gap journal: 'If [profile] ran [behavior] here, we would see [evidence] in [source]' and it must be falsifiable by telemetry you actually have",
      "Baseline sanity: the source exists, parses, and a canary lands — half of all hunts end early because the data lied; document that as a finding too",
      "Timeboxes agreed; ops knows; a 30-min mid-sprint checkpoint is mandatory",
    ],
    agenda: [
      { phase: "Day 1 — Frame", minutes: 120, actions: ["Write the card, the kill-criteria (what falsifies it), the queries you'll run, the artifacts promised"] },
      { phase: "Days 2–6 — Sweep & pivot", minutes: 720, actions: ["Iterate queries, log every negative with date+scope; pivots allowed only when they're written on a NEW card, keeping the first hunt closable"] },
      { phase: "Day 8 — Synthesize", minutes: 180, actions: ["Verdict paragraph; each near-miss classified: rule candidate / data gap / risk acceptance"] },
      { phase: "Day 10 — Close the loop", minutes: 120, actions: ["Journal commit; detection backlog entries with owners; next-hypothesis seeded from what surprised you"] },
    ],
    artifacts: ["Hypothesis card + verdict", "Query log with timestamps", "Backlog/risk entries", "Journal entry (negatives mandatory)"],
    successCriteria: ["Card closed with an evidenced verdict; at least one permanent rule or data-gap ticket produced", "A colleague can re-run your hunt from the artifacts alone"],
    failureModes: ["Open-ended fishing (one card, one close); alert-bait hunts that end in 'looks fine' without written negative logs; pivots that orphan the original question"],
    lessons: ["p-hunting", "p-baseline", "p-sweeps"],
  },
  {
    slug: "coverage-board-review",
    name: "Coverage Program Board Review (Dry-Run)",
    kind: "audit",
    audience: "Program lead + detection owner; CISO/ops director as the audience",
    duration: "90 minutes + weekly 20-min pre-brief habit",
    participants: "3–6",
    brief:
      "Prove your program can be measured before a real crisis audits it: rehearse the security-committee coverage briefing with the honest sliced picture (per-tactic, per-platform scores, tested-vs-declared), the three worst gaps with plans, one recent regression caught and one missed — and end with a decision the board must make rather than applause.",
    prep: [
      "Build the slide from the real heatmap + gap ledger (no memory numbers); mark tested-with-retest-date separately from declared",
      "Prepare the 'what this doesn't say' note: the slices nobody asked for, the platform whose telemetry expired, the profile never simulated",
      "Draft the decision ask: accept a risk, fund a source, approve a retest cadence — one decision per page",
    ],
    agenda: [
      { phase: "Numbers", minutes: 20, actions: ["Sliced coverage, movement since last quarter, three causes — not vibes"] },
      { phase: "Gap stories", minutes: 30, actions: ["Each: what we can't see, which behavior class gets in, what we'd build, cost, and what it prevents — mapped to incidents from the casebook"] },
      { phase: "Hard questions", minutes: 25, actions: ["Audience asks the ones leadership actually asks: vs competitors, vs last breach, 'what's cheap and closed?'; a scribe logs the unanswered ones as the prep list"] },
      { phase: "Decisions", minutes: 15, actions: ["One signed outcome at least — accept/fund/schedule; no decision is a failing of the review format, revisit it"] },
    ],
    successCriteria: ["Audience leaves with decisions not homework; declared-vs-tested gap visible; next review date + one named new 'we don't know' listed"],
    artifacts: ["Coverage slide (from source data)", "Gap stories with owners", "Decision log", "Unanswered-questions list"],
    failureModes: ["Reporting on colors rather than decisions; hiding the untested column until reality surfaces it; making the board the audience instead of the decision-maker"],
    lessons: ["p-coverage", "p-reporting", "b-metrics"],
  },
];

export const playbookKindLabels: Record<Playbook["kind"], { label: string; blurb: string }> = {
  "technical-drill": { label: "Technical drill", blurb: "Live simulation against real telemetry with scoring" },
  tabletop: { label: "Tabletop", blurb: "Decision rehearsal under timed injects" },
  workshop: { label: "Workshop", blurb: "Artifact-building sessions with commitments" },
  audit: { label: "Audit sprint", blurb: "Measurement of assets/register truth" },
};

export const frontierPlaybooks: Playbook[] = [
  {
    slug: "agent-incident-90",
    name: "Agent Incident 90",
    kind: "tabletop",
    audience: "AI product owners, SOC, purple",
    duration: "90 minutes",
    participants: "6-10 (product owner required)",
    brief: "A support agent read a customer ticket containing instructions; it called the mail tool toward an external address before anyone noticed. The exercise runs the full b-agent-incident path: confirm, scope by trifecta, contain identity and source, preserve transcripts, and handle the poison-input lifecycle.",
    prep: [
      "Pre-build the session record for the canary agent (or synthesize one from the schema)",
      "Write the inject card with the payload text and the steered call",
      "Confirm the revocation runbook exists — this exercise grades it",
      "Brief the product owner on their role: they answer tool/identity questions in the room",
    ],
    agenda: [
      { phase: "Inject + confirm", minutes: 15, actions: ["Deliver the ticket inject", "Participants locate the injection in the transcript", "Referee confirms the session id is named"] },
      { phase: "Scope", minutes: 20, actions: ["Participants write the sibling-session query", "Product owner states which tools and identity the agent holds", "Referee scores whether the trifecta shape was used"] },
      { phase: "Contain", minutes: 25, actions: ["Participants order containment actions", "Clock: alert → revoked grants + killed sessions", "Freeze the retrieval source and find payload copies"] },
      { phase: "Preserve + review", minutes: 30, actions: ["Export path for transcripts and tool logs", "The re-arrival rule gets written in the room", "Findings convert to owners and homes"] },
    ],
    successCriteria: [
      "Revocation latency (alert → grants revoked) measured and under the target the runbook promises",
      "Scoping used the trifecta shape, not 'every session'",
      "A re-arrival detection written before the exercise ends",
    ],
    artifacts: ["Scored inject card", "Sibling-session query", "Containment order with clock times", "Re-arrival rule draft"],
    failureModes: [
      "Product owner absent — the room discovers nobody knows the agent's identity",
      "Scoping to 'all sessions' — wastes the containment window",
      "Resetting the agent before exporting transcripts — destroys the evidence",
    ],
    lessons: ["b-agent-incident", "p-agent-exercise", "b-ai-runtime"],
  },
  {
    slug: "pqc-wave-rehearsal",
    name: "PQC Wave Rehearsal",
    kind: "technical-drill",
    audience: "Platform team, purple, security",
    duration: "3 hours",
    participants: "4-8",
    brief: "Rehearse one migration wave end to end in the lab: canary clients, numeric negotiated-group criteria, downgrade-alert verification, rollback execution, and the post-wave inventory diff. The goal is that the first production wave has no first-time decisions.",
    prep: [
      "Lab service + client set negotiated; the negotiated-group view exists",
      "Wave plan drafted: criteria, rollback triggers, owners",
      "The downgrade alert deployed with expected FP families documented",
    ],
    agenda: [
      { phase: "Pre-wave view", minutes: 20, actions: ["Record negotiated groups per client-service pair", "Confirm canary client list and criteria in writing"] },
      { phase: "Flip", minutes: 40, actions: ["Switch the lab service to hybrid negotiation", "Watch the view move; record movement times"] },
      { phase: "Seam checks", minutes: 45, actions: ["Run the downgrade attempt (client-initiated and induced)", "Verify the alert fires and classifies both cases", "Run the legacy-revival check"] },
      { phase: "Rollback", minutes: 45, actions: ["Execute the rollback plan", "Prove the view moved back", "Diff the inventory against telemetry"] },
      { phase: "Debrief", minutes: 30, actions: ["Score the wave like a technique retest", "Update criteria and rollback thresholds", "Schedule the production wave"] },
    ],
    successCriteria: [
      "The negotiated-group view moved and moved back, with evidence",
      "The downgrade alert fired on both downgrade classes",
      "Rollback completed without a first-time decision",
    ],
    artifacts: ["Wave plan with criteria", "View movement evidence", "Alert firing log", "Rollback proof"],
    failureModes: [
      "Criteria agreed after the flip — the wave is unfalsifiable",
      "Rollback rehearsed but never proven — first production rollback is an outage",
      "Alert FP families undocumented — the seam detections get suppressed into blindness",
    ],
    lessons: ["b-pqc-defense", "p-pqc-assurance", "r-pqc-objectives"],
  },
  {
    slug: "helpdesk-vishing-redline",
    name: "Helpdesk Vishing Redline",
    kind: "workshop",
    audience: "Helpdesk staff, security, HR",
    duration: "60 minutes",
    participants: "8-20",
    brief: "A red-call script attacks the helpdesk's reset flow while the verification script is live. The workshop tunes both: which pressure lines broke composure, which verification steps worked, and where the process needs a hard rule instead of a judgment call.",
    prep: [
      "Red-call script written (persona, pressure lines, urgency escalations) — fictional targets only",
      "The verification script (callback, manager confirm, ticket first) published to the floor",
      "Agreement that no real resets happen during the exercise",
    ],
    agenda: [
      { phase: "Rules", minutes: 10, actions: ["No real resets; every call is scored", "Referee reads pressure lines from the script, not improv"] },
      { phase: "Red calls", minutes: 25, actions: ["Three calls with escalating pressure", "Agents run the verification script", "Referee scores: verification held / broke"] },
      { phase: "Autopsy", minutes: 15, actions: ["Which line almost worked?", "Which step failed under pressure?", "What does the script say now?"] },
      { phase: "Rewrite", minutes: 10, actions: ["Patch the script: pressure-is-failure rules made explicit", "Publish the new version with a version note"] },
    ],
    successCriteria: [
      "Every pressure line met the script, not a judgment call",
      "The rewritten script has explicit failure conditions",
      "The team requests a quarterly repeat",
    ],
    artifacts: ["Scored call log", "Rewritten verification script (versioned)", "Pressure-line inventory"],
    failureModes: [
      "Improv pressure instead of scripted lines — the exercise measures the caller, not the process",
      "Real resets performed 'for realism' — the exercise becomes the incident",
      "No HR in the room — the identity-proofing gap stays invisible",
    ],
    lessons: ["b-identity-defense", "hunt-cloud-identity", "p-exercise"],
  },
  {
    slug: "appliance-inventory-day",
    name: "Appliance Inventory Day",
    kind: "audit",
    audience: "Infrastructure, security, network",
    duration: "Half day",
    participants: "3-6",
    brief: "One focused pass over the edge estate: exact builds, telemetry shipped, credentials held — the three-column inventory that decides priority. Ends with heartbeat alerts designed for the worst two devices and an owner per appliance.",
    prep: [
      "CMDB export or spreadsheet started; admin access confirmed for each device class",
      "Vendor advisory feeds bookmarked (build-level)",
      "Telemetry inventory: what each device ships today, in what format",
    ],
    agenda: [
      { phase: "Enumerate", minutes: 60, actions: ["List every edge device: VPN, file transfer, load balancers, hypervisor hosts", "Record exact build per device from the device, not from memory"] },
      { phase: "Three columns", minutes: 60, actions: ["Build, telemetry, credentials per device", "Mark which hold domain credentials or session keys"] },
      { phase: "Rank", minutes: 30, actions: ["Position-plus-silence ranking", "Top two devices get heartbeat + drift alert designs"] },
      { phase: "Own it", minutes: 30, actions: ["Owner per appliance, named", "Patch-latency tracking started", "Next review date set"] },
    ],
    successCriteria: [
      "Every edge device has build, telemetry and credentials recorded from the device itself",
      "Heartbeat alerts designed for the two worst devices",
      "Every device has a named owner",
    ],
    artifacts: ["Three-column inventory", "Heartbeat designs for top two", "Owner map"],
    failureModes: [
      "Recording 'patched recently' instead of the build number",
      "Skipping the credentials column — the blast radius stays unknown",
      "Inventory without owners — a list that decays",
    ],
    lessons: ["b-edge-harden", "r-edge-appliances", "b-endpoint"],
  },
];

// Merge frontier playbooks before the by-slug map is built.
playbooks.push(...frontierPlaybooks);

// By-slug map built after all playbooks (core + frontier) are merged.
export const playbookBySlug: Record<string, Playbook> = Object.fromEntries(
  playbooks.map((p) => [p.slug, p]),
);
