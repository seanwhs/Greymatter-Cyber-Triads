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
];

export const kataBySlug: Record<string, Kata> = Object.fromEntries(katas.map((k) => [k.slug, k]));
