import type { Kata } from "./types";

/**
 * Katas — graded on ARTIFACTS, not opinions. Each deliverable is a
 * self-graded checklist; XP awards when the full checklist is marked done
 * and the coverage note is honest.
 */
export const katas: Kata[] = [
  // RED
  {
    slug: "k-red-plan", track: "red", title: "Engagement plan from a real profile",
    scenario: "Take a documented adversary profile (casebook entries work) and produce the phase-1-to-3 artifacts for a two-week engagement against a 800-person hybrid-identity company.",
    skills: ["Emulation lifecycle", "ATT&CK planning", "RoE drafting", "Success measures"],
    deliverables: [
      { id: "obj", label: "Objective statement approved by a non-technical stakeholder persona" },
      { id: "profile", label: "Adversary profile: 8+ techniques with ATT&CK IDs and confidence notes" },
      { id: "telemetry", label: "Expected telemetry line per technique (log source + fields)" },
      { id: "roe", label: "Signed RoE with scope, permits, data rules, contacts, stop conditions" },
      { id: "measures", label: "Success measure per technique, written before execution" },
      { id: "retest", label: "Retest calendar entry for the two lowest-confidence techniques" },
    ],
    coverage: "Plan quality is measured by whether purple could simulate it and blue could score it without a meeting.",
  },
  {
    slug: "k-red-manifest", track: "red", title: "Fully-logged mini-chain",
    scenario: "Execute a three-step benign chain (task creation → script execution → synthetic collection) in a lab range with complete operator logging and a joint timeline.",
    skills: ["Operator logging", "UTC discipline", "Evidence packaging", "Telemetry prediction"],
    deliverables: [
      { id: "log", label: "Operator log: UTC + technique ID + artifact hash + expected telemetry per line" },
      { id: "live", label: "Log written during execution (timestamps prove it)" },
      { id: "timeline", label: "Joined timeline: your actions × lab telemetry, aligned to the second" },
      { id: "hits", label: "Hit/miss column marked honestly per event" },
      { id: "gaps", label: "Every miss carries a hypothesis: telemetry gap, parsing, or tuning" },
    ],
    coverage: "The joined timeline is the deliverable of record; a log without the blue-side join is half an artifact.",
  },
  {
    slug: "k-red-stealth", track: "red", title: "Stealth-only loader specification",
    scenario: "For a payload class your lab detects, write the property list a stealth-only variant must satisfy — conceptually, no code — plus the RoE language and counter-detection bet.",
    skills: ["Stealth tradecraft", "RoE framing", "Detection reasoning"],
    deliverables: [
      { id: "props", label: "Property list: name/path/command-line plausibility, parent-child fit, network rhythm" },
      { id: "impair", label: "Explicit statement that no property stops, kills, or modifies any control" },
      { id: "measure", label: "Analyst-review success measure, time-bounded and observable" },
      { id: "bet", label: "One counter-detection bet argued from telemetry, not hope" },
      { id: "roe", label: "RoE paragraph a lawyer could sign" },
    ],
    coverage: "Conceptual only: any property requiring product-specific bypass engineering fails the kata.",
  },
  {
    slug: "k-red-bridge", track: "red", title: "Run the full bridge",
    scenario: "Complete the five-artifact handoff protocol for a mini-chain: manifest, joined timeline, four-bucket triage, fix commitments, retest criteria.",
    skills: ["Handoff protocol", "Bucket triage", "Retest design"],
    deliverables: [
      { id: "artifacts", label: "All five artifacts present with named recipients" },
      { id: "deadlines", label: "Deadline per artifact recorded and met (or lateness logged)" },
      { id: "buckets", label: "Four-bucket triage argued from evidence" },
      { id: "tickets", label: "Fix commitments with owners" },
      { id: "retest", label: "Retest criteria measurable in telemetry" },
    ],
    coverage: "The bridge is where engagement ROI materializes — artifacts without recipients are decorations.",
  },
  // BLUE
  {
    slug: "k-blue-telemetry", track: "blue", title: "Purpose-built endpoint config",
    scenario: "Write and justify a Sysmon config (or auditd ruleset) for one host role, deploy in the lab, and verify the event stream against a default-config host.",
    skills: ["Sysmon/auditd", "Detection-driven configuration", "Verification"],
    deliverables: [
      { id: "inclusions", label: "Every inclusion names the detection it enables" },
      { id: "exclusions", label: "Every exclusion names the analytic that survives without it" },
      { id: "deploy", label: "Deployed in lab; five canonical events generated" },
      { id: "diff", label: "Event-stream diff vs default config documented" },
      { id: "version", label: "Config versioned in a repo with change rationale" },
    ],
    coverage: "Config-as-detection: if no analytic consumes an inclusion, cut it; if an analytic needs a field, add it.",
  },
  {
    slug: "k-blue-rule", track: "blue", title: "Rule with a test set, end to end",
    scenario: "Take one detection hypothesis through the full lifecycle: design card → Sigma rule → replay test → deploy with runbook → tuning log.",
    skills: ["Detection engineering", "Sigma", "Replay testing", "Runbook authoring"],
    deliverables: [
      { id: "design", label: "Design card: class, telemetry, logic, FP family" },
      { id: "rule", label: "Sigma rule against normalized schema fields" },
      { id: "replay", label: "Replay evidence: fires on abuse set, silent on benign set" },
      { id: "runbook", label: "Runbook: meaning, first checks, close criteria, escalate criteria" },
      { id: "owner", label: "Owner + review date recorded" },
    ],
    coverage: "The pair (rule + runbook) ships as one change with evidence, or it doesn't ship.",
  },
  {
    slug: "k-blue-forensics", track: "blue", title: "Memory + disk forensic timeline",
    scenario: "On a lab capture with synthetic activity, build the timeline from memory and disk artifacts, identify the injection and the cleanup attempt.",
    skills: ["Memory forensics", "Disk artifacts", "Timeline construction"],
    deliverables: [
      { id: "acq", label: "Acquisition metadata: tool, version, time, hashes" },
      { id: "timeline", label: "Five-event timeline, UTC-normalized with per-source skew notes" },
      { id: "cite", label: "Every event cites artifact + extraction method" },
      { id: "inject", label: "Injected process/region identified with evidence" },
      { id: "cleanup", label: "Deletion/timestomping attempt documented as a finding" },
    ],
    coverage: "Timelines survive review when citations exist; un-cited events are anecdotes.",
  },
  {
    slug: "k-blue-ir", track: "blue", title: "Containment decision drill",
    scenario: "Given the lab's simulated incident (persistence + beacon + credential access), produce the containment plan, authority check, and re-entry watch window.",
    skills: ["IR decision framing", "Authority design", "Watch windows"],
    deliverables: [
      { id: "frame", label: "Every containment action framed: scope, impact, reversibility, evidence" },
      { id: "order", label: "Evidence capture ordered before destructive actions" },
      { id: "authority", label: "Authority check: who approves each action at 3am" },
      { id: "watch", label: "Re-entry watch window with specific signals" },
      { id: "notes", label: "Decision log template with timestamped-owner-rationale fields" },
    ],
    coverage: "Decision hygiene is the deliverable; the notes ARE the response under pressure.",
  },
  // PURPLE
  {
    slug: "k-purple-loop", track: "purple", title: "One full loop turn",
    scenario: "Run one complete loop turn on a technique (scheduled-task persistence): hypothesis → simulate → inspect → engineer → retest, all five artifacts.",
    skills: ["The loop", "Artifact discipline", "Coverage scoring"],
    deliverables: [
      { id: "hypo", label: "Hypothesis card: technique, telemetry, numeric success criterion" },
      { id: "manifest", label: "Execution manifest: UTC, IDs, artifacts" },
      { id: "inspect", label: "Inspection result: arrived / parsed / alerted / routed per event" },
      { id: "ticket", label: "Gap classified into one of four buckets with a fix ticket (or score 3–4 justified)" },
      { id: "retest", label: "Retest date on the calendar with criteria" },
    ],
    coverage: "Five artifacts or it isn't a loop turn — conversations without artifacts are meetings.",
  },
  {
    slug: "k-purple-canary", track: "purple", title: "Canary battery + presence matrix",
    scenario: "Build the nightly canary battery for three channels and the per-role presence matrix; hunt one real hole to a classified bucket.",
    skills: ["Coverage hunting", "Canary design", "Pipeline verification"],
    deliverables: [
      { id: "canary", label: "Canary events per channel, clearly marked and benign" },
      { id: "verify", label: "Verification checks fields, not just arrival" },
      { id: "matrix", label: "Presence matrix: host role × channel × last-seen" },
      { id: "hole", label: "One real hole found and bucket-classified with evidence" },
      { id: "ticket", label: "Fix ticket routed to the bucket's owner" },
    ],
    coverage: "The battery is the cheapest detection infrastructure in the estate — fund it like detection.",
  },
  {
    slug: "k-purple-variants", track: "purple", title: "One technique, four variants",
    scenario: "Design and replay four variants (one per family) of one persistence technique in canary scope; score the matrix and write design lessons.",
    skills: ["Variant design", "Matrix scoring", "Rule redesign input"],
    deliverables: [
      { id: "design", label: "Four variant specs: one property changed each, intent preserved" },
      { id: "envelope", label: "Envelope verified per replay: small, reversible, logged, boring" },
      { id: "cells", label: "Matrix cells scored only after live replay" },
      { id: "lessons", label: "Rule-design lesson per failed variant, referencing specific logic" },
      { id: "scope", label: "Explicit no-impairment statement: stealth changes only" },
    ],
    coverage: "A cell scoring on assumption is worse than an empty cell — replays only.",
  },
  {
    slug: "k-purple-exercise", track: "purple", title: "Plan and referee a capability drill",
    scenario: "Plan a one-hour persistence-theme drill and referee it live with four timing measures; debrief into buckets and tickets.",
    skills: ["Exercise design", "Live scoring", "Debrief discipline"],
    deliverables: [
      { id: "plan", label: "Plan: scenario, objectives, measures, envelope — numeric" },
      { id: "envelope", label: "Marking, canary scope, stop conditions, verification path" },
      { id: "score", label: "Live scoring sheet: detection, decision, handoff, containment times" },
      { id: "debrief", label: "Debrief: findings → buckets → tickets with owners" },
      { id: "next", label: "Next exercise designed against this one's weaknesses" },
    ],
    coverage: "An exercise without measures is a fire drill with snacks — numbers or nothing.",
  },
  // RED — frontier katas
  {
    slug: "k-red-agent-chain", track: "red", title: "Authorized agent-injection scenario card",
    scenario: "Design an indirect prompt-injection engagement against a fictional lab agent with mail and file tools: synthetic payload, canary destinations, expected telemetry, stop conditions — everything a referee could run without you.",
    skills: ["AI attack surface", "Prompt injection tradecraft", "RoE for AI", "Telemetry prediction"],
    deliverables: [
      { id: "surface", label: "Authority-triangle map of the target agent: reads, executes, egress" },
      { id: "payload", label: "Synthetic, marked payload stored as a versioned artifact — not a clipboard paste" },
      { id: "chain", label: "Expected chain: retrieval event → steered tool call → canary egress, each with its log" },
      { id: "canary", label: "Canary tenant/destination named, with teardown steps" },
      { id: "ledger", label: "AI ledger rows: assistant, deployment, data sent/emitted, transcript location" },
      { id: "stop", label: "Stop condition and revocation plan if the call goes wider than intended" },
    ],
    coverage: "The card is judged on reconstructability: a referee must be able to run, stop and prove the whole scenario from the artifacts alone.",
  },
  {
    slug: "k-red-pqc-recon", track: "red", title: "HNDL vantage and crypto recon plan",
    scenario: "For a fictional estate, produce the recon plan an HNDL-motivated operator would run: where long-lived secrets flow, what protects them, which vantages sustain bulk capture — and the canary-capture exercise design that measures whether defenders would see it.",
    skills: ["Recon tradecraft", "Crypto literacy", "Volume thinking", "Exercise design"],
    deliverables: [
      { id: "flows", label: "Long-half-life data flow list: exports, backups, inter-DC links, with owners" },
      { id: "crypto", label: "Crypto inventory extract: key-exchange and certificate algorithms per service" },
      { id: "vantage", label: "Vantage map: mirror points and capture positions with expected volume signatures" },
      { id: "canary", label: "Canary-capture exercise plan: synthetic marked dataset, numeric success criterion" },
      { id: "roe", label: "RoE line: no production secrets captured, ever — the exercise measures detection" },
    ],
    coverage: "The plan is judged on honesty: every recon product cites a real telemetry trail the defender could baseline.",
  },
  // BLUE — frontier katas
  {
    slug: "k-blue-session-record", track: "blue", title: "AI session record, live",
    scenario: "Stand up the four-field session record for a lab model gateway: schema, source joins, retention by class, and two working detection rules — then run the five-session canary battery and prove the fields survive it.",
    skills: ["AI telemetry", "Schema design", "Detection engineering", "Canary discipline"],
    deliverables: [
      { id: "schema", label: "Session record schema: identity, untrusted-input flag, tool-call set, egress set" },
      { id: "joins", label: "Field-to-log-class map with the join keys written down" },
      { id: "retention", label: "Retention and access policy per class, with transcript access approval flow" },
      { id: "rules", label: "Two rules from the schema (trifecta session, first-seen grant) with test evidence" },
      { id: "battery", label: "Five-session canary battery run, with per-session expected-vs-observed" },
    ],
    coverage: "The kata passes when the battery's sessions answer the trifecta question in one query — no chat exports, no archaeology.",
  },
  {
    slug: "k-blue-mutation-chain", track: "blue", title: "Identity mutation chain, tuned and rehearsed",
    scenario: "Build the reset → MFA-change → first-seen-device correlation in the lab IdP, tune it with an owned allowlist, write the 10-line response runbook, and measure detection-to-revocation latency on a simulated chain.",
    skills: ["Identity telemetry", "Rule tuning", "Runbook authorship", "Latency measurement"],
    deliverables: [
      { id: "rule", label: "Correlation rule covering all three mutations with a window you can justify" },
      { id: "allowlist", label: "Helpdesk allowlist with ticket-ID condition, owner and expiry" },
      { id: "runbook", label: "10-line response runbook that passes the stranger-at-3am test" },
      { id: "latency", label: "Measured detection→revocation latency on the simulated chain, with the clock started at the alert" },
      { id: "helpdesk", label: "Helpdesk verification script: callback, manager confirm, ticket first, pressure-as-failure" },
    ],
    coverage: "The rule is only half the artifact; the runbook and the measured revocation latency are what the kata actually grades.",
  },
  // PURPLE — frontier katas
  {
    slug: "k-purple-ai-battery", track: "purple", title: "AI coverage quadrant + canary battery",
    scenario: "Score the four AI-coverage rows for three fictional AI systems with evidence, build the five-session canary battery, and run one four-bucket analysis that ends in an owned engineering task.",
    skills: ["Coverage scoring", "AI telemetry", "Canary design", "Gap analysis"],
    deliverables: [
      { id: "grid", label: "4 rows × 3 systems scored with evidence or honest zeros" },
      { id: "battery", label: "Five-session battery: retrieval, benign tool call, guardrail trip, marked egress, unmonitored check" },
      { id: "expected", label: "Expected event per session, written before the run" },
      { id: "bucket", label: "One four-bucket walk on the lowest-scoring row, classified with an owner" },
      { id: "schedule", label: "Battery scheduled against platform updates, not just quarters" },
    ],
    coverage: "The battery is the regression test for AI observability; the kata fails if any session's expectation was written after the run.",
  },
  {
    slug: "k-purple-agent-exercise", track: "purple", title: "Agent-incident inject suite",
    scenario: "Design a one-hour agent-incident exercise: five injects from documented failure modes, decision points, telemetry witnesses, numeric scoring lines — plus the pre-approved revocation runbook the exercise exists to produce.",
    skills: ["Exercise design", "AI incident response", "Scoring discipline", "Runbook authorship"],
    deliverables: [
      { id: "injects", label: "Five inject cards a referee can run: scenario, decision point, witness, scoring line" },
      { id: "product", label: "Product owner role defined: who answers tool/identity questions in the room" },
      { id: "scorecard", label: "Scorecard: detection latency and revocation latency, missed injects scored as honest zeros" },
      { id: "runbook", label: "Pre-approved revocation runbook: kill sessions, revoke grants, freeze source" },
      { id: "conversion", label: "Findings→owners→homes table: rule, runbook, battery, or next simulation payload" },
    ],
    coverage: "The suite is judged on runnability: a referee with no AI background must be able to score every inject from the cards alone.",
  },
];

export const kataBySlug: Record<string, Kata> = Object.fromEntries(katas.map((k) => [k.slug, k]));
