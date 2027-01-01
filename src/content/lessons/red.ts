import type { Lesson } from "../types";

export const redLessons: Lesson[] = [
  {
    slug: "r-lifecycle",
    track: "red",
    stage: 0,
    title: "The adversary emulation lifecycle",
    tagline: "Reproduce real attacker objectives on purpose, with permission, and measure the result.",
    minutes: 25,
    objectives: [
      "Distinguish adversary emulation from penetration testing and red teaming",
      "Name the six phases of an emulation engagement and the artifact each one produces",
      "Scope an engagement so that blue receives an exercise, not a surprise",
    ],
    sections: [
      {
        h: "Why emulation exists",
        p: [
          "A penetration test answers a compliance question: can someone get in, and what did they find? Adversary emulation answers an engineering question: when a specific, named adversary runs a specific sequence of techniques against us, which links of that chain do our controls actually catch, and which ones sail through? The output is not a findings list — it is a coverage measurement that tells the defense where to invest.",
          "That difference shapes everything downstream. Emulation picks a threat profile from intelligence, plans the technique sequence, executes it with the restraint of a surgeon, and scores every step against observed telemetry. The measure of success is not whether you got in. It is whether the defense could see you, and what got fixed afterward.",
        ],
      },
      {
        h: "The six phases",
        p: ["Each phase has a deliverable. If a phase produces no artifact, it did not happen."],
        table: {
          head: ["Phase", "Activity", "Deliverable"],
          rows: [
            ["1. Scope", "Agree objectives, boundaries, stop conditions with the defender", "Signed rules of engagement"],
            ["2. Integrate", "Turn threat intelligence into an adversary profile", "Threat profile with TTP mapping"],
            ["3. Plan", "Design the technique chain and its success measures", "Execution plan with measures"],
            ["4. Execute", "Run the chain with disciplined logging", "Operator log, UTC, technique-tagged"],
            ["5. Score", "Compare actions against observed telemetry", "Coverage scorecard 0–4 per technique"],
            ["6. Feed back", "Deliver findings, build fixes, retest", "Gap report, new detections, retest date"],
          ],
        },
      },
      {
        h: "Scoring: the difference between theatre and engineering",
        p: [
          "Every executed technique gets a coverage score from 0 to 4: 0 no telemetry exists, 1 telemetry exists but nobody looks, 2 an alert fires but is not tuned, 3 a tuned alert fires and is triaged, 4 detection plus an automated or playbook response. The scorecard is the engagement's real product. A chain that reached the objective while staying invisible at score 0–1 is not a victory — it is a map of nine problems worth more than the entire engagement fee.",
        ],
        bullets: [
          "Score against telemetry you captured, not against the defender's word",
          "Score every technique, including the boring ones — persistence is where programs rot",
          "Retest after fixes: a score without a retest date is an opinion",
        ],
      },
    ],
    keyPoints: [
      "Emulation is scored against a chosen adversary profile, not against a findings list",
      "Every phase produces a written artifact; no artifact, no phase",
      "The 0–4 coverage scorecard is the product; the intrusion is just the instrument",
      "A technique is only 'covered' when it is detected, triaged, and responded to",
    ],
    attack: {
      tactic: "Reconnaissance",
      techniques: [
        ["T1595", "Active Scanning — emulation planning starts here"],
        ["T1592", "Gather Victim Host Information — profile before you probe"],
      ],
    },
    cross: {
      blue: "Insist on the scorecard before the engagement starts: it forces red to log UTC, tag techniques, and share telemetry timing so blue can replay the chain in the SIEM.",
      purple: "The lifecycle IS your loop. Own phases 5 and 6 — convert red's operator log into hunt hypotheses and retest dates.",
      red: "You are an instrument, not an attacker. Your discipline (logging, tagging, restraint) is what makes the measurement possible.",
    },
    lab: {
      title: "Design an emulation engagement on paper",
      brief:
        "Pick a documented ransomware-adjacent adversary profile. Produce the phase-1-to-3 artifact set for a two-week engagement against a fictional company of 800 employees, hybrid identity, one cloud provider.",
      steps: [
        "Write the objective statement in one sentence that a CFO would approve",
        "List the eight techniques your profile uses, mapped to ATT&CK IDs",
        "Define the success measure per technique before execution",
        "Draft stop conditions: three things that end the exercise immediately",
      ],
      artifact: "A 2-page engagement plan (scope, profile, measures, stop conditions)",
      rubric: [
        "Objectives are measurable, not vibes ('prove X by Y')",
        "Techniques carry ATT&CK IDs and expected telemetry per technique",
        "Stop conditions are unambiguous and executable by the operator alone",
      ],
    },
    related: ["r-attack", "r-ethics", "p-loop"],
  },
  {
    slug: "r-attack",
    track: "red",
    stage: 0,
    title: "ATT&CK as the emulation language",
    tagline: "A shared vocabulary that turns 'we were in' into 'T1059.001 at 14:02:11 UTC'.",
    minutes: 30,
    objectives: [
      "Navigate the ATT&CK matrix: tactics as columns of objectives, techniques as the methods",
      "Translate an adversary profile into a technique sequence",
      "Explain why technique-level planning beats tool-level planning",
    ],
    sections: [
      {
        h: "Tactics, techniques, sub-techniques",
        p: [
          "ATT&CK organizes adversary behavior into fourteen tactics — the 'why' (initial access, credential access, lateral movement…) — and hundreds of techniques — the 'how'. Sub-techniques add precision: T1059 is 'Command and Scripting Interpreter', T1059.001 is PowerShell. Emulation plans at sub-technique level because detection coverage lives at that level: 'we detect T1059' is marketing; 'we detect encoded PowerShell spawned by Office with no parent case' is engineering.",
          "The framework evolves — recent versions reorganize stealth and defense-evasion behavior into sharper buckets and add techniques for AI-system abuse. Treat the current matrix as the source of truth on the day you plan, not as a memorized snapshot.",
        ],
      },
      {
        h: "From profile to chain",
        p: [
          "An adversary profile is a curated subset: which groups matter to this business, which techniques they actually use, in what order, with what preferences. A good profile fits on one page per adversary and lists techniques with a confidence note. The emulation chain then sequences profile techniques across the target's real environment: profile says T1566 → T1059 → T1053.005 → T1003.001 → T1021; your plan says where each lands, what 'success' looks like, and what telemetry each step should leave.",
        ],
        table: {
          head: ["Planning unit", "Problem", "Fix"],
          rows: [
            ["Tools ('we used Cobalt')", "Tool churns every quarter; coverage tied to a product", "Plan the technique the tool implements"],
            ["Tactics only ('we did lateral movement')", "Too coarse — hundreds of techniques share a tactic", "Plan sub-techniques"],
            ["Chains of sub-techniques", "Matches how defenders build detections", "Sequence with expected telemetry per step"],
          ],
        },
      },
      {
        h: "The navigator discipline",
        p: [
          "ATT&CK Navigator layers make coverage visible: one layer per engagement, techniques colored by score, shared as JSON with blue and purple. When three teams argue about coverage, the navigator layer ends the argument. Version your layers like code: v3 of 'APT-emulation-Q1' beats 'final_final'.",
        ],
        bullets: [
          "One navigator layer per engagement, scored 0–4 per technique",
          "Share the layer file in the engagement repo, next to the operator log",
          "Re-score after fixes and diff the layers — the diff is the program's ROI",
        ],
      },
    ],
    keyPoints: [
      "Tactics are objectives, techniques are methods, sub-techniques are where detections live",
      "Plan chains of sub-techniques with expected telemetry per step",
      "ATT&CK Navigator layers are the shared scoreboard of the triad",
      "The matrix evolves; check the current version when planning",
    ],
    attack: {
      tactic: "All tactics",
      techniques: [
        ["T1059.001", "PowerShell — the classic detection battleground"],
        ["T1053.005", "Scheduled Task — persistence with clean telemetry"],
        ["T1021.001", "Remote Desktop Protocol — lateral movement staple"],
      ],
    },
    cross: {
      blue: "Map every detection you own to ATT&CK IDs and publish your own layer. The gap between red's executed layer and blue's detection layer is the roadmap.",
      purple: "Maintain the program-level navigator: accumulate all engagement layers into a heat map of the environment's true coverage.",
      red: "No technique in your plan is untagged. If you cannot name the ID, you have not understood what you are doing.",
    },
    lab: {
      title: "Build a profile-to-chain translation",
      brief:
        "Take a one-paragraph adversary profile (provided in the kata pack) and produce a five-step emulation chain for a Windows-on-prem environment with M365 identity.",
      steps: [
        "Assign a sub-technique ID to every behavior the profile names",
        "For each step, write the expected telemetry in one line (which log, which fields)",
        "Mark which steps you would run as 'atomic' vs full-chain",
        "Produce a navigator layer skeleton with the five techniques unscored",
      ],
      artifact: "Chain table + navigator layer JSON",
      rubric: [
        "Every behavior maps to a real sub-technique ID",
        "Telemetry lines name log sources, not vibes ('EDR shows X')",
        "Atomic vs full-chain choices are justified per step",
      ],
    },
    related: ["r-lifecycle", "b-attack", "p-coverage"],
  },
  {
    slug: "r-ethics",
    track: "red",
    stage: 0,
    title: "RoE, ethics & law",
    tagline: "Authorization is the load-bearing wall. Everything else is decoration.",
    minutes: 20,
    objectives: [
      "State what rules of engagement must settle before any packet is sent",
      "Recognize the legal boundaries that no scope document can cross",
      "Apply deconfliction and stop conditions in a live-operation scenario",
    ],
    sections: [
      {
        h: "What RoE must settle",
        p: [
          "Rules of engagement are the contract that makes the operation legal, safe, and scoreable. Before execution starts, the document answers: what systems are in scope (by name, not 'the corpnet'); which techniques are permitted, and which are explicitly forbidden; what data may be touched and what must never be exfiltrated (real PII never leaves); who to call when something breaks (deconfliction contacts, with an out-of-band channel); and the stop conditions — events that end the operation immediately without asking.",
          "Ambiguity is resolved as 'no'. If the RoE does not say you can, you cannot. An operator who improvises outside the document has ended the engagement and started an incident.",
        ],
        bullets: [
          "Scope by named asset ranges and identities, never by vibes",
          "Technique whitelist/blacklist agreed in writing, mapped to ATT&CK",
          "Stop conditions: production breakage, real data exposure, 3rd-party impact, deconfliction unreachable",
        ],
      },
      {
        h: "The non-negotiables",
        p: [
          "Some things no scope document can authorize: unauthorized access to third parties (your 'test' email to a supplier's real helpdesk is their incident); harming safety-critical systems; using or possessing real stolen data; and attacking things you do not own or do not have written permission to attack — including a colleague's laptop outside scope, 'just to see'. Computer-misuse and computer-fraud laws in most jurisdictions criminalize unauthorized access regardless of intent, and intent is judged by your artifacts: an operator log is also an evidence log, so keep it clean.",
          "Ethics runs past legality. The organization trusts you with the keys to break in; you repay that with transparency about what you touched, honesty about what worked, and restraint when the interesting path is also the forbidden one.",
        ],
      },
      {
        h: "Deconfliction in practice",
        p: [
          "Real incidents do not check your calendar. Deconfliction is the protocol that separates your traffic from a live intrusion: a named contact on both sides, a shared signal (a code phrase in the ticket, an IP range flag), and a rule that when the defender cannot confirm your operation, you stop. The cost of a false alarm is an hour of stand-down; the cost of blending with a real intrusion is losing the client's incident.",
        ],
        table: {
          head: ["Trigger", "Action"],
          rows: [
            ["Defender reports unknown activity matching yours", "Produce operator log excerpt within 15 minutes"],
            ["Activity you cannot explain appears in your path", "Pause, notify both sides, wait for clearance"],
            ["Stop condition met", "Halt, preserve state, stand down — no 'just finishing'"],
          ],
        },
      },
    ],
    keyPoints: [
      "RoE settles scope, technique permits, data rules, contacts, and stop conditions — before execution",
      "Ambiguity means no; improvising outside the document ends the engagement",
      "Unauthorized access is criminal regardless of intent; scope documents cannot cross legal red lines",
      "Deconfliction: when the defender can't confirm you, you stop",
    ],
    cross: {
      blue: "Keep a red-operation calendar and a fast verification path. Your first question on any anomaly should be 'is this scheduled work?' — and you need the channel to ask in minutes.",
      purple: "Ethics and scope apply to purple simulations too: an atomic test run outside agreement is still an unauthorized action.",
      red: "Your operator log is evidence. Write every entry as if a lawyer and a client will read it, because one day both will.",
    },
    lab: {
      title: "RoE teardown",
      brief:
        "Review a deliberately flawed RoE document (kata pack) and rewrite it into a signable contract.",
      steps: [
        "List every ambiguity that could be abused or misread",
        "Rewrite scope as named assets, CIDR ranges, and identity groups",
        "Add three stop conditions and one deconfliction protocol with channels",
        "Write the one-paragraph 'operator certification' each team member signs",
      ],
      artifact: "Revised RoE document + findings memo",
      rubric: [
        "No sentence in the revised RoE can be read two ways",
        "Stop conditions are binary and observable",
        "The memo cites the specific flaw behind each rewrite",
      ],
    },
    related: ["r-lifecycle", "p-model", "b-loop"],
  },
  {
    slug: "r-osint",
    track: "red",
    stage: 1,
    title: "OSINT & attack-surface mapping",
    tagline: "The breach usually starts with a search box, not an exploit.",
    minutes: 30,
    objectives: [
      "Run a passive reconnaissance pass across domain, people, code, and cloud surface",
      "Prioritize findings into an initial-access shortlist",
      "Keep OSINT activity passive and unattributable to the engagement",
    ],
    sections: [
      {
        h: "The four surfaces",
        p: [
          "Passive reconnaissance maps four surfaces. Domain surface: certificate-transparency logs, subdomain records, historical DNS, and acquisition history reveal forgotten hosts that still authenticate to the estate. People surface: conference talks, job posts, and org charts reveal the technology stack ('hiring an Okta engineer' is a disclosure) and the right names to phish. Code surface: employee public repos, commit metadata, and package publishing patterns leak internal names, secrets, and build conventions. Cloud surface: exposed storage buckets, public snapshots, and misconfigured tenant settings are the modern unlocked window.",
          "The output is an attack-surface map: every asset, its owner, its exposure, and its confidence score. The map decides where active recon earns its noise budget.",
        ],
        table: {
          head: ["Surface", "Examples of what leaks", "Cost"],
          rows: [
            ["Domain", "CT logs, stale subdomains, ASN, mail records", "Zero noise"],
            ["People", "Tech stack via hiring, exec names, phone patterns", "Zero noise"],
            ["Code", "Secrets in history, internal naming, build pipelines", "Zero noise"],
            ["Cloud", "Open buckets, metadata endpoints, tenant settings", "Zero noise"],
          ],
        },
      },
      {
        h: "From map to shortlist",
        p: [
          "Not every finding deserves a probe. Rank surface items by three axes: exposure (internet-reachable?), trust (does it hold credentials or sessions?), and staleness (abandoned things decay). The top of the list is usually boring: a password-reset portal nobody patched, a vendor portal with no MFA, a staging environment sharing the production IdP. Your shortlist feeds the active-recon plan, where each probe now buys maximum information per request.",
        ],
        bullets: [
          "Boring beats exotic: the unpatched vendor portal outranks the zero day",
          "Stale assets are attacker infrastructure: they no longer have owners",
          "Every shortlist item carries its evidence link — OSINT without provenance is rumor",
        ],
      },
      {
        h: "Passive means passive",
        p: [
          "OSINT discipline: use archives and third-party data rather than touching the target; if you must touch (DNS lookups are fine, login attempts are not), log it and rate-limit it. Attribution hygiene applies to the red team too — your research VM, your accounts, your browsing patterns should not fingerprint the engagement. And the same map you build is a map the real adversary has already built; blue should read your surface map as a gift list.",
        ],
      },
    ],
    keyPoints: [
      "Four OSINT surfaces: domain, people, code, cloud — all at zero network noise",
      "Rank findings by exposure, trust, and staleness into an access shortlist",
      "Provenance or it didn't happen: every finding carries its evidence link",
      "The surface map is deliverable gold for the defense",
    ],
    attack: {
      tactic: "Reconnaissance",
      techniques: [
        ["T1593", "Search Victim-Owned Websites"],
        ["T1589", "Gather Victim Identity Information"],
        ["T1597", "Gather Victim Network Information — CT logs, DNS history"],
      ],
    },
    cross: {
      blue: "Run the same OSINT pass quarterly and fix what it finds; a red operator's surface map is your asset-inventory gap analysis in disguise.",
      purple: "Turn recurring OSINT findings into standing hunt hypotheses: 'stale asset + valid creds' is a repeatable pattern worth a sweep.",
      red: "Your value is discipline, not cleverness: an unattributable, evidence-linked map beats a folder of screenshots.",
    },
    lab: {
      title: "Passive surface map of a fictional estate",
      brief:
        "Against the kata-pack fictional company (no live probing of any real entity), build the four-surface map from public and simulated data only.",
      steps: [
        "Collect 15+ assets across the four surfaces with evidence links",
        "Score each asset on exposure, trust, staleness (0–2 each)",
        "Produce the top-5 initial-access shortlist with rationale",
        "Write the defensive handoff: what blue should fix first and why",
      ],
      artifact: "Surface map spreadsheet + shortlist + handoff note",
      rubric: [
        "Every row has an evidence link and a confidence note",
        "Shortlist ordering is argued from the three axes, not intuition",
        "Handoff is written for the defender's benefit, not red's pride",
      ],
    },
    related: ["r-recon", "r-access", "b-loop"],
  },
  {
    slug: "r-recon",
    track: "red",
    stage: 1,
    title: "Active enumeration & the noise budget",
    tagline: "Every packet you send is a purchase. Spend like you have a budget.",
    minutes: 30,
    objectives: [
      "Enumerate a target systematically: hosts, services, identity, content",
      "Budget and attribute noise deliberately per environment zone",
      "Fingerprint versions and exposures that unlock specific technique paths",
    ],
    sections: [
      {
        h: "Systematic enumeration",
        p: [
          "Active recon answers four questions in order: what exists (host discovery), what runs (service and version fingerprinting), who is trusted (identity endpoints, auth flows, directory leaks), and what is reachable content (paths, APIs, admin panels). Each question has different noise costs: a full 65k-port scan of a subnet is a firework; a targeted probe of 443/22/3389 on a shortlist is a whisper. Walk the list in order — content discovery against a host you never fingerprinted is wasted noise.",
        ],
        table: {
          head: ["Question", "Cheap method", "Expensive method to avoid"],
          rows: [
            ["What exists", "Targeted ICMP/TCP probes of shortlist", "Full-subnet sweeps"],
            ["What runs", "Banner + TLS cert reads", "Aggressive scanner plugins against prod"],
            ["Who is trusted", "Reading public login pages, auth flow shapes", "Credential stuffing to 'test' lockout"],
            ["What content", "Careful wordlist requests, sitemap reads", "Full brute force with scanner fingerprints"],
          ],
        },
      },
      {
        h: "The noise budget",
        p: [
          "Noise is the probability that a defender notices you. It is a spendable resource: high-noise methods buy speed and completeness; low-noise methods buy dwell time. Decide per zone — a DMZ web app tolerates more scanning than a production ERP behind a tight IDPS — and record the decision in the plan. An operator who blows the budget in hour one has converted a two-week engagement into a two-hour one.",
          "Attribution is the second cost. Scanner user agents, TLS fingerprints, and request rhythm all name you as tooling. Shaping traffic to resemble the environment's real users (same client stacks, same working hours, same request grammar) is standard tradecraft — discussed here at the conceptual level; the engineering of specific evasion against named products is out of scope for this course and belongs to your lab's written rules.",
        ],
        bullets: [
          "Set a noise budget per zone in the plan; log spend as you go",
          "Prefer many quiet reads over one loud sweep",
          "Shape rhythm and client stack to the environment's own baseline",
        ],
      },
      {
        h: "What enumeration is worth",
        p: [
          "Version fingerprints and auth-flow shapes are technique selectors: an exposed SSO portal with NTLM fallback suggests one credential path; a management console on a default port suggests another. Enumeration output should read like a menu of next moves, each with its expected telemetry — because purple will later simulate exactly these steps to test whether the menu was noticed.",
        ],
      },
    ],
    keyPoints: [
      "Enumerate in order: existence → services → identity → content",
      "Noise is a budget: decide spend per zone, log it, don't blow it in hour one",
      "Fingerprints select techniques: recon output should be a menu with expected telemetry",
      "Traffic shaping is conceptual tradecraft; specific bypass engineering is out of course scope",
    ],
    attack: {
      tactic: "Discovery",
      techniques: [
        ["T1046", "Network Service Discovery"],
        ["T1018", "Remote System Discovery"],
        ["T1087", "Account Discovery"],
      ],
    },
    cross: {
      blue: "External scanning you didn't schedule is either your red team or your next incident; both need the same fast answer path.",
      purple: "Simulate the quiet end: most recon in the wild is slow and low, not a scanner fireworks show. Your atomic tests should match.",
      red: "A scan report is not recon. Recon ends with a decision menu and expected telemetry, not a CSV.",
    },
    lab: {
      title: "Run a budgeted enumeration pass",
      brief:
        "In the course lab range (a purpose-built training environment — never a system you lack written permission to test), run the four-question sequence under an explicit noise budget.",
      steps: [
        "Write the budget: max requests/min per zone, permitted methods",
        "Execute discovery → services → identity → content in order",
        "Log every probe (UTC, source, target, why) as you go",
        "Produce the decision menu: five next moves with expected telemetry",
      ],
      artifact: "Enumeration log + decision menu",
      rubric: [
        "Budget is stated before execution and respected throughout",
        "Log entries are UTC, minimal, and explain intent",
        "Menu items each name a technique and its likely telemetry",
      ],
    },
    related: ["r-osint", "r-access", "b-network"],
  },
  {
    slug: "r-access",
    track: "red",
    stage: 1,
    title: "Initial access tradecraft",
    tagline: "First contact is a process: campaign design, consent-gated consent, and clean handoff to the next stage.",
    minutes: 35,
    objectives: [
      "Describe the engagement-level anatomy of a phishing simulation end to end",
      "Compare initial-access families: email, identity portals, supply chain, physical",
      "Define the detection surface each family leaves for blue",
    ],
    sections: [
      {
        h: "Email at the engagement level",
        p: [
          "This course teaches phishing at the process level — campaign design, authorization, measurement — never as payload engineering. An authorized campaign: (1) defines its target set from the engagement objective, not curiosity; (2) builds a scenario the target population could plausibly face (a real vendor, a real internal system) approved by the organization; (3) uses infrastructure the RoE declares; (4) captures the measurement events — delivered, opened, clicked, credentialed, reported — in a dashboard shared with blue in real time; (5) stops immediately when the defensive signal arrives (users reporting, blue engaging) because the detection event is the point.",
          "The measurement is the deliverable. Click rate alone is theatre; the numbers that change behavior are report rate (did people flag it?), time-to-report, and what happened after the click in the telemetry.",
        ],
        table: {
          head: ["Metric", "Answers", "Better than"],
          rows: [
            ["Click rate", "Did the lure work?", "Nothing alone"],
            ["Report rate", "Do people recognize and act?", "Click rate"],
            ["Time-to-report", "Is the human sensor fast?", "Report rate alone"],
            ["Post-click telemetry", "Did blue see the callback?", "Everything above"],
          ],
        },
      },
      {
        h: "The other access families",
        p: [
          "Identity-portal access: password spraying, MFA fatigue, and recovery-flow abuse against a named identity provider — run as slow, measured campaigns with lockout math in the plan. Supply-chain access: compromising a trusted vendor or dependency to inherit trust — taught here as case-study analysis (the pattern, the blast radius, the detection burden), never as hands-on technique. Physical access: badge cloning and tailgating exist and are in scope only when the RoE explicitly names them and the organization accepts the risk.",
          "Every family converges on the same handoff: a foothold with credentials or a session. The next lesson of the chain is execution, and the quality of your handoff logging determines whether blue can measure anything at all.",
        ],
        bullets: [
          "Email campaigns: scenario realism, declared infra, live shared dashboard",
          "Identity attacks: rate math and lockout respect, or they are DoS, not recon",
          "Supply-chain access: case-study level in this course; detection burden analysis is the skill",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Initial access is the noisiest stage of the chain if blue has the sensors: new sending infrastructure in reputation feeds, lookalike domains registered days before, authentication from novel ASNs, MFA prompts at odd hours, and — if you are lucky — the user report that starts the clock. Red's job is to generate these events deliberately and log them with timestamps, so the coverage conversation can be specific: 'the lookalike domain registered 6 days before the campaign was visible in your passive DNS — that's a detection you could own.'",
        ],
      },
    ],
    keyPoints: [
      "Phishing is taught as engagement process: targets, scenarios, declared infrastructure, shared dashboard",
      "Report rate and time-to-report beat click rate as program metrics",
      "Identity-portal attacks need rate math — a spray that locks accounts is a denial of service",
      "Supply-chain access is a case-study topic here; its detection burden is the learnable skill",
    ],
    attack: {
      tactic: "Initial Access",
      techniques: [
        ["T1566", "Phishing — campaign-level anatomy"],
        ["T1110.003", "Password Spraying — rate-math discipline"],
        ["T1078.004", "Cloud Accounts — session theft patterns"],
      ],
    },
    cross: {
      blue: "Ask red for their campaign metadata (domains, senders, timing) before launch, then watch your stack receive it — the delta between what arrived and what you saw is your phishing-visibility score.",
      purple: "Convert campaign results into hunt hypotheses: 'lookalike domain visible in passive DNS T-5 days' is testable without ever phishing again.",
      red: "The exercise ends when the defense engages, not when the click lands. If blue never noticed, nobody learned anything.",
    },
    lab: {
      title: "Design a compliant phishing simulation",
      brief:
        "Design (paper only — no sending) an authorized campaign for the fictional estate, with every artifact the RoE and the measurement plan require.",
      steps: [
        "Define target set and plausible scenario; get the approval-flow diagram on paper",
        "Declare infrastructure: sending domains, landing infra, teardown plan",
        "Define the measurement table: five events, their capture point, their owner",
        "Write the abort conditions and the blue-side briefing schedule",
      ],
      artifact: "Campaign design document + measurement table",
      rubric: [
        "No element of the design requires payload or exploit engineering",
        "Measurement table covers the full event chain, not just clicks",
        "Abort conditions and blue briefings are explicit and timed",
      ],
    },
    related: ["r-osint", "r-exec", "b-email"],
  },
  {
    slug: "r-exec",
    track: "red",
    stage: 2,
    title: "Execution, staging & C2 channels",
    tagline: "A foothold is a pipe. The pipe's shape is what the sensors see.",
    minutes: 35,
    objectives: [
      "Map the execution families and the telemetry each leaves",
      "Explain C2 channel design trade-offs: bandwidth, jitter, legitimacy",
      "Conceptualize staging: from droplet to payload without writing malware",
    ],
    sections: [
      {
        h: "Execution families",
        p: [
          "Execution is how code runs on a host you do not own. The families: native interpreters (shell, PowerShell, Python) — highest fidelity, highest logging; signed binaries abused as interpreters (running script or DLL logic through tools the OS already trusts); container and workload runtimes where 'exec' is a feature; and serverless/cloud functions where execution happens on someone else's compute. Each family trades off fidelity (does it feel native?), noise (what logs?), and attribution (what does the process tree look like?).",
          "Staging is the delivery mechanic: the droplet that fetches the real payload, the loader that decodes it, the chain of small steps that keeps each one boring. Conceptually, staging is about splitting one loud action into several quiet ones — and every split adds a detection seam purple can test.",
        ],
        table: {
          head: ["Family", "Fidelity", "Typical telemetry"],
          rows: [
            ["Native interpreter", "High", "Script-block logs, process tree, module loads"],
            ["Signed-binary abuse", "Medium", "Parent-child anomaly, command-line oddities"],
            ["Container exec", "Feature-like", "Audit logs, API calls, admission events"],
            ["Cloud function", "Abstracted", "Provider audit trail, function logs"],
          ],
        },
      },
      {
        h: "C2 channel design",
        p: [
          "Command and control is a channel-design problem: your traffic must look enough like the host's normal traffic to survive, while carrying enough bandwidth to be useful. The design axes: protocol (HTTPS blends with the web; DNS is slow but everywhere; a chat/issue-tracker API rides business traffic), timing (beacons at fixed intervals are a signature; jitter and circadian rhythm mimic humans), volume (task bursts vs steady drip), and path (direct, via redirectors, through legitimate domains the host already visits).",
          "This course designs channels conceptually — axis by axis — and analyzes them from the detection side. We do not build beacon engineering, and named-product bypass is out of scope. What you should be able to do: read any channel design and state, per axis, what telemetry it creates and which hunt would catch it.",
        ],
        bullets: [
          "Beacon cadence, jitter, and circadian shaping — each leaves a statistical fingerprint",
          "Legitimate-channel abuse (SaaS APIs) trades bandwidth for trust",
          "Every redirector is a detection seam: infrastructure patterns repeat across campaigns",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Execution and C2 are the most sensor-rich stages: script-block and module-load logging, process trees with anomalous parents, TLS sessions to first-seen infrastructure, periodic flows whose inter-arrival times are too regular, and DNS patterns that resolve few names with long TTLs. When red logs its C2 design alongside the chain, purple can simulate the same rhythm on a canary and blue can measure whether the statistical hunts fire — that triangle is the loop at its best.",
        ],
      },
    ],
    keyPoints: [
      "Execution families trade fidelity, noise, and attribution — know which you are buying",
      "Staging splits one loud action into several quiet ones; each split is a detection seam",
      "C2 is channel design: protocol, timing, volume, path — each axis has a telemetry cost",
      "Design conceptually here; building beacons or product-specific bypasses is out of scope",
    ],
    attack: {
      tactic: "Command and Control",
      techniques: [
        ["T1071.001", "Web Protocols — HTTPS C2 blending"],
        ["T1095", "Non-Application Layer Protocol"],
        ["T1105", "Ingress Tool Transfer — staging mechanics"],
      ],
    },
    cross: {
      blue: "Statistical detection beats string matching here: hunt for periodicity, first-seen infrastructure, and parent-child anomalies rather than signatures.",
      purple: "C2-rhythm simulation is your highest-value atomic test: run the cadence on a canary, let blue hunt the jitter stats.",
      red: "Log the channel design, not just the actions — the design is what makes coverage scoring honest.",
    },
    lab: {
      title: "Channel-design review, detection side up",
      brief:
        "Given three written channel designs (kata pack: HTTPS with jitter, DNS tunneling sketch, SaaS-API relay), produce a detection analysis for each.",
      steps: [
        "For each design, list the telemetry axes it touches (network, endpoint, identity)",
        "State the strongest single detection opportunity per design",
        "State the weakest — where the design is nearly invisible and why",
        "Propose one purple atomic test per design that would measure that weakness",
      ],
      artifact: "Three detection-analysis memos (1 page each)",
      rubric: [
        "Analyses name telemetry sources, not just 'EDR'",
        "The weakest-point argument shows you understand the design's trade-offs",
        "Atomic tests are safe, scoped, and measurable",
      ],
    },
    related: ["r-access", "r-stealth", "p-themes"],
  },
  {
    slug: "r-creds",
    track: "red",
    stage: 2,
    title: "Credentials & privilege escalation",
    tagline: "Most chains don't break in — they log in.",
    minutes: 30,
    objectives: [
      "Inventory the credential sources on a modern Windows/AD estate",
      "Explain escalation logic: what the OS trusts, and how trust is redirected",
      "Relate credential techniques to the telemetry blue depends on",
    ],
    sections: [
      {
        h: "Where credentials live",
        p: [
          "On a compromised host, credentials exist in memory (active sessions, LSASS), on disk (files, configs, browser stores, GPP leftovers), in the directory (service accounts with weak legacy options, delegations), and in the cloud (tokens, refresh grants, OAuth consents). Each source has an access method, a requirement (privilege, code on host, network position), and a telemetry trail. Conceptual fluency matters more than tool knowledge: when you can say 'this technique needs interactive logon session rights and it trips process-access sensors,' you have said what blue needs to hear.",
        ],
        table: {
          head: ["Source", "Requirement", "Classic detection surface"],
          rows: [
            ["LSASS memory", "Local admin + process access", "Handle-access auditing, protected-LSP events"],
            ["Files & configs", "File read on host", "Access to sensitive paths, archive bursts"],
            ["Directory (AD)", "Network position, any domain creds", "Recon queries, Kerberos abuse patterns"],
            ["Cloud tokens", "Consent/session access", "Impossible-travel, new consents, token replay"],
          ],
        },
      },
      {
        h: "Escalation logic",
        p: [
          "Privilege escalation is rarely one exploit; it is finding a trust shortcut. The recurring families: missing patches (known, high-value, always worth checking first); misconfigurations that let a user control something the system trusts (service paths, scheduled tasks, script locations); delegation and group membership chains in AD (who can act as whom); and identity-provider trust in the cloud (consent flows, role assumptions, forgotten service principals). A disciplined operator enumerates these systematically — the enumeration itself is loud in the right logs, which is precisely the point.",
        ],
        bullets: [
          "Check patch state first: known escalation paths beat novel ones every time",
          "Trust redirects (writable paths a privileged process executes) are the classic misconfig",
          "In the cloud, 'escalation' is often role assumption and consent abuse",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Credential access leaves some of the loudest, most detectable residue in the whole chain: process-access handles to sensitive processes, mass file reads followed by archives, directory enumeration storms, Kerberos ticket anomalies with characteristic encryption choices, and consent grants that no user approval process expected. When red runs these steps with full logging, the gap analysis writes itself: which of these events existed in your telemetry, and which never arrived?",
        ],
      },
    ],
    keyPoints: [
      "Credential sources: memory, disk, directory, cloud — each with requirements and telemetry",
      "Escalation = finding trust shortcuts; enumerate patch/misconfig/delegation/consent families",
      "Conceptual fluency (requirement + telemetry) beats tool memorization",
      "Credential access is the loudest stage when telemetry is healthy",
    ],
    attack: {
      tactic: "Credential Access",
      techniques: [
        ["T1003.001", "LSASS Memory — the classic protected-process duel"],
        ["T1555", "Credentials from Password Stores"],
        ["T1068", "Exploitation for Privilege Escalation"],
      ],
    },
    cross: {
      blue: "If LSASS access is not alerting today, nothing else in this lesson matters; sensor health for process-access auditing is the single highest-value fix in most estates.",
      purple: "Credential-access simulations are safe and high-yield: simulated access against decoy stores measures detection without touching real secrets.",
      red: "Your log line for every credential action should name the requirement you satisfied — that is what makes the blue analysis possible.",
    },
    lab: {
      title: "Credential-source telemetry map",
      brief:
        "In the lab range, with a synthetic user base, enumerate the four credential sources and document the telemetry each access method would generate (paper + simulated logs).",
      steps: [
        "For each source, list two access methods and their requirements",
        "Write the expected telemetry line per method (log source + fields)",
        "Identify which telemetry exists in the lab's own logging stack today",
        "Mark the gaps — these become the purple phase of the exercise",
      ],
      artifact: "Credential telemetry map with gap column",
      rubric: [
        "Every access method has a requirement line and a telemetry line",
        "Gap column distinguishes 'no telemetry' from 'telemetry not collected'",
        "No step touches real user credentials",
      ],
    },
    related: ["r-lateral", "b-endpoint", "p-themes"],
  },
  {
    slug: "r-lateral",
    track: "red",
    stage: 2,
    title: "Lateral movement",
    tagline: "Between hosts is where the defense's best sensors live. Move like you know it.",
    minutes: 30,
    objectives: [
      "Compare lateral movement families: remote services, credentials reuse, session hijack",
      "Plan movement with hop discipline and expected telemetry",
      "Explain why identity-centric estates move lateral detection to the IdP",
    ],
    sections: [
      {
        h: "Movement families",
        p: [
          "You move when the objective is elsewhere. The families: remote service execution (management protocols and tools the estate already uses for administration — the abuse looks like admin, which is the problem); credential reuse (the same local password across a fleet turns one host into thirty); session and token abuse (steal or relay an authenticated identity rather than re-authenticating); and trust abuse (jump hosts, deployment pipelines, backup consoles — the systems that already have paths everywhere).",
          "In a modern estate, movement is increasingly identity-shaped: the laptop-to-server hop matters less than the service-principal-to-subscription hop. Treating 'lateral movement' as only an on-prem phenomenon is how programs miss the cloud half of the chain.",
        ],
        table: {
          head: ["Family", "Signature", "Detection sweet spot"],
          rows: [
            ["Remote service exec", "Admin tool from non-admin source", "Source-host × target-role matrix"],
            ["Credential reuse", "Same secret, many hosts", "Auth anomaly aggregation"],
            ["Session/token abuse", "Identity acting from wrong context", "Identity provider + conditional access logs"],
            ["Trust abuse", "Pipeline/console doing human things", "Service-identity behavior baselines"],
          ],
        },
      },
      {
        h: "Hop discipline",
        p: [
          "Every hop multiplies exposure: more hosts logging you, more network paths, more sessions. Hop discipline plans the minimum path with the expected telemetry written before the move: which protocol, from where to where, which identity, what the logs should show, and what the fallback is if that hop is detected. An unplanned hop is how engagements sprawl — and how the coverage scorecard becomes fiction, because nobody can say afterwards which steps were intended.",
          "The defense's strongest lateral sensors are relationship-based: source-host to target-role matrices (a finance workstation should never remotely manage a domain controller), service-identity baselines (a CI pipeline does not interactively log on), and identity-provider signals (same principal, new context). Red's movement plan tells purple exactly which relationships to simulate so those sensors get tested.",
        ],
        bullets: [
          "Plan hops with expected telemetry and fallbacks — written, before moving",
          "Source-role matrices catch more lateral movement than any signature",
          "Cloud movement is identity movement: log consents, role assumptions, token use",
        ],
      },
    ],
    keyPoints: [
      "Four movement families: remote services, credential reuse, session/token abuse, trust abuse",
      "Every hop multiplies exposure; hop discipline keeps the scorecard honest",
      "Source-host × target-role relationships are the defense's highest-value lateral sensor",
      "In cloud estates, lateral movement is identity movement",
    ],
    attack: {
      tactic: "Lateral Movement",
      techniques: [
        ["T1021.001", "Remote Desktop Protocol"],
        ["T1550.001", "Application Access Token — session reuse"],
        ["T1021.006", "Windows Management Instrumentation"],
      ],
    },
    cross: {
      blue: "Build the source-role matrix for your estate — it is an afternoon of work and it out-detects a shelf of signatures.",
      purple: "Simulate one hop per family per quarter; the matrix's blind rows show up within the first simulation.",
      red: "Movement is measurement too: a hop without logged telemetry is a wasted hop.",
    },
    lab: {
      title: "Plan a three-hop movement with telemetry annotations",
      brief:
        "On the lab range map, plan a compliant three-hop path from a workstation foothold to a simulated file-server objective.",
      steps: [
        "Write each hop: protocol, identity, source, target, why",
        "Annotate the telemetry each hop should produce (log + fields)",
        "Define the fallback per hop if telemetry suggests detection",
        "Mark which relationship matrix rows your hops would violate",
      ],
      artifact: "Movement plan with telemetry annotations",
      rubric: [
        "Hops are minimal and every one has a stated purpose",
        "Telemetry annotations are specific (log source, fields, not 'SIEM')",
        "Matrix-violation marks show you understand relationship detection",
      ],
    },
    related: ["r-creds", "b-network", "p-telemetry"],
  },
  {
    slug: "r-cloud",
    track: "red",
    stage: 3,
    title: "Cloud & hybrid identity exploitation",
    tagline: "The perimeter is an API key now. The castle is a JSON document.",
    minutes: 35,
    objectives: [
      "Model cloud trust: identities, roles, policies, and the consent plane",
      "Walk the classic cloud chain conceptually: token → role → service → data",
      "Describe hybrid identity paths between on-prem and cloud tenants",
    ],
    sections: [
      {
        h: "The cloud trust model",
        p: [
          "Cloud 'access' decomposes into four planes: identity (who the platform believes you are — users, service principals, federated guests), authorization (what policy documents allow), network exposure (what the internet can reach), and the consent/bridge plane (OAuth grants, tenant-to-tenant relationships, connectors). Attacks are rarely kernel exploits; they are policy reading and trust chaining. The skill is reading authorization like an operator: which principal can assume which role, under which condition, from which network — then finding the path the policy author forgot.",
        ],
        table: {
          head: ["Plane", "Abuse pattern", "Audit evidence"],
          rows: [
            ["Identity", "Token theft, replay, federated abuse", "Sign-in logs, token issuance"],
            ["Authorization", "Role assumption chains, policy wildcards", "Assume-role events, policy changes"],
            ["Network", "Exposed services, metadata endpoints", "VPC flow, access logs"],
            ["Consent/bridge", "OAuth app grants, connector abuse", "Consent logs, app registrations"],
          ],
        },
      },
      {
        h: "The classic cloud chain",
        p: [
          "Conceptually, most cloud intrusions follow one shape: obtain a token (leaked key, stolen session, consented OAuth app) → enumerate what that identity can see (policy and API discovery) → escalate by assuming a role the policy graph allows → persist via a mechanism the platform itself offers (new key, new app registration, new federated trust) → reach the data service the objective names. Each step is a normal API call. There is no exploit to patch — which is why audit-log detection is the entire defense, and why red operators who understand policy graphs are worth more than ones who memorize exploit scripts.",
          "Hybrid estates add the bridge: directory synchronization accounts, legacy auth paths between on-prem identity and the tenant, and the fact that a domain admin on-prem is often a cloud admin in practice. The bridge is where the two sensor stacks (endpoint/network and cloud audit) meet — and where their blind spots usually align.",
        ],
        bullets: [
          "Token → enumerate → assume → persist → data: learn the shape, not the tool names",
          "Persistence in cloud is platform-native (keys, apps, federations) — inventory those like endpoints",
          "Hybrid bridges (sync accounts, legacy auth) are the highest-value cloud targets",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Cloud audit logs are complete but unread: the defense problem is signal, not collection. The detections that work are behavioral — a service principal assuming a role it never touched before, consent grants to unvetted apps, policy changes outside change windows, sign-ins from impossible geographies for that principal. Red's chain plan, annotated with the API call per step, lets purple simulate each step safely (read-only where possible) and lets blue measure which behavioral rules fire.",
        ],
      },
    ],
    keyPoints: [
      "Cloud attacks are policy-graph and trust-chain problems, not exploits",
      "The classic chain: token → enumerate → assume role → persist natively → data",
      "Cloud persistence is platform-native — inventory keys, apps, federations like endpoints",
      "Hybrid bridges align the blind spots of two sensor stacks; audit them hardest",
    ],
    attack: {
      tactic: "Privilege Escalation",
      techniques: [
        ["T1078.004", "Cloud Accounts — token and session abuse"],
        ["T1098.001", "Additional Cloud Credentials — native persistence"],
        ["T1552.005", "Cloud Instance Metadata API"],
      ],
    },
    cross: {
      blue: "Behavioral cloud rules (first-time role assumption, new consents, off-window policy changes) are your highest-yield detections; log completeness is table stakes, signal is the craft.",
      purple: "Simulate with read-only API actions wherever possible — enumeration is testable without any write permission.",
      red: "Learn to read policy documents fluently; the forgotten path in the graph is the engagement.",
    },
    lab: {
      title: "Policy-graph reading drill",
      brief:
        "Given a synthetic tenant's role/policy graph (kata pack, fully fictional), trace three trust paths from a low-privilege principal to a data service.",
      steps: [
        "Draw the graph: principals, roles, conditions, trust edges",
        "Trace the three paths and name the API call per step",
        "Annotate each step with the audit-log event it produces",
        "Write the defensive rule that would catch each path (behavioral, not IOCs)",
      ],
      artifact: "Graph diagram + traced paths + three defensive rules",
      rubric: [
        "Paths are legal within the graph (no invented permissions)",
        "Every step names its audit event type",
        "Defensive rules are behavioral and specific to the path",
      ],
    },
    related: ["r-creds", "b-cloudlogs", "p-cloudel"],
  },
  {
    slug: "r-persistence",
    track: "red",
    stage: 3,
    title: "Persistence anatomy",
    tagline: "The most boring stage of the chain is where most programs are weakest.",
    minutes: 25,
    objectives: [
      "Classify persistence by restart-survival, privilege, and visibility",
      "Explain why persistence is the highest-coverage-failure stage",
      "Design persistence inventory as a standing defensive process",
    ],
    sections: [
      {
        h: "The persistence families",
        p: [
          "Persistence is anything that makes your access survive without you. Classify every mechanism on three axes: does it survive reboot (autostart vs session-bound), what privilege it needs (user vs admin vs system), and how visible it is (a scheduled task is inventory; a firmware implant is not). The classic families: autostart execution (run keys, services, tasks, extensions), account material (new or modified accounts, keys, federation trusts), and workflow abuse (CI pipelines, backup jobs, MDM policies — systems that legitimately execute code on schedule).",
          "The workflow family is the modern growth area: a build pipeline that runs your code on every commit is persistence with a legitimate reason to exist. Inventorying and baselining it is defense work red should force.",
        ],
        table: {
          head: ["Family", "Example", "Survives reboot", "Inventory visibility"],
          rows: [
            ["Autostart", "Service, run key, task", "Yes", "High (enumerable)"],
            ["Account material", "New key, federation trust", "Yes", "Medium (needs audit config)"],
            ["Workflow", "Pipeline job, backup script", "Yes", "Low (ownerless)"],
            ["Session-bound", "Web shell, IMPLANT in memory", "No", "Low"],
          ],
        },
      },
      {
        h: "Why coverage fails here",
        p: [
          "Persistence techniques are old, documented, and stable — which is exactly why programs stop testing them. The coverage scorecard across hundreds of engagements shows the same shape: initial access and execution are covered (they are exciting), persistence scoring drags (it is boring), and real intrusions consequently dwell for months on mechanisms everyone forgot to watch. The purple retest calendar should weight boring stages heavier than exciting ones.",
          "Second failure mode: telemetry exists but is not owned. Scheduled-task creation events arrive in the SIEM and are routed nowhere. Score 1 — telemetry exists, nobody looks — is the most common score in persistence, and the cheapest to fix.",
        ],
        bullets: [
          "Weight retests toward boring, stable techniques (persistence, discovery)",
          "Score-1 persistence telemetry is the cheapest gap in the estate",
          "Workflow persistence needs an owner in the asset inventory, or it is invisible",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Healthy persistence telemetry: creation/modification events for every autostart family, account and key changes with approval context, workflow execution with identity and repo provenance. The hunt that matters: diff the live inventory against baseline — persistence is one of the few technique families where 'list everything and diff' is tractable. Red's contribution is running its persistence chain with full logging so the diff can be tuned against reality.",
        ],
      },
    ],
    keyPoints: [
      "Classify persistence: reboot survival, privilege, visibility",
      "Boring techniques get the least testing and the most real-world dwell — retest them more",
      "Score 1 (telemetry exists, nobody looks) dominates persistence coverage",
      "Inventory-and-diff is the tractable hunt for most persistence families",
    ],
    attack: {
      tactic: "Persistence",
      techniques: [
        ["T1053.005", "Scheduled Task"],
        ["T1543.003", "Windows Service"],
        ["T1098", "Account Manipulation"],
      ],
    },
    cross: {
      blue: "Build the autostart + account + workflow inventory and alert on diffs; persistence is where a weekend of work buys a year of coverage.",
      purple: "Schedule persistence retests quarterly regardless of how boring they feel — that's where programs rot.",
      red: "Your persistence step is the most valuable logging in the chain; treat it with full-fidelity evidence discipline.",
    },
    lab: {
      title: "Persistence inventory diff",
      brief:
        "Using the lab range, capture a baseline of all enumerable persistence mechanisms, then (with the instructor's simulated implant) diff after a controlled change.",
      steps: [
        "Enumerate autostart, account, and workflow families into a baseline file",
        "After the controlled change, produce the diff",
        "Classify each diff line: benign change, noise, or true positive",
        "Write the standing rule that would have caught the change automatically",
      ],
      artifact: "Baseline + diff + standing rule",
      rubric: [
        "Baseline covers all three families",
        "Diff classifications are argued, not guessed",
        "Standing rule is implementable in the lab's own log stack",
      ],
    },
    related: ["b-attack", "p-tuning", "r-exfil"],
  },
  {
    slug: "r-exfil",
    track: "red",
    stage: 3,
    title: "Data staging & exfiltration",
    tagline: "The objective is the data. Everything before this was travel.",
    minutes: 25,
    objectives: [
      "Model the exfiltration problem: volume, destination, rhythm",
      "Compare channel families against detection economics",
      "Define the 'reasonable doubt' line that RoE sets on data handling",
    ],
    sections: [
      {
        h: "Staging: collect, compress, wait",
        p: [
          "Before anything leaves, data is staged: located (discovery queries that enumerate shares, mailboxes, databases), collected (copied into one controllable place), and shaped (archived, sometimes encrypted, usually split into sizes the channel can carry). Staging is where blue's best value detections live — mass file access followed by archive creation is a pattern with few legitimate owners — and it is where red's chain plan must be most explicit, because staging telemetry is rich and staging mistakes (touching data outside RoE) are the most serious failures an engagement can produce.",
        ],
        table: {
          head: ["Stage", "Activity", "Rich detection pattern"],
          rows: [
            ["Locate", "Discovery queries over shares/mailboxes", "Volume + sequence anomalies"],
            ["Collect", "Copy to one location", "Mass read → one write"],
            ["Shape", "Archive/encrypt/split", "Archive creation after mass read"],
          ],
        },
      },
      {
        h: "Channel families & detection economics",
        p: [
          "Exfiltration channels trade volume against trust: direct uploads to attacker infrastructure are fast and loud; cloud storage providers are trusted, high-volume, and firewalled into legitimacy; existing business channels (mail, sync clients, SaaS uploads) have the best trust of all; and covert low-and-slow channels trade days of patience for near-invisibility. Detection economics favor behavioral rules — volume against baseline, first-seen destinations, service-account uploads — over trying to inspect every byte. The defense's honest statement is: we cannot see all exfiltration; we can see exfiltration that differs from our baseline. Purple's job is to test exactly that statement.",
          "RoE and data handling: in authorized engagements, exfiltration targets are synthetic (dummy data, canary files) and real data never leaves the environment — ever. The chain simulates the moves; the data stays home. This is not just ethics: it makes the exercise re-runnable and the telemetry comparable.",
        ],
        bullets: [
          "Trust ladder: attacker infra < cloud storage < business SaaS channels",
          "Behavioral rules (baseline volume, first-seen destination) beat byte inspection",
          "Engagement exfiltration uses synthetic data — real data never leaves",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "The exfil stage rewards the patient defender: archive creation after mass reads, upload sessions to first-seen destinations, business-channel usage outside the owner's rhythm, and DNS or flow patterns whose volumes move against baseline. Red's staging logs make each of these testable. When the engagement uses canary files with known hashes, blue can prove end-to-end: the canary entered the chain, the chain carried it, the telemetry saw it — or didn't, which is the gap of the week.",
        ],
      },
    ],
    keyPoints: [
      "Staging (locate → collect → shape) carries the richest detection patterns in the chain",
      "Channel trust ladder: attacker infra < cloud storage < business channels",
      "Defense = behavioral baselines, not byte inspection; say it honestly",
      "Engagements exfiltrate synthetic data only; real data never leaves",
    ],
    attack: {
      tactic: "Exfiltration",
      techniques: [
        ["T1567.002", "Exfiltration to Cloud Storage"],
        ["T1041", "Exfiltration Over C2 Channel"],
        ["T1074", "Data Staged"],
      ],
    },
    cross: {
      blue: "Baseline per-channel upload volume and alert on first-seen destinations; that pair catches more exfil than DLP alone.",
      purple: "Canary-file chains are your cleanest end-to-end coverage proof: known data, known path, measurable telemetry.",
      red: "Staging discipline is RoE discipline: the moment your collection touches out-of-scope data, the engagement is over.",
    },
    lab: {
      title: "Canary-chain design",
      brief:
        "Design a canary-file exfiltration test for the lab range: synthetic data, full chain, measurable at every hop.",
      steps: [
        "Create canary files with unique markers and document their hashes",
        "Define the chain: locate → collect → shape → channel → destination (all synthetic)",
        "List the telemetry event each hop should produce",
        "Run it (or paper-run it) and mark which events actually appeared",
      ],
      artifact: "Canary chain design + event checklist with results",
      rubric: [
        "All data synthetic; no real data path exists in the design",
        "Every hop has an expected telemetry event",
        "Results honestly mark absence — that column is the gap report",
      ],
    },
    related: ["r-persistence", "b-pipeline", "p-sweeps"],
  },
  {
    slug: "r-stealth",
    track: "red",
    stage: 4,
    title: "Stealth tradecraft",
    tagline: "Not hiding — looking like everyone else. The failure you create is discrimination.",
    minutes: 30,
    objectives: [
      "Define stealth as a discrimination problem for the defender",
      "Survey the technique families conceptually and their telemetry shifts",
      "Write the RoE language for stealth objectives and success measures",
    ],
    sections: [
      {
        h: "The discrimination problem",
        p: [
          "Stealth does not break anything. Sensors fire, data flows, analysts glance — and the event is classified as routine. The failure is discrimination: the defense's ability to separate adversary behavior from legitimate behavior. This framing matters for RoE: most engagements permit a stealth objective where they forbid impairment, because no control is damaged and nothing needs restoring. The objective still goes in writing with a success measure agreed up front — for example, 'activity survives unclassified through four hours of analyst review across two host roles.'",
        ],
        table: {
          head: ["Family", "Concept", "Telemetry shift"],
          rows: [
            ["Masquerading", "Borrow names, paths, arguments from legit tooling", "Process name stops predicting behavior"],
            ["Obfuscated content", "Encode, pack, pad payload material", "Signatures and script blocks stop matching"],
            ["Trusted execution", "Route logic through signed, expected binaries", "Only one line of the tree looks odd"],
            ["Artifact concealment", "Hide files, tasks, mount points from listing", "Expected entries go missing"],
          ],
        },
      },
      {
        h: "Why signatures lose",
        p: [
          "Signature matching loses to stealth by construction: new bytes have no signature, and borrowed names anchor the signature to the wrong process. Stealth forces a different posture on blue — behavioral correlation (the tree, the rhythm, and the timing are odd even when each event alone looks normal), anomaly baselining (which accounts run which binaries, from which paths, at which hours), and enrichment (hash reputation, signing status, parent-child history) that turns a quiet event into a loud one. This course covers stealth conceptually: what each family changes in telemetry. Engineering specific bypasses against named products is out of scope and belongs only inside a written lab scope.",
        ],
        bullets: [
          "Masquerading is the cheapest family and the most underestimated",
          "Argument spoofing: command lines that read as admin while one parameter carries the payload",
          "Concealment flips the signal: expected entries vanish instead of suspicious ones appearing",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Stealth leaves residue even when it works: legitimate binaries in unusual paths, parents, or user contexts; command lines that decode to something the name does not match; short-lived processes that touch the network and exit; persistence entries whose names closely mirror real ones; entropy outliers. No single event convicts — the discriminator is the join of who, what, where, when, and how often. Which is why purple replay exercises matter more than any individual rule.",
        ],
      },
    ],
    keyPoints: [
      "Stealth = discrimination failure, not control failure; RoE-able with a written success measure",
      "Four families: masquerading, obfuscation, trusted execution, artifact concealment",
      "Signatures lose by construction; correlation + baselines + enrichment are the counter",
      "The discriminator is the join, never the single event",
    ],
    attack: {
      tactic: "Stealth",
      techniques: [
        ["T1036", "Masquerading"],
        ["T1027", "Obfuscated Files or Information"],
        ["T1218", "System Binary Proxy Execution"],
      ],
    },
    cross: {
      blue: "Invest in the join: process-tree correlation, per-role baselines, and enrichment pipelines defeat stealth; name-based alerts do not.",
      purple: "Replay stealth variants monthly — one masquerading variant per host role keeps the baseline honest.",
      red: "A stealth objective without an agreed measure is un-scoreable; write the measure before executing.",
    },
    lab: {
      title: "Specify a stealth-only loader",
      brief:
        "For a payload class your lab already detects, write the property list a stealth-only variant must satisfy — conceptually, before any code exists.",
      steps: [
        "List properties: name/path/command-line plausibility, parent-child fit, network rhythm",
        "Mark which properties are RoE-permitted in a stealth-only objective",
        "Write the success measure in analyst-review terms",
        "Write the one detection you would bet against this design",
      ],
      artifact: "Property list + success measure + counter-detection bet",
      rubric: [
        "No property requires product-specific bypass engineering",
        "Success measure is observable and time-bounded",
        "The counter-detection bet is argued from telemetry, not hope",
      ],
    },
    related: ["r-impairment", "b-detection", "p-variants"],
  },
  {
    slug: "r-impairment",
    track: "red",
    stage: 4,
    title: "Defense impairment & the line you do not cross",
    tagline: "Stealth bends perception; impairment breaks function. Different authority, different RoE, different risk.",
    minutes: 25,
    objectives: [
      "Distinguish impairment from stealth precisely, in RoE language",
      "Map what breaking each control family does to telemetry",
      "Design engagement controls that keep impairment requests honest",
    ],
    sections: [
      {
        h: "The precise line",
        p: [
          "Impairment degrades or disables protective function: killing sensors, unloading agents, deleting logs, tampering with the agents that prevent or record. Stealth changes how activity looks; impairment changes what the defense can know. That is why the authority differs: an impairment objective needs explicit, senior, written approval because it creates real, temporary risk — the window in which the defense is blind is a window real adversaries could use.",
          "In this course, impairment is a design-and-consequences topic: you learn to predict what each impairment does to the telemetry picture (which logs vanish, which alerts die, what recovery requires) without executing it. The engineering of disabling named products is out of scope.",
        ],
        table: {
          head: ["Impairment family", "Telemetry effect", "Recovery cost"],
          rows: [
            ["Sensor kill", "Endpoint events stop; gap is silent", "Agent reinstall, host audit"],
            ["Log tampering", "History becomes untrustworthy", "Restore + integrity investigation"],
            ["Config tampering", "Alerts die without events dying", "Change audit + retest"],
            ["Network blinding", "Flow/DNS visibility lost", "Probe repositioning"],
          ],
        },
      },
      {
        h: "Why defenders must plan for it anyway",
        p: [
          "Real adversaries impair; that is why modern sensors ship tamper protection and why 'who can stop the sensor' is an identity question. Blue's response is architectural, not hopeful: tamper-protected agents, off-host log shipping with write-once retention, sensor-health monitoring that alerts on silence (the absence of heartbeats is itself a signal), and out-of-band management planes that survive endpoint compromise. Purple's job: simulate the silent-window detection — can blue tell that a sensor died, within minutes, from a place the endpoint cannot lie to?",
          "For red engagements: if an impairment objective is approved, the plan must include the re-enable step, the time box, and the named approver on call during the blind window. An unattended blind window is a self-inflicted incident.",
        ],
        bullets: [
          "Impairment needs explicit senior approval, a time box, and a re-enable plan",
          "Silence detection (heartbeat monitoring) is the architectural counter",
          "Off-host, write-once logs turn tampering into an integrity event",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Impairment is visible if you watch for absence: a host whose events stop, an agent whose version or health changes, a configuration diff outside change windows, log shipping that stalls while the host is up. Build the dashboard of silence — sources that should be talking and are not — and impairment becomes one of the loudest things in the estate, which is exactly how the risk of the blind window gets paid down.",
        ],
      },
    ],
    keyPoints: [
      "Stealth bends perception; impairment breaks knowledge — different authority level",
      "Course scope: predict impairment effects on telemetry; execution is out of scope",
      "Silence is a signal: heartbeat monitoring catches sensor death",
      "Approved impairments get a time box, an approver on call, and a re-enable step",
    ],
    attack: {
      tactic: "Defense Impairment",
      techniques: [
        ["T1685", "Disable or Modify Tools — the sensor kill (was T1562.001)"],
        ["T1070", "Indicator Removal"],
        ["T1685.005", "Clear Windows Event Logs — 1102 is the alert"],
      ],
    },
    cross: {
      blue: "Build the dashboard of silence and move sensor-health off the endpoint; tamper protection is identity and architecture, not a checkbox.",
      purple: "The silent-window drill is your most valuable impairment test — approved, time-boxed, and scored on minutes-to-notice.",
      red: "Treat impairment requests as risk decisions, not tradecraft flexes; the blind window is real exposure for the client.",
    },
    lab: {
      title: "Blind-window runbook",
      brief:
        "Write the complete runbook for an approved, time-boxed impairment objective — without executing it.",
      steps: [
        "Define the objective and its success measure",
        "List every telemetry family that will go dark and for how long",
        "Write the re-enable plan, verification checks, and post-window audit",
        "Name the approver on call and the abort criteria",
      ],
      artifact: "Impairment runbook (execution sections marked 'not run')",
      rubric: [
        "Telemetry-impact list is complete per family",
        "Time box and approver are explicit; no unattended window",
        "Post-window audit covers integrity, not just re-enablement",
      ],
    },
    related: ["r-stealth", "b-endpoint", "p-gap"],
  },
  {
    slug: "r-edr",
    track: "red",
    stage: 4,
    title: "EDR & sensor awareness",
    tagline: "Know what the sensor sees before you decide what to do. Conceptual fluency over tool trivia.",
    minutes: 30,
    objectives: [
      "Describe the EDR data plane: what modern endpoint sensors capture",
      "Read sensor coverage as a map: which actions produce which events",
      "Reason about managed vs unmanaged hosts and sensor blind zones",
    ],
    sections: [
      {
        h: "What the sensor captures",
        p: [
          "Modern endpoint sensors observe: process creation and lineage (parents, command lines, hashes), script and module loads, file writes and renames, registry modification, network connections mapped to processes, memory-access patterns (who touched sensitive processes), and driver/boot-chain changes on capable agents. They ship this off-host in near-real-time and apply local ML models to classify behavior. Two consequences: the endpoint is no longer where evidence lives (it is a stream), and 'the sensor didn't see it' is a claim you must be able to justify — which event families would have recorded it?",
          "Conceptual sensor awareness is the operator skill this course builds: for any technique, name the event family it triggers, the fields it writes, and the detection that field combination enables. That fluency is what lets you predict whether an action is scoreable before you take it.",
        ],
        table: {
          head: ["Action", "Event family", "Detection enabler"],
          rows: [
            ["Spawn process", "Process create (lineage)", "Parent-child + command-line analytics"],
            ["Script run", "Script block/module load", "Content + host-context correlation"],
            ["Touch sensitive process", "Process access", "Handle-rights + target-model rules"],
            ["Beacon out", "Network (per-process)", "Reputation + periodicity"],
          ],
        },
      },
      {
        h: "Coverage is a map, not a toggle",
        p: [
          "Sensor coverage varies: OS version, agent version, feature flags, licensing tiers, tamper state, and whether the host is managed by the IdP and the MDM. Unmanaged or partially managed hosts — personal devices, vendor laptops, ephemeral CI runners, IoT-adjacent gear — are the blind zones where chains live longest. Red's environment-prep phase maps sensor coverage per host role; the map tells you where scoreable telemetry exists and where it does not, which changes which techniques are worth simulating at all.",
          "And the honest operator statement: most modern sensors detect most textbook techniques. The engagement's value is not 'we beat the EDR' — it is the precise map of where telemetry exists, where alerts are tuned, where response is automated, and where the program's four-bucket gaps actually sit.",
        ],
        bullets: [
          "For every technique: which event family, which fields, which detection?",
          "Map sensor coverage per host role in prep — it gates technique selection",
          "Blind zones (unmanaged, ephemeral, vendor) are where dwell time lives",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "The sensor stream is the defense's primary evidence plane. The craft on blue's side is reducing it: golden trees per role, handle-access rules, script-content analytics, and enrichment joins. Red's gift is labeled ground truth — a fully logged chain is a training and tuning set for exactly those rules. When purple packages red's operator log with the sensor's view of the same window, tuning stops being guesswork.",
        ],
      },
    ],
    keyPoints: [
      "EDR captures lineage, scripts, files, registry, network-per-process, sensitive-process access",
      "Evidence is a stream off-host; justify any 'sensor didn't see it' claim per event family",
      "Coverage varies by version, feature flags, licensing, and management state — map it per role",
      "Modern sensors catch textbook techniques; the value is the precise coverage map",
    ],
    attack: {
      tactic: "Defense Impairment",
      techniques: [
        ["T1685", "Disable or Modify Tools — sensor context"],
        ["T1036", "Masquerading — sensor-view framing (Stealth)"],
      ],
    },
    cross: {
      blue: "Publish your sensor coverage map to red and purple; engagements planned against the real map produce scoreable results.",
      purple: "Package operator logs with sensor views into a labeled dataset — that is what detection tuning should run on.",
      red: "Fluency test: for any action you plan, name the event family and fields first. If you cannot, you are guessing.",
    },
    lab: {
      title: "Sensor-view walkthrough",
      brief:
        "In the lab range with the training sensor, perform five logged benign actions and map each to the event families it produced.",
      steps: [
        "Run the five actions (spawn, script, file write, registry, network)",
        "Export the sensor's view of each and identify the event families",
        "Write the field-level telemetry line per action",
        "Mark which fields enable which detection logic",
      ],
      artifact: "Five-row sensor-view mapping table",
      rubric: [
        "Event families match the sensor's actual output",
        "Field lines are specific enough to write a rule from",
        "Detection-enabler column shows analytical reasoning",
      ],
    },
    related: ["r-stealth", "b-endpoint", "p-telemetry"],
  },
  {
    slug: "r-evidence",
    track: "red",
    stage: 5,
    title: "Evidence, logging & verifiable capability",
    tagline: "An engagement you cannot prove happened is an engagement that never taught anyone anything.",
    minutes: 25,
    objectives: [
      "Operate the operator log: UTC, technique tags, artifacts, timestamps",
      "Design verifiable capability: proofs that survive blue's skepticism",
      "Explain why evidence quality gates the entire coverage conversation",
    ],
    sections: [
      {
        h: "The operator log",
        p: [
          "The log is the engagement's spine: every action, UTC-timestamped, tagged with its ATT&CK ID, with the artifact (hash, command, output summary) and the intent. Written as you go — reconstructed logs are fiction and both sides know it. The log serves three audiences at once: you (fallback and recall), blue (correlation against their telemetry), and purple (ground truth for tuning and retest). A log line that says 'ran tool' is worthless; a line that says 'T1053.005 — created task X on host Y at 14:02:11Z, artifact hash Z, expected telemetry: task-creation event' is worth a week of tuning.",
        ],
        table: {
          head: ["Field", "Why it exists"],
          rows: [
            ["UTC timestamp", "Correlates with blue telemetry to the second"],
            ["ATT&CK ID", "Makes scoring and navigator layers possible"],
            ["Artifact hash/ref", "Ground truth; survives blue's skepticism"],
            ["Expected telemetry", "Turns every action into a testable hypothesis"],
          ],
        },
      },
      {
        h: "Verifiable capability",
        p: [
          "Verifiable capability means proving you did what the plan says, in a form blue can check independently: canary artifacts at known hashes, timing windows that blue can find in their own logs, and replayable steps (atomic, benign) that purple can re-run to reproduce the telemetry. Capability claims without verification are how programs drift into folklore — 'we tested that in 2023' — with nobody able to say what was actually measured.",
          "Evidence discipline also protects you: the log is your alibi in deconfliction, your defense in scope disputes, and your leverage in the findings meeting. Operators are judged by their logs whether or not anyone planned it that way.",
        ],
        bullets: [
          "Log as you go; reconstructed logs are fiction",
          "Canaries, timing windows, and replayable atomics make claims checkable",
          "The log is simultaneously alibi, defense, and leverage",
        ],
      },
      {
        h: "What the blue team sees",
        p: [
          "Blue's first question on any engagement report is 'can I find this in my own data?' — and the operator log is what makes the answer possible. The highest-value handoff artifact is a joined timeline: red's actions against blue's telemetry for the same window, aligned to the second. Where the join shows blue telemetry containing an event with no alert, that is a tuned-detection candidate with ground truth attached; where the join shows nothing at all, that is a telemetry gap with a known cause. Both findings need the log to exist.",
        ],
      },
    ],
    keyPoints: [
      "Operator log: UTC, technique-tagged, artifact-linked, written live",
      "Every log line carries expected telemetry — actions as testable hypotheses",
      "Verifiable capability: canaries, timing windows, replayable atomics",
      "The joined timeline (red log × blue telemetry) is the highest-value handoff",
    ],
    cross: {
      blue: "Demand the joined timeline in the readout; it converts the report from claims to measurements.",
      purple: "Own the joined-timeline pipeline — it is the input to every gap analysis and tuning cycle you run.",
      red: "Write logs for the reader you respect: the analyst who has to correlate them at 3am.",
    },
    lab: {
      title: "Run a fully-logged mini-chain",
      brief:
        "Execute a three-step benign chain in the lab range (task creation → script execution → simulated collection of a canary) with complete operator logging.",
      steps: [
        "Pre-write expected telemetry per step",
        "Execute with live logging (UTC, ID, artifact, intent)",
        "Request the blue-side telemetry export for the same window",
        "Produce the joined timeline and mark every hit/miss",
      ],
      artifact: "Operator log + joined timeline",
      rubric: [
        "Log written live with all four fields per line",
        "Joined timeline aligns to the second and marks hits/misses honestly",
        "Misses carry a hypothesis: telemetry gap, parsing, or tuning",
      ],
    },
    related: ["r-reporting", "b-attack", "p-loop"],
  },
  {
    slug: "r-reporting",
    track: "red",
    stage: 5,
    title: "Engagement reporting & scoring",
    tagline: "The report is the product. The intrusion was the instrument.",
    minutes: 25,
    objectives: [
      "Structure an engagement report for three audiences at once",
      "Score coverage honestly: the 0–4 scale and its failure modes",
      "Run a readout that ends in committed fixes, not applause",
    ],
    sections: [
      {
        h: "Three audiences, one document",
        p: [
          "The report serves executives (risk in business terms: what could happen, how much would it cost, what fixes first), engineers (technique-level detail: what ran, what fired, what missed, with evidence links), and the program (scorecard, navigator layer, retest dates). Structure it so each audience gets its layer: a one-page executive summary with the three decisions to make; the main body with per-technique coverage scores and evidence; and the appendix with the operator log, the joined timeline, and the navigator JSON.",
          "The scoring section is where honesty lives. Report the 0–4 score per technique with the telemetry it was based on. Do not round up because the fix meeting will be awkward. A score-1 persistence gap reported honestly is worth more than a score-3 asserted without evidence — because the first one gets fixed and the second gets quoted in the next breach postmortem.",
        ],
        table: {
          head: ["Score", "Meaning", "Typical fix"],
          rows: [
            ["0", "No telemetry", "Log source onboarding"],
            ["1", "Telemetry, nobody looks", "Route + alert + owner"],
            ["2", "Alert fires, untuned", "Tuning cycle"],
            ["3", "Tuned alert, triaged", "Runbook + drill"],
            ["4", "Detected + response", "Retest quarterly"],
          ],
        },
      },
      {
        h: "The readout",
        p: [
          "Run the readout as a working session, not a reveal: blue has seen the joined timeline already, the gaps are known, and the meeting's job is to convert each gap into a committed fix with an owner and a retest date. The best metric of a readout is not how impressive the chain was — it is how many fixes get owners before everyone leaves the room. Red's credibility compounds when its reports are the ones engineering teams actually read; that happens when every finding is specific, evidenced, and paired with the fix that closes it.",
          "End every report with the retest contract: which techniques get re-verified, when, and what 'fixed' means in telemetry. An engagement that ends without a retest date is a story; with one, it is a program.",
        ],
        bullets: [
          "Executive layer: three decisions, in business language, one page",
          "Every score cites its telemetry evidence — no rounding up",
          "Retest contract closes the report; no date, no closure",
        ],
      },
    ],
    keyPoints: [
      "Three audiences: executives, engineers, the program — layered structure",
      "Score 0–4 per technique with cited telemetry; honesty over polish",
      "Readout = working session that assigns owners and dates, not a reveal",
      "The retest contract is what turns a report into a program",
    ],
    cross: {
      blue: "Come to the readout with your own telemetry views; co-own the scores rather than contesting them.",
      purple: "Turn the report's gap list into the next hunt hypothesis backlog before the meeting ends.",
      red: "Your reports are the program's memory. Write them so a new engineer can act on them without you in the room.",
    },
    lab: {
      title: "Write the executive layer first",
      brief:
        "From the mini-chain results (previous lab), produce the report's executive page and one technique scoring section.",
      steps: [
        "Write the one-page executive summary with three decisions",
        "Score one technique 0–4 with the telemetry citation",
        "Draft the fix paragraph: owner, effort, retest criterion",
        "Peer-review: does a non-engineer understand the risk in 90 seconds?",
      ],
      artifact: "Executive page + scored technique section",
      rubric: [
        "Executive page states business risk, not technique trivia",
        "Score cites the specific telemetry (or absence) it rests on",
        "Fix paragraph names an owner and a retest criterion",
      ],
    },
    related: ["r-evidence", "p-reporting", "b-metrics"],
  },
  {
    slug: "r-bridge",
    track: "red",
    stage: 5,
    title: "Handing findings to blue & purple",
    tagline: "The bridge is where an engagement becomes a program. Walk it deliberately.",
    minutes: 30,
    objectives: [
      "Run the handoff protocol: artifacts, timing, and the joint work session",
      "Convert red findings into blue detections and purple hypotheses",
      "Close the loop: retest criteria and the shared navigator layer",
    ],
    sections: [
      {
        h: "The handoff protocol",
        p: [
          "The bridge is a protocol, not a meeting. Artifacts flow in a fixed order: (1) operator log and navigator layer go to purple immediately after execution; (2) the joined timeline (red log × blue telemetry) is built jointly within days, while memories are fresh; (3) the gap list is triaged into four buckets (missing telemetry, broken parsing, flawed logic, broken routing) — purple owns the bucket analysis; (4) the fix commitments land with owners and dates; (5) the retest calendar is updated. Each artifact has a named recipient; artifacts without recipients are decorations.",
        ],
        table: {
          head: ["Artifact", "Recipient", "Deadline"],
          rows: [
            ["Operator log + navigator layer", "Purple", "Same day"],
            ["Joined timeline", "Red + blue joint", "≤ 5 days"],
            ["Gap list (4-bucket)", "Purple → blue", "≤ 10 days"],
            ["Fix commitments", "Blue/Eng with owners", "Readout"],
            ["Retest calendar update", "Program", "Readout"],
          ],
        },
      },
      {
        h: "Findings become detections, hypotheses, and tests",
        p: [
          "Every red finding converts: a telemetry gap becomes blue's onboarding ticket; an untuned alert becomes a tuning cycle with the operator log as ground truth; a stealth success becomes purple's variant-matrix row and next month's replay; a broken join becomes a parsing fix. The conversion is the engagement's ROI — and it only happens when red hands over evidence, not war stories. Red's final skill is packaging: evidence, IDs, timing, and expected telemetry, in a form the other two sides can act on without a meeting.",
          "The loop closes with the retest: same techniques, same measures, after the fixes ship. The score diff between rounds is the program's actual KPI. Red who understands this writes their chains to be re-runnable — atomic, logged, and boring — because re-runnability is what the loop consumes.",
        ],
        bullets: [
          "Every finding → one of: onboarding ticket, tuning cycle, variant row, parsing fix",
          "Hand over evidence, not war stories",
          "Chains should be re-runnable: atomic, logged, boring",
        ],
      },
    ],
    keyPoints: [
      "Bridge = fixed protocol with named recipients and deadlines",
      "Joined timeline built jointly within days, not reconstructed at the readout",
      "Every finding converts to a ticket, a tuning cycle, a variant row, or a parsing fix",
      "Retest diff between rounds is the program's real KPI",
    ],
    cross: {
      blue: "Ask for the joined timeline as a deliverable, not a favor; co-build it in the same week as the engagement.",
      purple: "Own the protocol's deadlines; when artifacts slip, the loop stalls and the program decays into theatre.",
      red: "Packaging is part of the operation, not an afterthought — evidence that cannot be consumed is evidence that doesn't exist.",
    },
    lab: {
      title: "Run the full bridge on the mini-chain",
      brief:
        "Complete the protocol for the mini-chain from earlier labs: all five artifacts, real recipients, deadlines logged.",
      steps: [
        "Produce or finalize each of the five artifacts",
        "Assign recipient and deadline per artifact; record them",
        "Run the four-bucket triage on the mini-chain's misses",
        "Write the retest criteria for the two lowest-scoring techniques",
      ],
      artifact: "Bridge package (five artifacts + triage + retest criteria)",
      rubric: [
        "All five artifacts present with named recipients",
        "Four-bucket triage is argued from evidence",
        "Retest criteria are measurable in telemetry",
      ],
    },
    related: ["r-reporting", "p-loop", "p-gap"],
  },
];
