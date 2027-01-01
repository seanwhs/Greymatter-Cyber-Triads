import type { Lesson } from "../types";

export const blueLessons: Lesson[] = [
  {
    slug: "b-loop",
    track: "blue",
    stage: 0,
    title: "The defender's loop & the SOC model",
    tagline: "Collect, detect, triage, respond, improve — a production system, staffed by humans, measured in minutes.",
    minutes: 25,
    objectives: [
      "Describe the defender's loop and where humans, rules, and automation each sit",
      "Compare SOC tiering models and their handoff contracts",
      "Identify the loop's bottleneck for a given estate profile",
    ],
    sections: [
      {
        h: "The loop",
        p: [
          "Defense is a production loop, not a dashboard. Telemetry lands in a pipeline; detections turn events into signals; triage turns signals into decisions; response turns decisions into actions; and the improvement step feeds everything back — detections get tuned, telemetry gets fixed, playbooks get rewritten. Every stage has throughput and latency, and the loop is as strong as its weakest stage. A world-class SIEM feeding an understaffed triage queue produces the same outcome as no SIEM: alerts nobody reads.",
          "Design the loop like an SRE designs a service: define SLOs per stage (ingestion lag, detection latency, triage time-to-decision, containment time), measure them, and put the improvement effort where the SLO breaks. The loop's real product is decisions per hour, not events per second.",
        ],
        table: {
          head: ["Stage", "Input → Output", "SLO to define"],
          rows: [
            ["Collect", "Sources → normalized stream", "Ingestion lag, coverage %"],
            ["Detect", "Stream → signals", "Detection latency, FP rate"],
            ["Triage", "Signals → decisions", "Time-to-decision"],
            ["Respond", "Decisions → actions", "Time-to-contain"],
            ["Improve", "Findings → fixes", "Gap closure rate"],
          ],
        },
      },
      {
        h: "Tiering and handoffs",
        p: [
          "Tier 1 triages: fast decisions with playbooks — close, escalate, or contain. Tier 2 investigates: joins evidence across hosts and identities, runs the deeper queries. Tier 3 engineers: hunts, detection development, and the fix work that stops classes of incidents rather than instances. The handoff contract between tiers matters more than the count of tiers: what evidence bundle must T1 attach when escalating (timeline, entities, enrichment, what they ruled out)? Without the contract, T2 re-does T1's work and the queue multiplies.",
          "Automation sits wherever a decision is deterministic: known-benign patterns, enrichment fetches, standard containments on high-confidence signals. Everything else is human judgment with supporting tooling — the failure mode is automating triage itself and shipping a system that confidently closes novel attacks.",
        ],
        bullets: [
          "T1 decides fast with playbooks; T2 investigates; T3 engineers away whole classes",
          "Escalation bundles make or break tier handoffs — define them in writing",
          "Automate deterministic decisions only; judgment stays human",
        ],
      },
      {
        h: "Find your bottleneck",
        p: [
          "Profile the estate: an endpoint-heavy estate bottlenecks on endpoint telemetry quality; a cloud-migration estate bottlenecks on identity/audit signal; a flat network bottlenecks on lateral visibility. The improvement plan follows the bottleneck, not the conference season — buy the next tool only after the current stage meets its SLO, or you are stacking undigested signal on undigested signal.",
        ],
      },
    ],
    keyPoints: [
      "Defense is a production loop; its product is decisions per hour",
      "Define and measure an SLO per stage; fix the weakest stage first",
      "Handoff contracts (evidence bundles) matter more than tier counts",
      "Automate deterministic steps; keep judgment human",
    ],
    cross: {
      red: "Your chain plan tells blue which loop stages will be stressed — share it and they can pre-position the right telemetry.",
      purple: "The loop's SLOs are what your coverage numbers ultimately improve; speak in SLO terms, not tool terms.",
      blue: "Audit your own loop quarterly: where do alerts wait longest? That stage, not the shiniest tool, is next quarter's project.",
    },
    lab: {
      title: "Map your loop",
      brief: "Produce the loop map for the lab range (or your own estate, anonymized): stages, tools, owners, SLOs, and the bottleneck.",
      steps: [
        "Fill the stage table: tool, owner, input, output, current SLO (or 'unmeasured')",
        "Trace one real alert through the loop and time each stage",
        "Name the bottleneck stage with the evidence",
        "Write the one improvement that would most raise decisions/hour",
      ],
      artifact: "Loop map + one timed trace + bottleneck memo",
      rubric: [
        "Every stage has an owner and a measurable-or-flagged SLO",
        "The trace shows real timings, not estimates",
        "Bottleneck memo argues from the trace",
      ],
    },
    related: ["b-triage", "b-metrics", "p-loop"],
  },
  {
    slug: "b-adversary",
    track: "blue",
    stage: 0,
    title: "The adversary mindset",
    tagline: "Defend the business the way the attacker prices it: by what's worth taking and what's cheap to reach.",
    minutes: 20,
    objectives: [
      "Model threats by objective and economics, not by fear",
      "Apply the kill-chain lens to prioritize controls",
      "Write threat models that a defender can act on",
    ],
    sections: [
      {
        h: "Economics of intrusion",
        p: [
          "Adversaries are economic actors. A criminal group prices your data against their tooling cost; a state-aligned actor prices strategic access; an opportunistic operator prices automation range. The pricing decides their entry: criminals take the cheapest path to monetizable data (phish, steal creds, ransom), states invest in patient access to named assets. Your threat model is therefore an economics statement: what is valuable here, who prices it, and what would they pay to get it? Controls then get judged by whether they raise the attacker's cost above what that adversary pays.",
        ],
        table: {
          head: ["Adversary", "Objective", "Cost tolerance", "Typical entry"],
          rows: [
            ["Opportunistic", "Any monetizable foothold", "Near-zero", "Automated scans, leaked creds"],
            ["Criminal group", "Ransom, data sale", "Moderate", "Phish, edge devices, supply chain"],
            ["State-aligned", "Strategic access, IP", "High, patient", "Targeted access, zero-days"],
            ["Insider", "Varies", "Has keys already", "Legitimate access abused"],
          ],
        },
      },
      {
        h: "Kill-chain prioritization",
        p: [
          "Chain thinking gives prioritization teeth. If early-chain controls are strong (email defense, identity hygiene, edge hardening), cheap adversaries filter out and what reaches you is disproportionately the expensive kind — which changes who you hunt for. If early chain is weak, you are spending analyst time on noise the adversary manufactures for pennies. Map your controls against the chain, find the stages where cost-to-attacker is near zero, and invest there first: that is where each dollar of defense buys the most adversary despair.",
        ],
        bullets: [
          "Model by objective and economics, not by vendor slide decks",
          "Strong early chain filters cheap adversaries; expect harder ones",
          "Invest where attacker cost is near zero — highest ROI on the chain",
        ],
      },
      {
        h: "Threat models defenders can use",
        p: [
          "A usable threat model names: the asset (what is valuable), the adversary (who prices it), the path (how they'd reach it — techniques, not tools), and the control (what makes the path expensive or visible). One page per critical asset. It feeds detection engineering (what to watch), hunting (what to hypothesize), and the emulation program (what to simulate). If your threat model cannot tell purple what to simulate next, it is decoration.",
        ],
      },
    ],
    keyPoints: [
      "Adversaries price targets economically; your model should too",
      "Strong early chain filters cheap adversaries and raises the quality of what remains",
      "Prioritize controls where attacker cost is near zero",
      "A threat model that can't feed hunts and simulations is decoration",
    ],
    cross: {
      red: "Your engagement pricing IS this lesson in practice — share the pricing logic with blue, not just the findings.",
      purple: "Convert threat models into the simulation backlog: each model names what to test this quarter.",
      blue: "One page per critical asset: asset, adversary, path, control. If it takes longer, it won't be maintained.",
    },
    lab: {
      title: "One-page threat model",
      brief: "Write the threat model for one critical asset of the fictional estate (customer database or finance system).",
      steps: [
        "Name asset, value, and the two adversaries who price it",
        "Trace the two most probable paths in ATT&CK terms",
        "Assign the controls that raise cost or add visibility per path",
        "Name the one hunt hypothesis the model generates",
      ],
      artifact: "One-page threat model",
      rubric: [
        "Adversaries are named with economic rationale, not archetypes",
        "Paths are technique-level, not tool-level",
        "The model yields at least one concrete hunt or detection",
      ],
    },
    related: ["b-loop", "p-themes", "r-attack"],
  },
  {
    slug: "b-attack",
    track: "blue",
    stage: 0,
    title: "ATT&CK for defenders",
    tagline: "The matrix is a telemetry checklist in disguise.",
    minutes: 30,
    objectives: [
      "Read the matrix as a defender: coverage, telemetry, detection design",
      "Map your log sources to the tactics they can actually see",
      "Publish a detection layer and compare it to a red team's execution layer",
    ],
    sections: [
      {
        h: "The matrix as a telemetry checklist",
        p: [
          "For defenders, ATT&CK answers one question per technique: what would this look like in my telemetry, and would anything notice? Tactics group the question; techniques are the checklist. Walk each technique your threat models care about and annotate: which log source carries it, which fields, and what analytic (rule, baseline, correlation) would fire. The annotation effort is the real work of detection engineering — the matrix is just the filing system.",
          "The honest map is rarely flattering. Most estates discover they have strong telemetry for the exciting tactics (execution, credential access) and holes in the boring ones (discovery, collection, persistence diffs) — precisely the stages real intrusions live in longest.",
        ],
        table: {
          head: ["Layer type", "Built from", "Use"],
          rows: [
            ["Telemetry layer", "Log sources × techniques", "Where we could see things"],
            ["Detection layer", "Rules × techniques", "Where we do alert"],
            ["Coverage layer", "Scores 0–4 per technique", "Where we're actually strong"],
            ["Emulation layer", "Red's executed techniques", "What was tested, and when"],
          ],
        },
      },
      {
        h: "From log sources to tactics",
        p: [
          "Map log sources to the tactics they can genuinely see: process/event logs see execution, persistence, stealth and impairment; identity logs see credential access and lateral movement; network metadata sees C2 and exfiltration; cloud audit sees the identity plane end to end. Sources that see nothing in your current detection set are candidates for retirement; techniques with no source are candidates for honest gap reporting. The matrix turns 'we need more logging' into a specific shopping list with IDs.",
          "The comparison that matters: overlay your detection layer with the emulation layer from the last red engagement. Techniques executed but undetected are the roadmap; techniques detected but never simulated are folklore. Both sides of that Venn diagram are work items for the purple program.",
        ],
        bullets: [
          "Annotate per technique: source, fields, analytic — or mark it honestly blind",
          "Retire log sources that no detection consumes",
          "Detection layer × emulation layer = the program's real work queue",
        ],
      },
      {
        h: "Working with the emulation layer",
        p: [
          "When red hands over its operator log and navigator layer, your job is to join it against your telemetry to the second, score each technique honestly on the 0–4 scale, and attach the evidence. Scores you contest get resolved by looking at the joined timeline, not by arguing. The output layer — coverage with ground truth — is the artifact that survives into the next planning cycle and proves the program's ROI to management.",
        ],
      },
    ],
    keyPoints: [
      "Per technique: source, fields, analytic — annotate or admit blind",
      "Four layers: telemetry, detection, coverage, emulation — keep them separately honest",
      "Log sources no detection consumes should be retired",
      "Detection × emulation Venn diagram is the work queue",
    ],
    cross: {
      red: "Ask for blue's detection layer before planning — running techniques blue already covers well wastes the engagement.",
      purple: "Own the layer hygiene: version them, diff them per cycle, and keep the emulation layer current.",
      blue: "Publish your detection layer to the program. Secrecy inside your own triad is just self-sabotage.",
    },
    lab: {
      title: "Build the coverage layer for one tactic",
      brief: "Pick Persistence. Annotate every technique you care about with source/fields/analytic and score 0–4.",
      steps: [
        "List 10 persistence techniques relevant to your estate",
        "Fill source/fields/analytic per technique — or mark blind",
        "Score each 0–4 with the evidence you would cite",
        "Write the shopping list: the three fixes with highest coverage ROI",
      ],
      artifact: "Coverage layer annotation + shopping list",
      rubric: [
        "Annotations name real log sources and fields",
        "Blind marks are honest and numerous enough to be useful",
        "Shopping list argues ROI per fix",
      ],
    },
    related: ["b-endpoint", "p-coverage", "r-attack"],
  },
  {
    slug: "b-endpoint",
    track: "blue",
    stage: 1,
    title: "Windows telemetry & Sysmon essentials",
    tagline: "The endpoint is your richest sensor — if you configure it on purpose instead of by installer default.",
    minutes: 35,
    objectives: [
      "Inventory the Windows event channels that matter and their payload",
      "Configure Sysmon with a purpose-built config and explain the trade-offs",
      "Design the golden process-tree baseline per host role",
    ],
    sections: [
      {
        h: "The channels that matter",
        p: [
          "Windows ships dozens of event channels; the defense-critical set is stable: Security (logons, account use, process creation with command line if enabled — audit flags matter), PowerShell (script-block and module logging — the single highest-value endpoint channel for script tradecraft), Sysmon (the configurable sensor: process lineage with hashes, network per process, file hashes, image loads), and the operational channels of the EDR and AV you already run. Default configurations are detection-hostile by design — process command lines, script blocks, and logon types all need deliberate enabling.",
        ],
        table: {
          head: ["Channel", "What it gives you", "Cost/notes"],
          rows: [
            ["Security 4688", "Process creation, lineage", "Enable command-line auditing"],
            ["PowerShell 4104/4103", "Script blocks, module loads", "Volume; filter by host role"],
            ["Sysmon (Event 1,3,7,11…)", "Rich lineage, net-per-process, hashes", "Config curation required"],
            ["Logon events 4624/4625", "Auth patterns, types, accounts", "The identity story starts here"],
          ],
        },
      },
      {
        h: "Sysmon configuration as detection work",
        p: [
          "A Sysmon config is a detection decision, not a setup task. Include what your analytics consume and exclude what only adds volume: full command lines and parent images always; hashes where your pipeline can enrich them; network events with the process attribution; image loads where your threat models need them (script interpreters, credential-adjacent DLLs). Review the config per threat-model cycle — it is versioned like code and diffed like code, and each change carries the detection it enables.",
          "Logon telemetry deserves special respect: types (interactive, network, service, remote), account patterns, and source IPs form the identity story that lateral-movement detection depends on. If you only remember one endpoint fix from this lesson: ship logon events with type and source to your identity analytics before anything else.",
        ],
        bullets: [
          "Enable command-line auditing and PowerShell script blocks first",
          "Sysmon config is versioned detection-as-code with per-inclusion rationale",
          "Logon types + sources + accounts = the identity story",
        ],
      },
      {
        h: "Golden trees and role baselines",
        p: [
          "The analytic that out-performs any signature: the golden process tree per host role. Sample what a healthy workstation, server, and jump host run — parents, children, paths, users — and treat deviations as questions. Build it from clean samples, version it per role, and let your detection rules consume it. This is also the artifact red's stealth tradecraft attacks: if your baseline says backup agents run from this path by this user, masquerading has to get past data, not past strings.",
        ],
      },
    ],
    keyPoints: [
      "Deliberately enable: command lines, script blocks, Sysmon lineage/network/hashes",
      "Sysmon config = versioned detection decisions with rationale",
      "Logon types/sources/accounts are the identity story — ship them to analytics",
      "Golden process trees per role beat signatures against stealth",
    ],
    cross: {
      red: "Your masquerading variants are best tested against golden trees — ask purple to replay them per host role.",
      purple: "Endpoint telemetry coverage hunts start here: verify the channels exist per role before hunting behaviors.",
      blue: "Baseline what healthy looks like per role, from clean samples, versioned. Deviations become questions, not alerts.",
    },
    lab: {
      title: "Purpose-built Sysmon config",
      brief: "Write and justify a Sysmon config for a workstation role in the lab range, then verify the telemetry it produces.",
      steps: [
        "Draft inclusions: process, network, image loads, file hashes — with rationale each",
        "Draft exclusions by volume with the analytic that survives without them",
        "Deploy to a lab host and generate the five canonical events",
        "Diff the event stream against a default-config host",
      ],
      artifact: "Sysmon config + rationale table + diff",
      rubric: [
        "Every inclusion names the detection it enables",
        "Exclusions name the analytic that survives them",
        "Diff shows real event-level differences",
      ],
    },
    related: ["b-pipeline", "b-detection", "p-telemetry"],
  },
  {
    slug: "b-linux",
    track: "blue",
    stage: 1,
    title: "Linux telemetry & audit",
    tagline: "Half your estate runs Linux and ships a fraction of the telemetry. Fix the asymmetry.",
    minutes: 30,
    objectives: [
      "Configure auditd and journald shipping for detection-grade visibility",
      "Cover the Linux-specific technique families (cron, systemd, shells, SSH)",
      "Instrument containers and ephemeral workloads without drowning",
    ],
    sections: [
      {
        h: "The Linux telemetry stack",
        p: [
          "Linux ships fragmented logging; assemble it deliberately: journald (service stdout, unit lifecycle), auditd (kernel-level syscall rules — execve, file writes to sensitive paths, identity changes), auth logs (SSH, sudo — the identity story), and the EDR agent where licensed. auditd rules are detection decisions exactly like Sysmon configs: rule per analytic, commented, versioned. The default install sees almost nothing; a tuned ruleset sees the technique families that matter — and unlike Windows, you will write those rules yourself.",
        ],
        table: {
          head: ["Source", "Gives you", "Configure for"],
          rows: [
            ["auditd", "execve, file, identity syscalls", "Rule per detection, not 'everything'"],
            ["auth.log / SSH", "Interactive access, key use, sudo", "Key fingerprints + source patterns"],
            ["journald", "Service behavior, crashes", "Ship to SIEM with unit context"],
            ["EDR (where licensed)", "Process lineage + ML", "Coverage parity with Windows fleet"],
          ],
        },
      },
      {
        h: "Linux technique families",
        p: [
          "The families that matter: persistence via cron, systemd timers/services, shell profiles, and authorized_keys edits; execution via shells and interpreters (watch for odd parents — a web server spawning bash is a story); credential material (SSH agents, key files, history files); and container escape adjacent to the host boundary. Each family has a clean telemetry line: cron edits are file-watch events, systemd changes are unit-file writes plus reloads, profile edits are small file writes with big consequences. The rules are simple once the telemetry exists — which is the whole lesson.",
          "Containers and ephemera: hosts that exist for minutes cannot rely on host-local logs. Ship node-level container runtime events, admission-controller audit for orchestrators, and treat CI runners as untrusted clients of the identity plane. The ephemeral fleet is where 'it happened but we have no logs' lives — close that gap before hunting it.",
        ],
        bullets: [
          "auditd rules are detection-as-code: commented, versioned, reviewed",
          "Web-server-spawns-shell is the classic Linux parent-child alert",
          "Ephemeral fleets need node-level + orchestrator audit, not host-local hope",
        ],
      },
      {
        h: "What purple should simulate",
        p: [
          "The Linux purple battery: cron/systemd persistence, profile edits, SSH key placement, odd-parent execution, sudo abuse. Most estates discover their Windows coverage layer is annotated and their Linux layer is a shrug — the simulation battery makes the asymmetry undeniable and the fixes concrete.",
        ],
      },
    ],
    keyPoints: [
      "Assemble journald + auditd + auth logs + EDR deliberately; defaults see nothing",
      "auditd rules are per-analytic detection decisions, versioned like code",
      "Cover the Linux families: cron/systemd/profile persistence, odd parents, SSH keys",
      "Ephemeral workloads require node-level and orchestrator audit shipping",
    ],
    cross: {
      red: "Linux chains are under-tested industry-wide; your value per logged Linux step is higher than on Windows.",
      purple: "Build the Linux simulation battery and run it against every estate change that touches Linux fleets.",
      blue: "Start with auth logs and two auditd rules (execve, sensitive writes) — small config, immediate coverage.",
    },
    lab: {
      title: "Two rules that matter",
      brief: "Write, deploy, and validate two auditd rules in the lab range: execve on a server role, and file writes to /etc (persistence paths).",
      steps: [
        "Draft both rules with comments naming the detection each enables",
        "Deploy to a lab host and trigger benign versions of each",
        "Verify the events arrive in the SIEM with correct fields",
        "Write the analytic that consumes each rule",
      ],
      artifact: "auditd rules + validation notes + two analytics",
      rubric: [
        "Rules are commented and versioned",
        "Validation shows real events, not assumptions",
        "Analytics are implementable from the shipped fields",
      ],
    },
    related: ["b-endpoint", "b-pipeline", "p-telemetry"],
  },
  {
    slug: "b-pipeline",
    track: "blue",
    stage: 1,
    title: "Log pipelines, schema & retention economics",
    tagline: "The pipeline is a product: schema is its API, cost is its constraint, parsing drift is its biggest outage.",
    minutes: 35,
    objectives: [
      "Design the log pipeline stages: ship → parse → normalize → route → retain",
      "Define a detection-friendly schema and fight parsing drift",
      "Compute retention economics and defend them to a CFO",
    ],
    sections: [
      {
        h: "Pipeline stages",
        p: [
          "Every log travels: source → collector → parser → normalizer → router → store → (index or archive). Each stage adds latency and failure modes. The design decisions that matter: ship off-host immediately (endpoint tampering should not destroy evidence), parse at a controlled layer (versioned parsers, not regex sprawl), normalize to a shared schema (the SIEM's query language depends on it), route by analytic need (hot for detections, warm for hunting, cold for forensics), and retain by regulation and investigation need — not by fear.",
          "Parsing is where pipelines die quietly. A source upgrades, a field moves, and alerts silently lose their data — the four-bucket gap taxonomy calls this 'broken parsing' and it is the most common silent failure in detection programs. Version parsers like code, canary them against source upgrades, and monitor for field-level drift (a schema-lint that fails when expected fields vanish).",
        ],
        table: {
          head: ["Stage", "Design decision", "Failure mode"],
          rows: [
            ["Ship", "Off-host, near-real-time", "Local logs lost to tampering"],
            ["Parse", "Versioned, tested parsers", "Silent field drift"],
            ["Normalize", "Shared schema (OCSF-style)", "Query language fragmentation"],
            ["Route", "Hot/warm/cold by need", "Cost blowups or cold-storage regret"],
            ["Retain", "Policy by regulation + need", "Cannot investigate last year"],
          ],
        },
      },
      {
        h: "Schema as API",
        p: [
          "Detections are written against the schema, so the schema is the API between collection and detection. Define the canonical fields (user, host, process, parent, file, hash, src_ip, dst, action, outcome), enforce them at ingestion, and forbid per-source dialects in rule logic. When a new source lands, write its normalizer to the schema — not a bespoke rule language for one vendor's dialect. The payoff compounds: every new detection runs against every historical source that maps to the same schema.",
        ],
        bullets: [
          "Canonical fields at ingestion; no per-source dialects in rules",
          "Schema-lint monitors field drift and fails loudly",
          "New source = new normalizer to the shared schema",
        ],
      },
      {
        h: "Retention economics",
        p: [
          "Retention is a cost lever with an investigation requirement attached. The math that defends it to a CFO: hot (searchable) retention covers your mean-time-to-detect plus investigation window — typically 90 days hot, 1 year warm, 3–7 years cold by regulation. Compute the GB/day per source (events/day × average size), price the tiers, and cut by moving sources down tiers rather than deleting: most 'we need cheaper logging' decisions are actually routing decisions. Detections that consume a source justify its tier; sources nothing consumes are the first cost cuts — and the honesty check from the ATT&CK lesson applies here too.",
        ],
      },
    ],
    keyPoints: [
      "Ship off-host immediately; parse with versioned parsers; normalize to one schema",
      "Broken parsing is the most common silent gap — schema-lint it",
      "Retention by tier: 90d hot / 1y warm / 3–7y cold, justified by need and law",
      "Sources no detection consumes are cost cuts and honesty checks",
    ],
    cross: {
      red: "Your chain plan tells blue which sources to hot-route during the engagement window.",
      purple: "Parsing drift is the gap bucket you'll find most often; own the schema-lint and the canary tests.",
      blue: "Compute GB/day per source this week; the routing table that falls out usually pays for the next detection hire.",
    },
    lab: {
      title: "Retention planner for the lab estate",
      brief: "Compute the retention plan: per-source GB/day, tier assignment, monthly cost, and the two sources to demote.",
      steps: [
        "Estimate events/day × avg size per source (measure, don't guess)",
        "Assign hot/warm/cold per source with the need it satisfies",
        "Compute monthly cost per tier at your provider's prices",
        "Name two demotion candidates and what you lose",
      ],
      artifact: "Retention plan spreadsheet + demotion memo",
      rubric: [
        "Numbers are measured or clearly estimated with method noted",
        "Tier assignments cite the need each satisfies",
        "Demotion memo states the honest loss, not just savings",
      ],
    },
    related: ["b-endpoint", "b-detection", "p-cloudel"],
  },
  {
    slug: "b-network",
    track: "blue",
    stage: 2,
    title: "Network monitoring & protocol abuse",
    tagline: "DNS, HTTP, and TLS are the adversary's highways — and your best statistical sensors.",
    minutes: 35,
    objectives: [
      "Instrument network telemetry: flow, DNS, HTTP metadata, TLS fingerprints",
      "Hunt protocol abuse patterns in DNS and HTTP",
      "Use JA3/JA4-class fingerprints and first-seen infrastructure as signals",
    ],
    sections: [
      {
        h: "The network sensor set",
        p: [
          "Network telemetry is the independent witness: it sees traffic even when endpoints lie. The set: flow records (who talked to whom, when, how much), DNS (every name queried, per client — the estate's phone book), HTTP metadata (methods, paths, user agents, status — metadata, not content, for privacy and scale), and TLS fingerprints (client-hello characteristics that identify tooling regardless of payload). Passive DNS and first-seen infrastructure tracking turn DNS into a reputation engine. Zeek-class sensors plus flow export cover most estates; the craft is in what you derive, not in the tap itself.",
        ],
        table: {
          head: ["Source", "Best detection", "Blind spot"],
          rows: [
            ["Flow", "Volume baselines, lateral patterns", "No payload/identity"],
            ["DNS", "Tunneling, DGA, first-seen domains", "Encrypted transports above it"],
            ["HTTP metadata", "Beacon paths, odd user agents", "Encrypted HTTP/2+ content"],
            ["TLS fingerprints", "Tooling identification", "Mimicry by mature tooling"],
          ],
        },
      },
      {
        h: "Protocol abuse patterns",
        p: [
          "DNS abuse: long subdomain chains (data in labels), high-entropy names (DGA), TXT-record abuse, unusual record-type mixes, and beacon-like query periodicity per client. HTTP abuse: fixed-interval requests to the same path (beacons), user agents that don't match the client fleet, URIs with encoded blobs, and upload/download asymmetry against baseline. Each pattern is a statistical hunt against baselines you already can build — and each has a legitimate-business false-positive cousin (CDNs, SaaS telemetry) that tuning must respect.",
          "TLS fingerprinting adds the tooling dimension: a client-hello fingerprint that matches known offensive frameworks on a server subnet is a hunt, not an alert — volume of false matches by mimicry tooling makes raw alerting noisy. Combine: fingerprint for identification, behavior for conviction.",
        ],
        bullets: [
          "DNS is the highest-yield network hunt: entropy, length, periodicity, record types",
          "Beacon detection is periodicity + first-seen + reputation, never a single field",
          "Fingerprints identify tooling; behavior convicts",
        ],
      },
      {
        h: "Lateral visibility",
        p: [
          "East-west traffic is where network telemetry earns its keep: service-to-service flows rarely change, so new pairs are questions. Build the flow matrix (source role × destination role), alert on new pairs in sensitive zones, and join with identity logs for the full story. The matrix is the network twin of the source-role matrix from the lateral-movement lesson — same idea, different sensor.",
        ],
      },
    ],
    keyPoints: [
      "Network telemetry is the independent witness when endpoints lie",
      "DNS hunts: entropy, length, periodicity, record-type mixes — all statistical",
      "Beacons = periodicity + first-seen + reputation as a join",
      "The flow matrix (source × destination role) is east-west's golden baseline",
    ],
    cross: {
      red: "Your C2 rhythm design is exactly what these statistics hunt — plan channels knowing the math exists.",
      purple: "Simulate DNS tunneling and beacon cadence monthly; network stats need live ground truth to stay tuned.",
      blue: "Build per-client DNS baselines first: it is one dataset, dozens of detections, and it never lies about who asked.",
    },
    lab: {
      title: "Three DNS hunts",
      brief: "On lab-captured DNS data (with injected synthetic abuse), build and run three hunts: entropy, periodicity, first-seen.",
      steps: [
        "Baseline per-client query patterns from clean capture",
        "Implement entropy and length analytics over the capture",
        "Implement per-client periodicity detection",
        "Run all three over the injected set and score hits/misses",
      ],
      artifact: "Three hunt queries + results table",
      rubric: [
        "Baselines built from clean data, not the test set",
        "Analytics are parameterized, not hardcoded to the test",
        "Results scored honestly with false-positive notes",
      ],
    },
    related: ["b-pipeline", "b-attack", "p-netel"],
  },
  {
    slug: "b-email",
    track: "blue",
    stage: 2,
    title: "Email & phishing defense",
    tagline: "Email is still the front door. Defend it in layers: gateway, identity, and the human sensor.",
    minutes: 30,
    objectives: [
      "Configure the email trust stack: SPF, DKIM, DMARC and their limits",
      "Design the layered pipeline from gateway filters to user reporting",
      "Measure the program: report rate, time-to-report, post-click telemetry",
    ],
    sections: [
      {
        h: "The trust stack",
        p: [
          "SPF authorizes sending IPs, DKIM signs messages, DMARC tells receivers what to do when both fail and gives you the reports. Deploy DMARC with policy progression (none → quarantine → reject) and read the aggregate reports — they map who sends as you, including the vendors you forgot. The stack stops naive spoofing, not credential phishing from compromised legitimate accounts — which is why layered defense matters: gateway filters (reputation, URL detonation, lookalike detection), identity controls (phishing-resistant MFA on the portals phishers imitate), and the human sensor with a one-click report button that actually feeds the SOC queue.",
        ],
        table: {
          head: ["Layer", "Stops", "Misses"],
          rows: [
            ["SPF/DKIM/DMARC", "Direct spoofing", "Compromised legit senders"],
            ["Gateway filters", "Known lures, reputation", "Novel, well-crafted lures"],
            ["Identity controls", "Stolen-password use", "Consent-phishing, token theft"],
            ["Human reporting", "The novel lure (maybe)", "Everything, if reporting is hard"],
          ],
        },
      },
      {
        h: "The pipeline when a phish lands",
        p: [
          "A reported phish triggers a deterministic pipeline: auto-quarantine the message fleet-wide by hash and campaign indicators, detonate URLs in a sandbox, hunt for recipients who interacted (opened, clicked, credentialed), check identity telemetry for the accounts involved, and close with a user-notification campaign. The whole pipeline should be a SOAR playbook with human review at the ambiguous steps — the goal is minutes from report to fleet-wide quarantine, not hours.",
          "Lookalike domains deserve standing infrastructure: monitor certificate transparency and passive DNS for registrations that resemble your brand, and pre-block before a campaign ever lands. The registration date is your early warning — blue can see the adversary's infrastructure before the first email ships.",
        ],
        bullets: [
          "DMARC progression with aggregate-report reading — vendor discovery is a bonus",
          "Report-to-quarantine in minutes is the SLO; measure it",
          "Lookalike monitoring (CT logs, passive DNS) beats reacting to the inbox",
        ],
      },
      {
        h: "Measuring the human sensor",
        p: [
          "The metrics that matter: report rate (what fraction of lures get flagged), time-to-report (median minutes from delivery), and post-click telemetry (when clicks happen, does the callback show up in your stacks?). Click rate is a campaign statistic; report rate is a program capability. Purple simulations supply the denominator — and red's campaign dashboard shared live with blue turns each simulation into a measured detection exercise rather than a compliance ritual.",
        ],
      },
    ],
    keyPoints: [
      "DMARC (with reports) + gateway filters + identity controls + human reporting = layers",
      "Report-to-quarantine minutes is the SLO that matters",
      "Lookalike monitoring sees campaigns before they land",
      "Report rate and time-to-report are program metrics; click rate is campaign trivia",
    ],
    cross: {
      red: "Share campaign metadata before launch; the measurement is the detection exercise, not the click.",
      purple: "Phishing simulations belong to you: run them with blue's pipeline live and score the end-to-end response.",
      blue: "Instrument the report button into the SOC queue with an SLO — a button that emails a mailbox is not a sensor.",
    },
    lab: {
      title: "Design the phish-response playbook",
      brief: "Write the SOAR playbook from report to closure, with every automated step and the human decision points marked.",
      steps: [
        "Diagram the pipeline: report → quarantine → detonate → hunt → notify → close",
        "Mark which steps automate and which need human review",
        "Define the SLOs: report-to-quarantine, quarantine-to-closure",
        "Write the metrics the playbook emits per run",
      ],
      artifact: "Playbook diagram + SLO definitions",
      rubric: [
        "Every automated step has a defined trigger and scope",
        "Human decision points are explicit, not implicit",
        "Metrics cover the full pipeline, not just the click",
      ],
    },
    related: ["b-triage", "r-access", "p-exercise"],
  },
  {
    slug: "b-cloudlogs",
    track: "blue",
    stage: 2,
    title: "Cloud audit & identity logging",
    tagline: "The cloud already records everything. Your job is signal: behavioral rules over the audit stream.",
    minutes: 35,
    objectives: [
      "Inventory the cloud audit sources per provider and their latency",
      "Write behavioral detections for identity-plane abuse",
      "Cover the hybrid bridge: sync accounts, legacy auth, federated trust",
    ],
    sections: [
      {
        h: "The audit inventory",
        p: [
          "Every major provider ships audit streams: control-plane actions (who changed what), data-plane access (who read what), identity events (sign-ins, token issuance, consent grants, role assumptions), and network flow. The configuration work is completeness and latency: enable the streams, verify regional coverage, ship to the SIEM with tolerable lag (control-plane events should arrive in minutes). The signal work is behavioral rules — the audit stream is too complete to read, so detections must select.",
        ],
        table: {
          head: ["Stream", "Best detections", "Watch for"],
          rows: [
            ["Control plane", "Off-window changes, new principals", "Automation noise"],
            ["Identity/sign-in", "Impossible travel, token anomalies", "VPN false positives"],
            ["Consent/OAuth", "New app grants, privilege scopes", "SaaS sprawl"],
            ["Data plane", "Mass reads, first-seen access", "Coverage per service"],
          ],
        },
      },
      {
        h: "Behavioral identity detections",
        p: [
          "The rules that earn their keep: first-time role or permission assumption per principal; new OAuth consents with sensitive scopes; API keys created or used outside provisioning windows; sign-in anomalies per principal (geo, ASN, device) tuned with the estate's real travel patterns; and service-account behavior baselines (a CI principal suddenly reading user data is a story). Each rule needs a baseline period and a tuning owner — cloud telemetry is abundant, so the failure mode is noise, not silence.",
          "The hybrid bridge gets special attention: directory-sync accounts, legacy authentication paths, and federation trusts are the pipes between on-prem and cloud — the spots where two sensor stacks' blind spots align. Inventory the bridge identities, baseline them hard (they should behave like machines), and alert on any interactive use.",
        ],
        bullets: [
          "First-time-use rules (roles, consents, keys) are the highest-yield cloud detections",
          "Baseline service identities hard; alert on interactive use of bridge accounts",
          "Latency matters: control-plane events in minutes, or response is archaeology",
        ],
      },
      {
        h: "What purple should simulate",
        p: [
          "The cloud battery: token replay from new context, role assumption chains, new consent grant, key creation outside window, mass data-plane read. Read-only where possible; the audit stream is the sensor being tested. Cloud simulations are the cheapest to run safely and the most revealing about whether behavioral rules actually fire.",
        ],
      },
    ],
    keyPoints: [
      "Enable audit streams completely and verify latency before writing rules",
      "First-time-use behavioral rules are the cloud's highest-yield detections",
      "Hybrid bridge identities: inventory, baseline, alert on interactive use",
      "Cloud simulations are cheap, safe, and the most revealing coverage tests",
    ],
    cross: {
      red: "Cloud chains are policy-reading exercises — log the API call per step and blue's rules almost write themselves.",
      purple: "Run the cloud battery quarterly; read-only simulations still exercise every behavioral rule.",
      blue: "Baseline period + tuning owner per rule, or the abundant telemetry drowns you in noise within weeks.",
    },
    lab: {
      title: "Three cloud behavioral rules",
      brief: "In the lab tenant, write and validate three behavioral rules: first-time role assumption, new sensitive consent, off-window key creation.",
      steps: [
        "Define baseline scope and period per rule",
        "Write the rule against the audit stream fields",
        "Trigger benign and synthetic-abuse versions",
        "Tune against the false positives the baseline produces",
      ],
      artifact: "Three rules + validation results + tuning notes",
      rubric: [
        "Baselines defined with real periods",
        "Validation includes both benign and abuse cases",
        "Tuning notes show FP handling, not rule deletion",
      ],
    },
    related: ["b-pipeline", "b-detection", "p-cloudel"],
  },
  {
    slug: "b-sigma",
    track: "blue",
    stage: 3,
    title: "Sigma & detection-as-code",
    tagline: "Rules are software: versioned, tested, reviewed, and shipped through a pipeline.",
    minutes: 30,
    objectives: [
      "Write Sigma rules with proper field mappings and condition logic",
      "Run the detection-as-code pipeline: repo → review → test → deploy",
      "Test detections with replayed telemetry before they touch production",
    ],
    sections: [
      {
        h: "Sigma as the shared language",
        p: [
          "Sigma expresses detection logic in provider-neutral YAML: log source, field selections, condition — translatable into each SIEM's query language. The neutrality matters for engineering discipline: rules live in a repository, reviewable like code, portable across platforms, and testable against captured telemetry. Write rules against your normalized schema fields (user, process, parent, file…), keep single-purpose rules (one behavior per rule — tuning and retirement stay tractable), and document intent: what the rule catches, what it deliberately ignores, and its known false-positive family.",
        ],
        table: {
          head: ["Rule property", "Discipline"],
          rows: [
            ["title/description", "Human-readable intent + FP family"],
            ["logsource", "Mapped to normalized schema"],
            ["detection", "One behavior per rule"],
            ["fields", "What the analyst sees first"],
            ["falsepositives", "Declared, not discovered"],
          ],
        },
      },
      {
        h: "The pipeline",
        p: [
          "Detection-as-code is CI for rules: repo (rules + tests + parsers) → pull request with mandatory review → automated checks (schema lint, duplicate detection, logic sanity) → test against replayed telemetry (the rule must fire on the labeled abuse set and stay silent on the benign set) → staged deploy → production with an owner and a review date. The labeled telemetry sets come from purple's simulations and historical incidents — which is why the loop exists: without ground truth, 'tested' means 'compiles'.",
          "Rule lifecycle needs the same honesty as software: owners, review dates, and retirement. A rule nobody owns decays into noise generator; a rule without a review date accumulates false positives until analysts mute it — the score-2 state that the coverage scale calls 'alert fires, untuned'.",
        ],
        bullets: [
          "Rules live in git: review, lint, test, stage, deploy, own",
          "Test = fires on labeled abuse, silent on labeled benign",
          "Every rule has an owner and a review date or it is already rotting",
        ],
      },
      {
        h: "What good looks like",
        p: [
          "The repo shows the health of the program: rules with tests, PR history with tuning rationale, retirement log with reasons, and a coverage layer generated from the rule set. When red asks 'what do you detect?', the answer is a query, not a meeting. When auditors ask, the answer is the same query. When the next SIEM migration comes, the rules come too — that portability is the quiet ROI that pays for the whole discipline.",
        ],
      },
    ],
    keyPoints: [
      "Sigma: provider-neutral rules against your normalized schema",
      "One behavior per rule; declare false positives; document intent",
      "Pipeline: PR review → lint → replay test → stage → own",
      "Labeled telemetry from purple + incidents is what makes 'tested' real",
    ],
    cross: {
      red: "Your operator logs are the abuse half of the test sets — log well and every rule you trigger ships tested.",
      purple: "Own the labeled corpus: every simulation adds cases to the replay bank.",
      blue: "Start the repo with your 20 noisiest production alerts — converting them proves the pipeline and buys analyst goodwill.",
    },
    lab: {
      title: "Rule with a test set",
      brief: "Write one Sigma rule (simulated task-creation abuse), build the benign and abuse test sets from lab telemetry, and run the replay test.",
      steps: [
        "Write the rule against normalized fields with declared FPs",
        "Build the abuse set from the logged simulation and the benign set from clean capture",
        "Run the replay: assert fire/silence outcomes",
        "Document owner, review date, and the FP family",
      ],
      artifact: "Sigma rule + two test sets + replay results",
      rubric: [
        "Rule fields map to the normalized schema",
        "Replay asserts both outcomes (fire + silence)",
        "Ownership and review date recorded",
      ],
    },
    related: ["b-detection", "p-decode", "b-pipeline"],
  },
  {
    slug: "b-detection",
    track: "blue",
    stage: 3,
    title: "The detection engineering lifecycle",
    tagline: "From hypothesis to tuned rule to retirement — a lifecycle with owners, not a folder of queries.",
    minutes: 35,
    objectives: [
      "Run the lifecycle: hypothesis → design → implement → test → deploy → tune → retire",
      "Balance precision and recall deliberately per detection class",
      "Maintain the rule portfolio: owners, review dates, health metrics",
    ],
    sections: [
      {
        h: "The lifecycle",
        p: [
          "Every detection starts as a hypothesis — a threat-model line, a hunt finding, a red-team miss — and walks a fixed path: design (what telemetry, what logic, what FP family), implement (Sigma or platform rule), test (replay against labeled sets), deploy (staged, with runbook), tune (against production truth), and eventually retire (with reason). The lifecycle's unit of work is the rule-with-context: logic plus intent plus owner plus test evidence. Without the context, rules are queries; with it, they are engineering artifacts.",
          "Design for the detection classes: exact-match rules (IOCs — precise, brittle, cheap), behavioral rules (patterns — tunable, the workhorse), statistical/anomaly rules (baselines — powerful, noisy, need careful scoping), and correlation rules (multi-event stories — highest value, highest design cost). Each class has a different precision/recall default and a different tuning burden; knowing which class you are writing prevents half the false starts.",
        ],
        table: {
          head: ["Class", "Strength", "Burden", "Default posture"],
          rows: [
            ["Exact-match/IOC", "Precision", "Brittle to change", "Automated response ok"],
            ["Behavioral", "Workhorse", "Tuning cycles", "Alert + runbook"],
            ["Statistical", "Catches novel", "Baselining, noise", "Hunt-first, alert later"],
            ["Correlation", "Story-level value", "Design cost", "Alert with bundle"],
          ],
        },
      },
      {
        h: "Precision and recall, deliberately",
        p: [
          "Precision (alerts that are true) and recall (behaviors that alert) trade off; the balance is a decision per detection class and per analytic maturity. Early program: favor precision — analyst trust is the currency and noise destroys it. Mature program: push recall on high-value themes with auto-triage carrying the load. The unpardonable sin is the default nobody chose: rules written by tool vendors and inherited untuned, generating noise that analysts route around — score 2 across the estate.",
          "Tuning is where rules earn their keep: every production firing is evidence. Keep a tuning log per rule (what fired, true/false, what changed), review noisy rules within days not months, and treat 'analysts mute this rule' as the retirement trigger it is. The portfolio metric that matters: alerts per true positive — and its trend.",
        ],
        bullets: [
          "Early programs buy analyst trust with precision; mature ones push recall with auto-triage",
          "Every firing is tuning evidence: log it, act within days",
          "Muted rule = retired rule; say so honestly in the portfolio",
        ],
      },
      {
        h: "Portfolio health",
        p: [
          "Track the portfolio like a product: count by class, age since review, alerts-per-TP trend, coverage against the threat models, and the retirement log. The health review is monthly and short — rules that drift toward noise get fixed or retired, gaps against threat models become the next hypotheses, and purple's latest findings queue as new work. The lifecycle ends where it began: with the threat model deciding what deserves the next rule.",
        ],
      },
    ],
    keyPoints: [
      "Unit of work = rule + intent + owner + test evidence",
      "Four classes (IOC, behavioral, statistical, correlation) with different burdens",
      "Precision first for trust; recall later with auto-triage; never the unchosen default",
      "Portfolio metrics: alerts-per-TP, age since review, retirement log",
    ],
    cross: {
      red: "Your misses are this lifecycle's best hypotheses — deliver them as technique IDs with evidence.",
      purple: "Own the replay bank and the quarterly portfolio health input: coverage scores against live rules.",
      blue: "Adopt the tuning log this week: one line per firing. The trend line alone will change your roadmap.",
    },
    lab: {
      title: "Lifecycle one rule end-to-end",
      brief: "Take one hypothesis (from the threat model lab) through the full lifecycle with artifacts at each stage.",
      steps: [
        "Write the design card: class, telemetry, logic, FP family",
        "Implement and replay-test (fire on abuse, silence on benign)",
        "Deploy to lab production with runbook and owner",
        "Draft the tuning log template and the review date",
      ],
      artifact: "Design card + rule + test results + runbook",
      rubric: [
        "Class choice justified",
        "Replay evidence attached",
        "Runbook and owner exist before 'deploy'",
      ],
    },
    related: ["b-sigma", "p-decode", "b-triage"],
  },
  {
    slug: "b-yara",
    track: "blue",
    stage: 3,
    title: "Malware triage & YARA signatures",
    tagline: "Triage answers 'what is it and how bad'; YARA answers 'where else is it'.",
    minutes: 30,
    objectives: [
      "Run the triage pipeline: safe handling → static triage → dynamic confirmation",
      "Write YARA rules that generalize without false-positive storms",
      "Feed triage output into detection and hunting",
    ],
    sections: [
      {
        h: "Triage pipeline",
        p: [
          "Malware triage is a pipeline with safety rails: handle in isolation (isolated VM, no production network, snapshot before/after), start static (file type, hashes, strings, imports, embedded config, signatures) and go dynamic only with a question to answer (what does it persist? where does it beacon?). Static triage answers the classification question — family, capability class, confidence — in minutes; dynamic confirms behavior and yields the IOCs that matter (C2 patterns, persistence mechanisms, Mutex names). The output is a triage card: classification, confidence, IOCs, ATT&CK mapping, recommended actions.",
          "Loader-heavy modern malware shifts triage's center of gravity: the dropped payload is often commodity while the loader carries the tradecraft. Triage the chain, not just the final binary — and weight your IOC extraction toward the stable end (infrastructure patterns, config blocks) rather than hashes that rotate hourly.",
        ],
        table: {
          head: ["Stage", "Question", "Output"],
          rows: [
            ["Containment", "Can it hurt me?", "Isolation + snapshot discipline"],
            ["Static triage", "What is it?", "Family, capability, confidence"],
            ["Dynamic confirm", "What does it do?", "Behavior IOCs, ATT&CK map"],
            ["Dissemination", "Where else?", "Signatures, hunt queries, blocklist"],
          ],
        },
      },
      {
        h: "YARA that generalizes",
        p: [
          "YARA matches byte/string patterns across files; the craft is rules that survive variant churn. Write against stable structure: config blocks, distinctive string sets with spacing flexibility, packed-section characteristics — and against behavior-adjacent artifacts (template patterns, resource names) where the family is lazy. Test every rule against a corpus with both positives (the family) and negatives (everything else you have); measure false-positive rate before shipping, and version rules with the corpus they were tested against. A rule without a tested FP rate is a rumor.",
        ],
        bullets: [
          "Static first, dynamic only with a question",
          "Triage the chain (loader → payload), extract stable IOCs",
          "YARA rules ship with a tested false-positive rate and a versioned corpus",
        ],
      },
      {
        h: "Feeding the loop",
        p: [
          "Triage output flows three ways: signatures and hunt queries go to detection (the IOC set becomes exact-match rules and sweep queries), the ATT&CK mapping goes to the coverage layer (this family exercised techniques X/Y/Z — are those covered?), and the family profile goes to purple (simulate its persistence and C2 patterns next cycle). One triaged sample, three program outputs — that is the triad multiplier in miniature.",
        ],
      },
    ],
    keyPoints: [
      "Triage: isolate → static classify → dynamic confirm → disseminate",
      "Loader carries the tradecraft; triage the chain",
      "YARA rules are versioned against a corpus with measured FP rates",
      "One triage card feeds detection, coverage, and purple's next simulation",
    ],
    cross: {
      red: "Family profiles tell you which tradecraft is commodity vs novel — plan engagements against the novel.",
      purple: "Convert triage cards into simulation themes: the family's persistence/C2 patterns become this quarter's battery.",
      blue: "Build the triage card template today; consistency is what makes the outputs machine-consumable by the other two sides.",
    },
    lab: {
      title: "Triage a sample, ship a rule",
      brief: "In the isolated lab VM, triage a provided training sample and produce the card plus one YARA rule with a tested FP rate.",
      steps: [
        "Static triage: type, hashes, strings, config extraction",
        "Dynamic confirmation of persistence + C2 pattern",
        "Write the triage card with ATT&CK mapping",
        "Write and test one YARA rule against the provided corpus",
      ],
      artifact: "Triage card + YARA rule + test results",
      rubric: [
        "Isolation discipline followed throughout",
        "Card maps behavior to ATT&CK IDs",
        "Rule's FP rate measured against the corpus",
      ],
    },
    related: ["b-memory", "p-themes", "b-detection"],
  },
  {
    slug: "b-memory",
    track: "blue",
    stage: 4,
    title: "Memory forensics",
    tagline: "When disk lies or nothing persists, memory still tells the truth.",
    minutes: 30,
    objectives: [
      "Acquire memory correctly and explain why order of volatility governs",
      "Extract process lineage, injection, and credential artifacts from captures",
      "Position memory analysis inside the IR pipeline",
    ],
    sections: [
      {
        h: "Acquisition and volatility",
        p: [
          "Memory is the most volatile evidence: capture before reboot, before the EDR quarantine (which may alter state), before anything else touches the host — order of volatility governs the whole forensic sequence. Acquire with a trusted tool at the right kernel interface, hash the capture, and work on copies. Live-response tension is real: acquisition changes state minimally but measurably; document the tool, version, and time, because a forensic finding without acquisition metadata is an anecdote.",
        ],
        table: {
          head: ["Step", "Discipline"],
          rows: [
            ["Capture", "Trusted tool, hash, metadata logged"],
            ["Work on copies", "Original never modified"],
            ["Timeline first", "Process starts/exits before deep dives"],
            ["Corroborate", "Memory agrees with disk/network or explain why not"],
          ],
        },
      },
      {
        h: "What memory shows",
        p: [
          "The high-value extractions: process list with true lineage (hidden processes, unmatched parents), injected code (allocated regions with execute flags in legitimate processes), network artifacts (sockets per process even when the agent was killed), credential remnants (hashes, tickets, plaintext in constrained cases), and loaded modules that don't match disk (the fileless signature). Memory often survives defense-impairment attempts that killed the agent — the technique that blinds the endpoint frequently writes its own witness statement.",
          "The analysis discipline: timeline before deep-dive (process lifecycle frames everything), corroborate with other sources (memory says injected, network says beaconed, disk says nothing — that's a coherent story), and document confidence honestly. Memory forensics findings are strong precisely because they are hard to plant and easy to corroborate.",
        ],
        bullets: [
          "Capture first, work on copies, log acquisition metadata",
          "True lineage + injected regions + per-process sockets are the core extractions",
          "Memory survives agent-kill — impairment writes its own witness",
        ],
      },
      {
        h: "In the IR pipeline",
        p: [
          "Memory analysis slots into IR at two points: early (confirm scope on the first suspect host — is this malware or a false alarm?) and deep (the smoking-gun extraction for the report). Build the capability before the incident: acquisition tooling staged, analysts trained on captures from exercises (purple's contribution — simulated incidents produce lawful practice material), and a review workflow so findings reach the detection team as rules rather than slides.",
        ],
      },
    ],
    keyPoints: [
      "Order of volatility: capture memory before anything else touches the host",
      "Core extractions: true lineage, injected code, per-process network, module mismatches",
      "Memory corroborates or contradicts disk/network — the joins are the story",
      "Practice material comes from exercises; build capability before incident day",
    ],
    cross: {
      red: "Your impairment scenarios should always leave memory analyzable — that is the realistic blue recovery path.",
      purple: "Simulated incidents with memory captures are the training corpus; schedule them deliberately.",
      blue: "Stage acquisition tooling and train on exercise captures — the worst time to learn the tool is during the incident.",
    },
    lab: {
      title: "Read a capture end to end",
      brief: "On a provided lab capture (with synthetic injection artifacts), produce the timeline, find the injected process, and extract its network behavior.",
      steps: [
        "Build the process timeline with true lineage",
        "Identify the anomalous allocation region and its owning process",
        "Extract sockets and correlate with the network timeline",
        "Write the finding note with confidence levels",
      ],
      artifact: "Timeline + finding note",
      rubric: [
        "Timeline precedes deep dives",
        "Findings corroborated across sources where possible",
        "Confidence stated honestly, tool versions logged",
      ],
    },
    related: ["b-disk", "b-ir", "p-exercise"],
  },
  {
    slug: "b-disk",
    track: "blue",
    stage: 4,
    title: "Disk & endpoint forensics",
    tagline: "The host's long memory: what was written, when, by whom — and what tried to vanish.",
    minutes: 30,
    objectives: [
      "Collect disk and artifact evidence with integrity guarantees",
      "Trace attacker activity through filesystem and registry artifacts",
      "Build the forensic timeline that survives review",
    ],
    sections: [
      {
        h: "Collection and integrity",
        p: [
          "Disk evidence outlives memory and anchors the report: image with hardware write blockers where possible, verify with hashes, and work on copies. Endpoint artifacts — for Windows the MFT ($UsnJRnl change journal, prefetch, shimcache, amcache, registry run keys and userassist), for Linux the filesystem metadata, shell histories, and journal — carry the host's behavioral history. Acquisition metadata (tool, time, hash) is part of the evidence, not paperwork: findings without provenance die in review.",
        ],
        table: {
          head: ["Artifact", "Question it answers", "Caveat"],
          rows: [
            ["MFT / USN journal", "What was written, when, where", "Volume; needs filtering"],
            ["Prefetch / shimcache", "What executed, when", "Approximate; corroborate"],
            ["Registry persistence keys", "What survives reboot", "Compare to baseline"],
            ["Shell history / journal (Linux)", "Commands and service events", "Easily cleaned; check deletion"],
          ],
        },
      },
      {
        h: "The timeline",
        p: [
          "The forensic timeline joins artifacts into a narrative: first write of the dropper, execution evidence, persistence creation, credential access patterns, lateral network events (corroborated from network telemetry), and cleanup attempts. Time sources differ (filesystem vs registry vs logs) — normalize to UTC, note clock skew per source, and mark confidence per event. The deliverable timeline survives review when every event cites its artifact and the extraction method.",
          "Deletion and timestomping are findings, not obstacles: a deleted persistence entry recovered from journal data, a prefetch entry older than its MFT record, shimcache entries inconsistent with file creation times — these tell the story of an adversary who knew the artifacts existed. The cleanup attempt is itself telemetry, and often the strongest attribution signal in the case.",
        ],
        bullets: [
          "Normalize timestamps to UTC with per-source skew notes",
          "Every timeline event cites artifact + extraction method",
          "Deletion and timestomping attempts are findings — treat them as evidence",
        ],
      },
      {
        h: "Scope and scale",
        p: [
          "Forensics at fleet scale is triage with a hash: sweep known-bad hashes and IOC sets across the estate (exactly the purple sweep pattern), image the few hosts that matter, and resist imaging everything — the budget goes to the hosts that answer scope questions. The scope questions come from IR: how many hosts, what data, which accounts. Forensics answers them; it does not wander.",
        ],
      },
    ],
    keyPoints: [
      "Image with integrity; acquisition metadata is evidence",
      "Endpoint artifacts answer execution/persistence questions; corroborate before asserting",
      "UTC normalization + per-event citations make timelines survive review",
      "Sweep at fleet scale with hashes/IOCs; image only scope-relevant hosts",
    ],
    cross: {
      red: "Everything you touch is a forensic artifact — that is the point; log it and the forensics writes itself.",
      purple: "Sweep drills (hashes + IOCs across the fleet) are the forensic muscle that must exist before incident day.",
      blue: "Build the timeline from the incident's first hour forward, not from the report deadline backward.",
    },
    lab: {
      title: "Timeline from artifacts",
      brief: "On a provided lab image with synthetic activity, build the five-event timeline with citations and identify the cleanup attempt.",
      steps: [
        "Extract MFT/prefetch/registry artifact sets",
        "Normalize timestamps, note skew per source",
        "Assemble the five-event narrative with citations",
        "Identify and document the deletion/timestomping attempt",
      ],
      artifact: "Timeline document + artifact extracts",
      rubric: [
        "Every event cites artifact and method",
        "Skew handled and documented",
        "Cleanup attempt identified with evidence",
      ],
    },
    related: ["b-memory", "b-ir", "p-sweeps"],
  },
  {
    slug: "b-ir",
    track: "blue",
    stage: 4,
    title: "Incident response & containment",
    tagline: "Response is a decision discipline under pressure. Practice it, or improvise it — you will do one.",
    minutes: 35,
    objectives: [
      "Run the IR lifecycle: prepare → identify → contain → eradicate → recover → learn",
      "Make containment decisions with scope, impact, and reversibility in frame",
      "Write the incident report that drives fixes, not blame",
    ],
    sections: [
      {
        h: "The lifecycle and the clock",
        p: [
          "IR's clock: identify (confirm something is happening — triage depth), contain (stop the bleeding without destroying evidence), eradicate (remove access and persistence), recover (restore service, watch for re-entry), learn (the report and the fixes). The lifecycle is non-linear — containment decisions bounce against scope questions constantly — and the discipline that separates good IR is decision hygiene: every major decision gets a timestamped owner, rationale, and reversibility note. Under pressure, the notes ARE the response.",
          "Containment is an impact decision, not a technical one: isolating the domain admin's workstation, disabling the sync account, blocking the C2 range — each has business cost. Frame every option as scope (what it stops), impact (what it breaks), reversibility (how fast it un-does), and evidence (what it preserves or destroys). Options that destroy evidence (reimaging) come after evidence capture is complete — order the operations, then execute.",
        ],
        table: {
          head: ["Decision", "Frame"],
          rows: [
            ["Isolate host", "Stops what; breaks what; reversible in X min"],
            ["Disable identity", "Kills access paths; breaks sync; audit first"],
            ["Block infra", "Network-level stop; watch for failover C2"],
            ["Reimage", "After evidence capture; last resort"],
          ],
        },
      },
      {
        h: "Preparation is the response",
        p: [
          "Most IR quality was decided before the incident: runbooks per scenario (ransomware, identity compromise, data exfil, edge-device intrusion) with decision trees pre-argued; contact lists with out-of-band channels; evidence-capture tooling staged; authority levels agreed (who can disable a forest admin account at 3am?); and legal/PR interfaces rehearsed. The purple exercise program is where runbooks get tested — an untested runbook is a document, not a capability.",
          "Eradication ends when you can say where entry happened, what persistence existed, and what credentials were touched — each with evidence. Recovery then watches re-entry signals (the same persistence families, the same access patterns) for the follow-up window; adversaries return to what worked, and the watch window is where their return attempt becomes your detection.",
        ],
        bullets: [
          "Decision hygiene: timestamped owner, rationale, reversibility — every major call",
          "Containment = scope/impact/reversibility/evidence framing",
          "Untested runbooks are documents; test them in purple exercises",
        ],
      },
      {
        h: "The report and the fixes",
        p: [
          "The incident report's job is preventing the class, not defending the team: timeline (cited to artifacts), entry analysis, scope (hosts, identities, data), what worked, what failed, and the fix list with owners and dates — each fix mapped to the class it prevents (detection, hardening, process). The blameless framing is operational, not sentimental: teams that hide information produce repeat incidents; teams that report honestly produce fixes. Feed the report's IOCs and timeline into the detection repo and purple's replay bank, and the incident becomes training data.",
        ],
      },
    ],
    keyPoints: [
      "IR lifecycle: identify → contain → eradicate → recover → learn; non-linear, decision-driven",
      "Containment framing: scope, impact, reversibility, evidence preservation",
      "Preparation (runbooks, authority, contacts) decides quality before the clock starts",
      "Recovery includes a re-entry watch window — adversaries return to what worked",
    ],
    cross: {
      red: "Engagement findings are IR rehearsal material — run containment drills against red's scenarios.",
      purple: "Own the exercise calendar: each exercise tests one runbook with measurable decision times.",
      blue: "Write the authority matrix (who can do what at 3am) before you need it; it is the cheapest IR artifact with the highest payoff.",
    },
    lab: {
      title: "Containment decision drill",
      brief: "Given the lab's simulated incident (task persistence + C2 beacon + credential access), produce the containment plan with framed decisions.",
      steps: [
        "List candidate containment actions with scope/impact/reversibility/evidence notes",
        "Order the operations (evidence capture before destructive actions)",
        "Write the authority check: who approves each action",
        "Define the re-entry watch window and its signals",
      ],
      artifact: "Containment plan + authority check + watch window",
      rubric: [
        "Every action framed on all four axes",
        "Evidence-capture ordering respected",
        "Watch window names specific re-entry signals",
      ],
    },
    related: ["b-triage", "b-disk", "p-exercise"],
  },
  {
    slug: "b-triage",
    track: "blue",
    stage: 5,
    title: "Alert triage & the queue",
    tagline: "Triage is queue math plus judgment. Manage both or the queue manages you.",
    minutes: 30,
    objectives: [
      "Apply triage decision discipline: severity, confidence, and the evidence bundle",
      "Size the queue with arrival/service math (Erlang-C intuition)",
      "Design escalation criteria that protect analyst attention",
    ],
    sections: [
      {
        h: "Triage decisions",
        p: [
          "Every alert gets three judgments: severity (what could this be if true?), confidence (how likely is it true given the evidence?), and action (close, escalate, contain-now). The discipline that keeps the queue honest: decide from the evidence bundle attached to the alert (entity context, enrichment, related events) — not from the alert name. Enrichment is triage's accelerator: reputation lookups, asset criticality, identity context, and history for the same entities turn a raw event into a decidable case in seconds.",
          "The close-out note is a contract with the future: what was seen, what was ruled out, why closed. Good notes make escalation bundles (T1→T2) and make the queue auditable — when a true positive gets closed as benign, the note is where the postmortem starts.",
        ],
        table: {
          head: ["Judgment", "Question", "Output"],
          rows: [
            ["Severity", "Worst case if true?", "P1–P4"],
            ["Confidence", "Evidence for/against?", "High/Med/Low"],
            ["Action", "Close / escalate / contain?", "Decision + note"],
          ],
        },
      },
      {
        h: "Queue math",
        p: [
          "The queue is a queueing system: alerts arrive at rate λ, analysts serve at rate μ each, and the interesting quantity is wait time under load. Erlang-C intuition (from call centers, exactly applicable): below saturation, adding one analyst cuts wait steeply; near saturation, wait explodes non-linearly — the queue that 'feels fine' at 70% utilization is the queue that collapses at 85%. Staff and prioritize accordingly: capacity headroom is a security control, and P1 arrival behavior (preemption) must be designed, not improvised.",
          "Prioritization is the other half: severity × confidence ordering, preemption for P1s, and aging alerts that escalate automatically rather than rotting. The metric set: time-to-decision per severity, queue age distribution, and closed-without-note count (the quality tell).",
        ],
        bullets: [
          "Capacity headroom is a control: near saturation, wait time explodes",
          "Design P1 preemption; don't let the queue choose priorities for you",
          "Time-to-decision per severity is the SLO; queue age distribution is the health check",
        ],
      },
      {
        h: "Escalation design",
        p: [
          "Escalation criteria protect the scarcest resource — senior attention. Define what T1 must attach (the evidence bundle: timeline, entities, enrichment, ruled-out list), what confidences auto-escalate, and what severities page. The anti-patterns: escalation as punishment (T2 becomes a dumping ground), escalation without bundles (T2 re-does T1), and confidence inflation (everything escalates, nothing is trusted). The healthy pattern: T1 closes most volume confidently, escalates a thin, well-bundled stream, and T2 trusts the bundle.",
        ],
      },
    ],
    keyPoints: [
      "Decide from the evidence bundle, not the alert name",
      "Close-out notes are contracts with the future — audit them",
      "Erlang-C intuition: wait explodes near saturation; headroom is a control",
      "Escalation = thin, well-bundled stream that T2 can trust",
    ],
    cross: {
      red: "Engagement windows stress the queue deliberately — agree the synthetic-alert marking protocol first.",
      purple: "Queue-drill exercises (inject scenarios, measure decision times) are the triage version of fire drills.",
      blue: "Compute your utilization now: arrival rate, service rate, headroom. The number decides your staffing case better than any incident story.",
    },
    lab: {
      title: "Queue sizing for the lab SOC",
      brief: "Measure the lab range's alert arrival, estimate service times for three alert types, and compute staffing for a target time-to-decision.",
      steps: [
        "Measure arrival rates per severity over a simulated week",
        "Time service for three alert types (median, p90)",
        "Compute required analysts for target SLOs with headroom",
        "Write the preemption and aging rules",
      ],
      artifact: "Queue sizing memo",
      rubric: [
        "Numbers measured, not asserted",
        "Headroom explicit in the staffing calc",
        "Preemption/aging rules are implementable",
      ],
    },
    related: ["b-loop", "b-soar", "b-metrics"],
  },
  {
    slug: "b-soar",
    track: "blue",
    stage: 5,
    title: "SOAR & automation boundaries",
    tagline: "Automate the deterministic, supervise the ambiguous, and never automate the judgment itself.",
    minutes: 25,
    objectives: [
      "Inventory what SOAR should automate and what it must not",
      "Design playbooks with human decision gates",
      "Manage automation risk: blast radius, dry-runs, and kill switches",
    ],
    sections: [
      {
        h: "What automates well",
        p: [
          "SOAR automates the deterministic: enrichment fetches (reputation, asset criticality, identity context), evidence collection (timeline assembly, related-event gathering), fleet actions with unambiguous triggers (quarantine by hash, block by IOC), and notifications. The economics: every automated step that saves analyst minutes multiplies across thousands of alerts — automation is how a small team handles big volume without shipping judgment to a script.",
          "What does not automate: the ambiguous decisions. 'Is this admin activity or intrusion?' is judgment with context automation cannot hold. Playbooks route such cases to humans with the bundle assembled — the automation's job ends where ambiguity begins, and the design discipline is marking that boundary explicitly in every playbook.",
        ],
        table: {
          head: ["Automates", "Doesn't automate"],
          rows: [
            ["Enrichment + evidence assembly", "Severity judgment in ambiguous cases"],
            ["Unambiguous containment (hash, IOC)", "Novel-pattern interpretation"],
            ["Notifications + case hygiene", "Escalation judgment"],
            ["Metrics + reporting", "Response strategy"],
          ],
        },
      },
      {
        h: "Playbook design",
        p: [
          "A playbook is a runbook a machine can partially execute: triggers (what starts it, with source and confidence requirements), steps (each with automation-vs-human marked), gates (where the human decision sits, with the evidence they see), and exits (what 'done' means, what metrics emit). Version playbooks like code, dry-run them against historical cases before production, and drill them — purple exercises are where playbooks meet reality and where their boundary assumptions break.",
          "Automation risk is its own discipline: blast radius (what the worst automated action can destroy — a bad hash match quarantining a fleet is an outage), dry-run mode as default for destructive steps, kill switches (per-playbook and global), and audit trails that record every automated action with its trigger evidence. The self-inflicted outage from an over-eager playbook is the most common SOAR failure — design as if the trigger data lies, because eventually it will.",
        ],
        bullets: [
          "Mark automation-vs-human per step; gates for every ambiguous decision",
          "Dry-run destructive steps against historical cases first",
          "Kill switches and audit trails are mandatory, not optional",
        ],
      },
      {
        h: "Metrics and honesty",
        p: [
          "Measure automation honestly: minutes saved per run, automation rate per playbook, human-gate wait times, and — the honest one — automated actions later reversed. Reversal rate is the quality metric; a playbook with rising reversals is mis-scoped. Report the metrics where the team can see them; automation that hides its error rate loses the trust it needs to keep running.",
        ],
      },
    ],
    keyPoints: [
      "Automate deterministic steps; route ambiguity to humans with bundles",
      "Playbooks: triggers, steps, gates, exits — versioned and drilled",
      "Blast radius, dry-runs, kill switches, audit trails — SOAR risk discipline",
      "Reversal rate is the honest automation quality metric",
    ],
    cross: {
      red: "Your engagement traffic stresses playbooks — agree marking protocols so drills don't quarantine the CEO's laptop.",
      purple: "Exercise playbooks against simulations; the boundary assumptions break exactly there.",
      blue: "Add reversals-per-week to the SOAR dashboard this week — it is the metric that keeps automation honest.",
    },
    lab: {
      title: "Playbook with gates",
      brief: "Design the phish-response playbook (from the email lesson) as a SOAR-able spec with gates, blast-radius notes, and metrics.",
      steps: [
        "Write triggers with source/confidence requirements",
        "Mark each step automation-vs-human; place gates",
        "Write blast-radius note for every destructive step",
        "Define metrics emitted per run, including reversals",
      ],
      artifact: "Playbook spec + risk notes + metrics",
      rubric: [
        "Gates cover all ambiguous decisions",
        "Destructive steps have dry-run + kill-switch notes",
        "Metrics include the reversal rate",
      ],
    },
    related: ["b-triage", "b-email", "p-program"],
  },
  {
    slug: "b-metrics",
    track: "blue",
    stage: 5,
    title: "SOC metrics & program maturity",
    tagline: "Measure the loop, not the tools. The numbers that move are coverage, latency, and closure.",
    minutes: 25,
    objectives: [
      "Build the metric set: coverage, latency, quality, and cost",
      "Run metric reviews that drive decisions, not decoration",
      "Position the program on a maturity path with evidence",
    ],
    sections: [
      {
        h: "The metric set",
        p: [
          "Four families, each answering a different question. Coverage: what fraction of threat-model techniques do we detect (the 0–4 layer, aggregated)? Latency: ingestion lag, detection latency, time-to-decision, time-to-contain (the loop's SLOs). Quality: alerts-per-TP, reversal rate, closed-without-note count, escalation bundle completeness. Cost: retention spend, analyst minutes per case, automation savings. Every metric gets a target, an owner, and a review cadence — a metric without a decision it can change is dashboard wallpaper.",
          "The trap metrics to retire: alert counts (reward noise), tickets closed (reward the wrong speed), tool counts (reward purchasing). Replace each with its loop-quality cousin: decisions per hour with quality controls, coverage trend, latency SLOs.",
        ],
        table: {
          head: ["Family", "Metric", "Decision it drives"],
          rows: [
            ["Coverage", "0–4 aggregate per tactic", "Next detection investments"],
            ["Latency", "Time-to-decision (P1)", "Staffing + preemption design"],
            ["Quality", "Alerts-per-TP trend", "Tuning + retirement queue"],
            ["Cost", "Retention spend per source", "Routing + demotion decisions"],
          ],
        },
      },
      {
        h: "Reviews that decide",
        p: [
          "The monthly metric review is 30 minutes with a decision per metric: on target (keep), drifting (owner acts), broken (project opens). The discipline is ending every review with committed changes — the review that produces no decisions is theater, and teams quietly stop preparing for theater. Publish the metrics to the whole program (red and purple included): coverage trends shape red's engagement targets, latency SLOs shape purple's drill design. The triad shares one scoreboard by design.",
        ],
        bullets: [
          "Every metric: target, owner, decision it can drive",
          "Retire count-metrics; measure loop quality instead",
          "Publish to the whole triad — one scoreboard, shared incentives",
        ],
      },
      {
        h: "Maturity without mythology",
        p: [
          "Maturity models are useful when they are evidence-based: your coverage layer, your SLO attainment, your exercise history ARE the maturity story. Climb the path by closing measured gaps (telemetry → detections → response automation → proactive hunting), not by purchasing maturity-model checkboxes. The honest statement of position — 'we cover persistence at score 3, cloud identity at score 2, and network covert channels at 0' — is more useful to management than any maturity badge, and it is exactly what the next investment case needs.",
        ],
      },
    ],
    keyPoints: [
      "Four families: coverage, latency, quality, cost — each with a decision attached",
      "Retire count-metrics; measure loop quality",
      "Metric reviews end in committed changes or they are theater",
      "Maturity = measured gap closure, not purchased badges",
    ],
    cross: {
      red: "Coverage trends tell you where engagements will be most valuable next quarter — read the scoreboard before planning.",
      purple: "You own the coverage metric's integrity: scores without retests are decoration, so keep the calendar honest.",
      blue: "Pick two metrics with real decisions attached and run them for a quarter before adding more. Metric sprawl is noise.",
    },
    lab: {
      title: "The two-metric quarter",
      brief: "Choose two metrics for the lab program, define targets/owners/decisions, and draft the first monthly review agenda.",
      steps: [
        "Select two metrics with argued rationale",
        "Define target, owner, decision per metric",
        "Draft the review agenda with decision slots",
        "Write the anti-metrics you are deliberately retiring",
      ],
      artifact: "Metric definitions + review agenda",
      rubric: [
        "Each metric has a real decision attached",
        "Retired anti-metrics named with reasons",
        "Agenda enforces decisions, not status theater",
      ],
    },
    related: ["b-loop", "p-reporting", "p-program"],
  },
];
