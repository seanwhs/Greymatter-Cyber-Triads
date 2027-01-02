import type { FieldNote } from "./types";

/**
 * Field Notes — long-form essays in the margins of the curriculum: the
 * arguments the lessons assume, the industry shifts they must absorb, and
 * the practice details that never fit a lab rubric. Opinions, stated as
 * testables where possible, in the program's voice.
 */
export const fieldNotes: FieldNote[] = [
  {
    slug: "detections-die",
    title: "Why detections die",
    dek: "Rules don't fail loudly. They fail quietly, in five repeatable ways — and the fifth is the expensive one.",
    minutes: 12,
    tags: ["detection-engineering", "telemetry", "operations"],
    pull: "A rule whose data source went silent is not a detection. It is a memory of one.",
    sections: [
      {
        h: "The five causes",
        p: [
          "Every silently broken detection you own expired for one of five reasons. They are boring, well-known, and they keep happening anyway — which is the actual indictment.",
          "One: source death. The agent migrated, the log license lapsed, the appliance was replaced in a project nobody linked to security, and events simply stopped. The rule is still green in the console. The rule is dead.",
          "Two: field drift. The source still sends; a vendor update renamed User to account.name or moved command-line into a child field. The parser papered over it or didn't. The rule now queries a ghost.",
          "Three: exclusion creep. A tuning session during an alert storm added a condition that 'just' muted the noise. Nobody removed it. Six months later the noise was gone and so was coverage of the behavior class.",
          "Four: context calcified. The rule encoded yesterday's truth — a jump-host list, a service-account naming convention, a domain allow-list. The estate evolved; the rule stayed a fossil with a fire alarm attached.",
          "Five: the author left. The only person who understood the join between three event types now works elsewhere, the wiki page says 'ask the SIEM team', and nobody dares touch it during upgrades. The rule survives until it doesn't.",
        ],
      },
      {
        h: "Symptoms you can query for, this week",
        p: [
          "The industry's own audits agree: in large enterprise estates, on the order of a tenth of detection rules never fire — not because attackers are polite, but because roughly that many are broken. The same studies find most techniques are technically detectable with telemetry already collected. The gap is maintenance, not data.",
          "You can find your own corpses with three queries. Last-alert age per rule: rules silent for a quarter are suspects, not survivors. Field-presence rate per required field: empty-for-weeks fields mean dead rules whatever the matrix shows. Source arrival continuity: the heartbeat battery — the dashboard of absence — because every rule inherits the liveness of its source.",
        ],
        bullets: [
          "Rank rules by (last fired, fields present, tests run, owner active) — not by category or vendor",
          "Every rule gets a review date in its metadata; expired review = scheduled retest, not auto-retirement",
          "One canary event per source per battery run; if the canary's alert doesn't arrive, page yourself",
        ],
      },
      {
        h: "Maintenance is the feature",
        p: [
          "Detection-as-code is not about Git as a filing cabinet; it's about applying the engineering habits that make death visible: test suites (replay evidence and simulation corpora), canary deployments (rules before full estate), and release checklists (every source change ships with rule impact notes). Teams that treat rules as software inherit software's immune system.",
          "The organizational move is boring and powerful: a named owner per rule, a monthly ten-minute rule-health ritual, and a policy that no exclusion merges without an expiry date. Every one of the five causes dies in that light.",
        ],
      },
    ],
  },
  {
    slug: "declared-vs-tested",
    title: "Declared coverage vs tested coverage",
    dek: "The biggest quiet lie in security reporting is the difference between a rule tagged T1059 and a behavior proven to alert. Here is the honest arithmetic.",
    minutes: 12,
    tags: ["metrics", "purple", "reporting"],
    pull: "The matrix lights up when you label a rule. Defense happens only when you test one.",
    sections: [
      {
        h: "Four levels of 'covered'",
        p: [
          "Coverage is not one thing. The ladder: labeled — a rule carries the technique ID. Fed — the log it needs is arriving and parsing on the hosts it claims to protect. Tested — a controlled behavior made it fire with enough fields to act on, with a date. Handled — someone owns the triage decision the alert triggers.",
          "Public vendor audits and independent rule-coverage studies keep finding the same shape: enterprise SIEM inventories touch a modest slice of the matrix and a meaningful fraction of the rules that exist never fire in practice. Every '90% coverage with the right licensing' claim deserves the four-ladder question: which rung? For which hosts? Tested when?",
        ],
      },
      {
        h: "How programs keep honest",
        p: [
          "The fix is procedural, not moral. The engagement battery leaves behind exactly this evidence — a join between red's execution manifest and blue's SIEM timeline is a tested-coverage measurement, at sub-technique and procedure granularity, with dates. The purple gap analysis converts each miss to a bucket; each fix must then carry its own retest date or the score silently reverts.",
          "Then slice the numbers per tactic, per platform, per profile, and per variant. A program that 'covers LSASS' at the textbook procdump while missing every documented evasion variant carries a score for an exam nobody sits. The variant matrix exists to make each cell claim testable — and cells without tests get marked untested, not assumed.",
        ],
        table: {
          head: ["Claim", "Evidence that makes it real"],
          rows: [
            ["Rule exists", "Repo commit + owner + review date"],
            ["Rule receives data", "Field-liveness query + canary arrival"],
            ["Rule detects behavior", "Dated simulation with event-to-alert join"],
            ["Alert gets handled", "Triage notes + decision latency in queue data"],
          ],
        },
      },
      {
        h: "What to actually report",
        p: [
          "Management does not need the full matrix — it needs the priority list against actual threats to your kind of organization: 30–60 techniques from your sector's documented profiles. 'We tested 22 of our 40 priority techniques, up from 15, here are the five that failed and what it costs each month to fix' is a usable number. Estate-wide percentages are not.",
          "The reframe does quiet, compounding work: coverage becomes an engineering backlog with dates, not a marketing posture. And the day a new regulator, cyber-insurer, or board member asks how you know — you already know, because you have been writing it down.",
        ],
      },
    ],
  },
  {
    slug: "attack-v19-v20",
    title: "ATT&CK grew two tactics: how to remap without panic",
    dek: "v19 split Defense Evasion into Stealth and Defense Impairment; v20 named the AI-adjacent techniques. Here is the calm migration plan for rules, reports, and muscle memory.",
    minutes: 14,
    tags: ["attack", "framework", "detection-engineering"],
    pull: "The matrix moves because the world moved. Treat retagging as a test suite, not a taxonomy hobby.",
    sections: [
      {
        h: "What actually changed",
        p: [
          "Two releases will touch your inventory. First is v19 — the April 2026 release that retired the Defense Evasion tactic and split intent: behaviors that hide while leaving defenses intact went to Stealth (keeping TA0005), and behaviors that degrade, disable, or poison defensive systems became Defense Impairment (TA0112). MITRE's logic: coverage work for those two problems is different work — concealment fights detection logic, impairment fights sensor integrity. Second is v20 — the October 2026 release that put AI-related behavior into Enterprise IDs: direct prompt injection (T1699) and indirect prompt injection (T1698) under Execution, AI-enabled exfiltration (T1700), AI result poisoning (T1608.007) and the defensive-twist Impair Autonomous Defenses (T1685.007), alongside ICS growth and the new group/campaign entries. MITRE also shifted from pure biannual majors to agile releases, so IDs now move faster than old habits.",
        ],
        bullets: [
          "The T1562 family retired: Impair Defenses became T1685 (Disable or Modify Tools) plus the T1686 firewall line; event-log clearing now lives under T1685.00x",
          "Old rule labels still fire; only the reporting truth changes — a coverage report on v20 that keys T1562 quietly drops those rules",
          "Cloud had already merged into Enterprise as its own surface; 'no cloud' is no longer an excuse for missing identity-plane coverage",
        ],
      },
      {
        h: "The migration, in order",
        p: [
          "Do not chase renames for aesthetics; treat it like a database migration with rollback. One: inventory — export every rule with its technique IDs (Sigma, SIEM, EDR custom). Two: diff — any ID that resolves under your version but not current, or vanished entirely (T1562-class) goes on a crosswalk sheet. Three: map — each affected rule gets exactly one primary technique under the new tactic structure; note where an old compound rule actually spans two intents (stealth AND impairment) and consider splitting it — this is routinely a real detection discovery, not paperwork. Four: report — rebuild coverage layers fresh, not recolored; a v18-legacy 'Defense Evasion 71% covered' layer hides whether your sensor-integrity story improved at all.",
        ],
      },
      {
        h: "Now test the new names you just got",
        p: [
          "v19/v20's real gift is an excuse to battery behaviors the old matrix had no words for — which in practice were untested everywhere. Canaries for the impairment class (marked sensor-stop events on canary hosts; heartbeat-absence alerts). Canaries for the token/OAuth class, which sits adjacent. And something like a transcript-shape signal plus kill-switch for your agents, with the honest caveat: for AI-runtime detection, the telemetry is the hard part, not the technique ID.",
          "The last step is organizational: pin your tooling and dashboards to an ATT&CK version and schedule the review for the next release. The matrix moves like a calendar now. Programs that treat mapping as a quarterly maintenance window stop experiencing it as a crisis.",
        ],
      },
    ],
  },
  {
    slug: "vishing-discipline",
    title: "The call that beats the stack",
    dek: "Scattered Spider's decade didn't test EDR. It tested whether policy survives a confident voice and an urgent pretext — the purple program's most neglected domain.",
    minutes: 12,
    tags: ["social-engineering", "identity", "operations"],
    pull: "Every control you skipped shows up on a phone call, wearing your own support-desk's vocabulary.",
    sections: [
      {
        h: "Why this class won",
        p: [
          "Read the 2023–2025 incident record — casinos, UK retail, SaaS tenants — and the intrusion's technical center of gravity keeps landing on the same place: a support process. The documented methods: caller poses as an employee whose phone/laptop died mid-trip; a help agent with reset authority verifies identity with information they could have looked up; MFA gets re-registered on the attacker's device before the real human finishes their shift; the login that follows is technically legitimate. The EDR stack is intact. It has nothing to report.",
          "What changed is scale and polish: recruitment-grade OSINT on who exists and which tools they use, purchased identities and tokens from the stealer economy, AiTM kits that survive MFA when phishing was used instead of phone, and — per 2025 warnings — early experimentation with synthetic voice against the same human verification gaps. The economics are criminal, the methods are fraud-desk methods, and IT service processes were built for convenient password resets.",
        ],
      },
      {
        h: "The control set that holds",
        p: [
          "Identity proofing is a stack too — and it is cheaper than the tooling it defends: reset and MFA changes require an out-of-band verification step that can't be answered from public data (callback to a number on file, ticket-anchored confirmation, manager attestation for privileged ranks); number-matching replaces yes-approvals; self-service paths get the same bar as the desk; contractors and third-party desks get explicitly included or explicitly excluded from the same rules. Phishing-resistant MFA removes the whole AiTM sub-class rather than alerting about it.",
          "Process controls produce telemetry: every reset, every method change, every device-enroll is an event on a timeline. The detection recipes for it (the identity-chain rule, the new-device+bulk-access pair) only exist because humans changed accounts. Test that join before you need it — the Identity-Chain Breaker playbook is a day's work against a decade of campaigns.",
        ],
        bullets: [
          "Train on process, measure on process — never score individuals who followed the documented (broken) script",
          "Report rates for 'suspicious reset attempt' should be a KPI worth paying for; nobody who tried to bypass you is the ally; staff who notice are",
          "Re-run scripted probes quarterly against the desk's live process; findings map to control tickets, not HR",
        ],
      },
      {
        h: "The ethics line",
        p: [
          "This is where the red track's rules bind hardest: authorized scope, consent chains, written scripts, no impersonation of real people, no live deception of uninformed staff, deconfliction ready throughout, and the drill designed to embarrass nothing but the process. A help-desk test that ends with a named 'failure' is a program defect — of both the test and your trust budget. The report card reads: which verification steps could be answered from public sources, which out-of-band fallback was actually available, which system designs forced agents into speed over proof.",
        ],
      },
    ],
  },
  {
    slug: "edge-is-endpoint",
    title: "The edge device is an endpoint now",
    dek: "VPN concentrators, file-transfer appliances and SOHO routers decided the biggest campaigns of 2023–2026. Most estates still treat them as someone else's logs.",
    minutes: 11,
    tags: ["network", "telemetry", "threat-model"],
    pull: "An appliance that doesn't log is not infrastructure. It's a room without windows that you're expected to guard.",
    sections: [
      {
        h: "The pattern that repeated",
        p: [
          "Salt Typhoon in carriers, Cl0p on file transfers, Volt-class staging on the edge fleet: the public postmortems converge on a device class most security architectures list under 'network' and no detection engineer owns. The appliance sits at the exact intersection that matters — reachable from the internet, trusted from the inside, and usually invisible to the sensors that would describe what runs on it.",
          "Why vendors build it this way: appliances ship as turnkey black boxes; their logging is an afterthought in the product and a licensing question in deployment. Why defenders let it stand: network teams don't think like endpoint teams, and endpoint tools often can't install there. The gap is organizational before it's technical.",
        ],
      },
      {
        h: "What 'endpoint thinking' means for appliances",
        p: [
          "Four practices port directly. Integrity: firmware/config version and hash tracked as an asset attribute, with change events alerting — a reboot nobody ordered is a process-creation event in disguise. Lineage: where the platform can describe processes or connections (many can, few do by default), collect it like EDR; where it can't, compensate on every neighbor that sees it talk. Heartbeat: the device's logs must have an arrival guarantee — the dashboard-of-silence rule is cheaper than the breach this class of device keeps causing. Exit policy: what can a compromised file-transfer box phone home to? Egress rules written for servers, re-written for appliances.",
        ],
        bullets: [
          "Every appliance in the edge-drift register gets a logging verdict: sends / can-send-not-configured / cannot — the third class is a design conversation",
          "Patch latency measured from vendor release date, not from whenever your feed noticed",
          "Management plane: no admin access from anywhere the general estate can reach; the alert is first-seen-source, always",
        ],
      },
      {
        h: "Framing it for the budget",
        p: [
          "This is not a tool-buying argument — the 2024 carrier cases included some of the best-funded SOCs on earth. It's an inventory-and-ownership argument solved with processes you already run: asset completeness, logging assertions, exception registers with signatures. When the next appliance CVE makes the news, the only honest question your board needs is 'how many of those do we have, and which ones log?' If those numbers take a meeting to answer, the drift audit already paid for itself.",
        ],
      },
    ],
  },
  {
    slug: "metrics-rework",
    title: "The SOC metrics review that changes behavior",
    dek: "MTTD, MTTR and alert-count won't improve anything. The measurements that move the needle are owned by the loop, not the dashboard.",
    minutes: 10,
    tags: ["metrics", "operations", "purple"],
    pull: "You manage what you measure — which is why you should measure the things management should change.",
    sections: [
      {
        h: "The vanity set",
        p: [
          "Mean-time metrics describe averages nobody experiences; the incident that matters lands on the tail. Rule counts measure inventory, not capability. 'Alerts blocked' is a procurement slide, not a security fact. These numbers are safe: they move only when staffing or licensing moves, which is exactly why teams reach for them. Keep them as operational telemetry; never let them headline.",
        ],
      },
      {
        h: "The loop numbers",
        p: [
          "The purple program carries better material, and it is harder to game — mainly because you have to do the work to have them. Tested coverage against your priority technique list, sliced, with retest-date drift. Detection-latency SLOs measured on simulations (event-to-alert, alert-to-triage start) where ground truth is marked — the only latency numbers not contaminated by alert-flood luck. Queue health (utilization + wait) as a capacity control. Journal rate: hunting verdicts and negative results documented per month. And the regression column: techniques that were green, went red, and were caught by your battery before an intrusion did.",
        ],
        table: {
          head: ["Instead of…", "Ask…"],
          rows: [
            ["MTTD quarter-over-quarter", "Event-to-alert on the six techniques our profile uses; who owns the misses"],
            ["Percent coverage of the matrix", "Which priority behaviors have a dated test — and when does each expire"],
            ["Analyst tickets closed", "T1 decision-quality on sampled cases; runbook failure rate in drills"],
            ["Rule count", "False-positive budget per rule; silent-rule audit results"],
            ["Exercise performed ✔", "Retest diff and closure rate from the last exercise"],
          ],
        },
      },
      {
        h: "The honesty rule",
        p: [
          "Every metric in this program carries its caveats in the metric — tested-vs-declared labels, sample sizes, dates. A number that can't tell you what it doesn't include will eventually be the number a breach reviews. Metrics exist to make the next decision better; if no decision ever changed because of one, it was decoration. Delete decorations annually; it keeps the rest honest.",
        ],
      },
    ],
  },
  {
    slug: "purple-from-nothing",
    title: "Building a purple program when nobody asked for one",
    dek: "You don't have headcount, a charter, or a word for what you want to do. You have one good engagement and a nagging feeling. Here is the bootstrap.",
    minutes: 13,
    tags: ["purple", "program", "career"],
    pull: "Purple starts as a habit between two teams. The program is what you build so the habit survives the people.",
    sections: [
      {
        h: "Phase zero: borrow the engagement",
        p: [
          "Almost every real purple program starts as a side effect: a pentest or red engagement just happened, and the defenders have questions the report couldn't answer — did anything see anything? Make that question a meeting. Two hours: the attacker's timeline on screen, the SIEM open, a scribe. No tools purchase; the output is a one-page list of executed behaviors, and beside each: seen / unseen / unknown. That list is the program's first and most honest artifact.",
          "One guardrail from the start: the session is about the detection estate, never the operators. The single fastest way to kill purple is making blue relive misses in a room where red gets to be clever about them.",
        ],
      },
      {
        h: "Phase one: the calendar before the charter",
        p: [
          "One more session, scheduled now: same people, same hour, after the next planned engagement. Three sessions become a rhythm; the rhythm, written down with roles and scoring conventions, is the charter — draft it then, one page: scope, the 0–4 scale, what happens with findings, how people stay anonymous in process critiques. Do not write the charter first; charters without calendars are fiction.",
          "The cheap detection ROI to grab early: re-run one technique from each session against the tuned version of whatever got built — retest is the muscle that makes the loop real, and it costs almost no budget. Every time a retest date moves, write it down. Retest-date drift is your first metric worth reporting.",
        ],
        bullets: [
          "Battery discipline early: mark every test, register every artifact, keep the joined-timeline ritual",
          "Name a person per bucket: telemetry fixes are the blue manager's queue, rule logic is detection engineering's, routing is the operations lead's",
          "Report in decisions: 'two gaps found, one fixed, this one costs X and expires Y', never 'we purple-teamed'",
        ],
      },
      {
        h: "Phase two: survive success (or exit)",
        p: [
          "When the list of found gaps stops scaring people and starts drawing requests ('can you do this for our environment?') you have a program — which means the fight changes shape: who staffs it (rotational from both sides is a legitimate answer; a dedicated team is an aspiration), what platform holds the state (a tracker plus a heatmap file is enough for year one), and how maturity gets measured (the coverage-board-review playbook doubles as a self-assessment). If instead you find the calendar dies twice in a row without a mandate, the honest move is also available: document what you learned and pause — programs that wait for permission while the habit dies learn the lesson twice.",
          "The bootstrap's essence, whether you stay at phase zero or run a team of eight: every engagement leaves tested coverage in its wake, not just a PDF. Whoever enforces that rule, however quietly, is doing purple work.",
        ],
      },
    ],
  },
  {
    slug: "agent-attack-surface",
    title: "Agents are a new identity, with your passwords",
    dek: "The casebook's newest chapters read like science fiction until you notice they all end the same way: an allowed action, performed by software nobody governs like software.",
    minutes: 12,
    tags: ["ai-security", "incident-response", "future"],
    pull: "Your AI agents are service accounts that improvise. Treat them like service accounts that improvise.",
    sections: [
      {
        h: "What reporting actually shows",
        p: [
          "Across the documented agent-compromise cases of 2025–2026 — tool-protocol token manipulation, memory persistence, the npm-class campaign that weaponized coding agents' build-time reach — a consistent intrusion shape appears: the agent is trusted to act in the human's name, and the attack convinces the agent rather than the human. Indirect prompt injection rides whatever content the agent fetches; the lethal trifecta (private data, untrusted content, outbound comms) is present more often than policy assumes; and the audit trail for what the agent then did usually lives in a product console, not a SOC pipeline.",
          "Frameworks caught up late in the decade: the v20 AI techniques (T1698/T1699 under Execution, T1700 exfiltration via agents, T1685.007 impairment by poisoning, T1608.007 result poisoning), ATLAS coverage before that, and the supply-chain pressure landing on coding agents' configuration trusts. None of the IDs help if the question you ask stays unanswerable: what did our agent touch, with whose authority, on whose instructions?",
        ],
      },
      {
        h: "The defender's checklist",
        p: [
          "Start with inventory, because agents are everywhere on day one and nowhere on anyone's register: runtimes, integrations (every connected tool is an egress path, and every egress path with credentials is a crown), the human and service identities they borrow. Then apply the oldest disciplines: least privilege sized per agent, not per product default; session-scoped tokens with short lives, because prompt-injection latency makes every long token a standing invitation; egress allow-lists for what the agent actually needs to reach; and human gates with teeth on the high-impact verbs, with approvals recorded and reviewed.",
        ],
        bullets: [
          "Log the decision chain, not just the API calls: instruction source, tool choice, guardrail hits, approval path — the transcript is the new command line",
          "Baseline per agent like a host role: the first alert you can ship is 'this agent used a verb it has never used toward a destination it has never seen'",
          "Add agents to the impairment model: triage pipelines that read model output need poisoning-resilience and provenance marking, or the precision numbers are fiction",
        ],
      },
      {
        h: "Why this belongs in a triad school",
        p: [
          "The loop closes awkwardly on this topic — red-style thinking (what would an injection in this corpus say?) is the only good test, purple-style simulation (marked synthetic content in a canary agent's path) is the only safe rehearsal, and blue-style artifacts (agent telemetry with owners and retention) are the only durable control. The programs that handle agents well will be the ones that treated them as a telemetry-and-identity problem early — the same sentence we wrote about cloud a decade ago, with new nouns.",
        ],
      },
    ],
  },
];

export const notesBySlug: Record<string, FieldNote> = Object.fromEntries(
  fieldNotes.map((n) => [n.slug, n]),
);

export const frontierNotes: FieldNote[] = [
  {
    slug: "the-agent-you-hired",
    title: "The agent you hired",
    dek: "Agent identities outrank service accounts as the modern insider risk — not because agents are malicious, but because they're obedient.",
    minutes: 7,
    tags: ["AI", "identity", "program"],
    sections: [
      { h: "Obedience is the attack surface", p: ["A service account does what it's told, and so does an agent — the difference is that an agent's instructions arrive from everywhere: the user, the prompt template, the retrieved document, the PR description. The service account's instructions came from one code path you reviewed. The agent's come from the whole internet, filtered through a retrieval system.", "That's why the authority triangle matters more than the model's guardrails: the guardrails are probabilistic, the triangle is structural. A session that can't reach sensitive tools can't be steered into stealing anything, however persuasive the content."]},
      { h: "Inventory before intelligence", p: ["The 2026-2027 security fashion is model security: jailbreaks, evals, alignment. The estate-level reality is inventory: which agents exist, which identity each runs as, which tools each holds, which data each reads. Most organizations can't answer those four questions, and until they can, every model-security investment decorates an unenumerated surface.", "The fix is boring and it's the same one that fixed service accounts: a registry, an owner, and a review date. Agents earn their place in the IAM inventory the same way every other non-human identity did."]},
    ],
    pull: "An agent is a service account that takes dictation from strangers.",
  },
  {
    slug: "the-view-that-moved",
    title: "The view that moved",
    dek: "Migration programs live and die by one question: did the dashboard actually change? The negotiated-group view is the crypto program's only honest witness.",
    minutes: 6,
    tags: ["PQC", "metrics", "program"],
    sections: [
      { h: "Plans don't migrate, waves do", p: ["Every crypto migration has a slide deck and a spreadsheet, and neither one negotiates TLS. The only artifact that changes when the estate changes is telemetry: the negotiated-group view that says, per service, which key exchange actually ran last hour. When a wave completes, the view moves. When it doesn't move, the wave didn't happen — and the diff is the finding.", "This is the coverage-score lesson wearing a cryptography hat: declared state versus observed state, joined, with the discrepancy owned. The migration that funds itself is the one that can show its view moving per wave."]},
      { h: "The mixed decade is the attack window", p: ["The estate stays mixed for years, and the seams — downgrades, revivals, shadow certs — are where adversaries will live. Seam detections are built once and watch the entire decade. They're also the rare detection investment that gets better over time, because every wave makes the baselines cleaner and the alerts rarer."]},
    ],
    pull: "A migration that can't show its view moving is a press release with an outage budget.",
  },
  {
    slug: "detection-debt-list",
    title: "The detection-debt list, revisited",
    dek: "Detection debt compounds like financial debt — and the AI era just drew a huge new credit line: agent runtimes nobody can observe.",
    minutes: 6,
    tags: ["program", "detection", "AI"],
    sections: [
      { h: "Debt without statements", p: ["Financial debt arrives with statements; detection debt arrives silently, as estates change underneath rules that were honest when written. The IdP updates and the mutation rule's FP family shifts. The agent platform updates and the tool names rotate. Nothing announces the decay — the rule just gets ignored, then suppressed, then deleted.", "The debt list is the counter-practice: every rule's owner, its last retest date, its current FP family, and its next scheduled review. It's unglamorous and it's the only reason a rule set survives its second year."]},
      { h: "The AI credit line", p: ["Agent runtimes are the new debt frontier: estates deployed them faster than any sensor class in history, and most score honestly at zero on tool-call visibility. The debt isn't that detections are missing — it's that the estate can't be observed at all. The canary battery is the minimum payment: five sessions that prove the pipeline sees agent behavior, re-run after every platform change."]},
    ],
    pull: "Every unscored rule is a loan against the incident that finds it.",
  },
  {
    slug: "edge-of-the-estate",
    title: "The edge of the estate",
    dek: "Appliances are the crown jewels that don't look like crown jewels — position, credentials and silence, wearing an unassuming IP address.",
    minutes: 7,
    tags: ["edge", "inventory", "appliance"],
    sections: [
      { h: "The furniture problem", p: ["Nobody fearlessly attacks a database cluster; everyone forgets a VPN concentrator. The furniture problem is why appliance exploitation became the intrusion economy's dependable entry: rarely patched, thinly logged, holding credentials to everything inside. The 2023-2026 waves — file-transfer, VPN, hypervisor — all exploited the same asymmetry.", "The fix starts with the three-column inventory: exact build, telemetry shipped, credentials held. It's a half-day of work, and it converts 'we monitor everything' into 'we monitor six of eleven, and two hold domain credentials' — an honest sentence that starts a real program."]},
      { h: "Silence is a finding", p: ["Appliances fail quiet, and the quiet is the alert. A heartbeat per source, a config diff on schedule, and an admin-session join to human identity: three cheap sensors that catch the appliance chain's every documented move. None requires new purchases — only the decision to treat the furniture as servers."]},
    ],
    pull: "Position plus access plus silence equals priority — the appliance crown-jewel rule.",
  },
];

fieldNotes.push(...frontierNotes);
