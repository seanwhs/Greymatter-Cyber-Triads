import type { CaseEntry } from "./types";

/**
 * The Casebook — documented intrusions and failures from public reporting,
 * retold as triad lessons. Facts are drawn from public incident reporting,
 * vendor analyses, and government advisories (named per entry); the "triad"
 * readings are this program's analysis, not the sources' words.
 */
export const casebook: CaseEntry[] = [
  {
    year: 2016, name: "Mirai / Dyn outage", actor: "Mirai botnet operators",
    summary:
      "Weak or default credentials on consumer IoT devices were swept at internet scale, weaponized into a DDoS botnet, and used against DNS infrastructure — knocking major services offline. The 'adversaries' were largely commodity automation: no zero-days, just unowned devices with default passwords.",
    attack: ["T1110.001 Default Credentials", "T1498 Network Denial of Service", "T1583.001 Acquire Domains"],
    triad: {
      red: "Emulation proves the point cheaply: sweep a lab subnet for default credentials and the finding list writes itself.",
      blue: "Asset inventory and password hygiene are boring controls that beat every exotic one here — the blast radius was unowned devices.",
      purple: "Hypothesis: 'default-credential logons from unknown subnets are invisible in our auth telemetry.' Most estates in 2016: true.",
    },
    reporting: ["Public Maltech analyses (2016)", "Cloudflare and Dyn public postmortems", "US-CERT alert TA16-288A"],
  },
  {
    year: 2017, name: "NotPetya", actor: "State-aligned (attributed: Russian military)",
    summary:
      "A destructive wiper disguised as ransomware propagated via a compromised Ukrainian accounting software update (supply chain) plus EternalBlue-class exploits, paralysing global companies with presence in Ukraine. Damage ran to billions; 'payment' never restored anything.",
    attack: ["T1195.002 Compromise Software Supply Chain", "T1210 Exploitation of Remote Services", "T1490 Inhibit System Recovery", "T1485 Data Destruction"],
    triad: {
      red: "The supply-chain entry defeats every perimeter control by design — emulation should include one trusted-update scenario per year.",
      blue: "Segmentation and recovery (offline backups) mattered more than detection speed; impact is a prevention problem too.",
      purple: "Theme: the whole chain ran in hours. Theme batteries must measure detection of fast chains, not just slow ones.",
    },
    reporting: ["ESET research (2017)", "US White House and UK NCSC attributions", "Multiple corporate SEC filings"],
  },
  {
    year: 2020, name: "SUNBURST (SolarWinds)", actor: "State-aligned (attributed: Russian SVR/APT29)",
    summary:
      "Attackers compromised a software vendor's build pipeline and inserted a backdoor into signed updates distributed to thousands of customers. The implant was quiet for months, beaconing subtly to attacker infrastructure before hand-picking targets for hands-on intrusion.",
    attack: ["T1195.002 Compromise Software Supply Chain", "T1071.001 Web Protocols (C2)", "T1105 Ingress Tool Transfer", "T1021 Lateral Movement"],
    triad: {
      red: "The most valuable emulation insight: trusted, signed, patient. Noise budgets and stealth objectives model this precisely.",
      blue: "Detection lived in the statistical seams: unusual C2 rhythms, first-seen infrastructure, anomalous child processes of a trusted binary.",
      purple: "Coverage lesson: signature-only estates scored 0 on every link of this chain; statistical hunts were the only sensors that saw it.",
    },
    reporting: ["FireEye/Mandiant disclosure (Dec 2020)", "Microsoft MSTIC analyses", "CISA Emergency Directive 20-04 and AA21-008A"],
  },
  {
    year: 2021, name: "Kaseya / REvil", actor: "REvil ransomware group",
    summary:
      "Ransomware actors exploited a zero-day in a remote-management (MSP) platform during a holiday weekend, pushing malicious updates to managed customers — cascading ransomware into hundreds of downstream businesses through one trusted relationship.",
    attack: ["T1190 Exploit Public-Facing Application", "T1195.003 Compromise Client Software Distribution", "T1486 Data Encrypted for Impact"],
    triad: {
      red: "Trust abuse chains compound: one vendor, hundreds of victims. Emulation plans should map trust relationships like attack paths.",
      blue: "The compensating control is blast-radius thinking: least-privilege on MSP tooling and tested offline recovery.",
      purple: "Hunt hypothesis from the case: 'management-console accounts executing unusual update payloads' — testable without any zero-day.",
    },
    reporting: ["Kaseya public statements", "Dutch NCC Group/DIVD coordination disclosure", "FBI/CISA joint advisory (2021)"],
  },
  {
    year: 2021, name: "Log4Shell", actor: "Opportunistic + criminal + state-aligned (all at once)",
    summary:
      "A critical logging-library vulnerability (CVE-2021-44228) in ubiquitous Java software turned a single log line into remote code execution across the internet within days. Every adversary class probed it simultaneously — the perfect lesson in why cheap paths collect crowds.",
    attack: ["T1190 Exploit Public-Facing Application", "T1059.007 JavaScript/JNDI execution", "T1059 Command and Scripting Interpreter"],
    triad: {
      red: "One canary JNDI string in lab telemetry proved which estates could even see exploitation attempts — coverage measurement in minutes.",
      blue: "The defense stack that worked: egress filtering (JNDI callbacks), WAF rules, and asset inventory to prioritize patching.",
      purple: "Atomic tests for Log4Shell were the fastest mass-produced battery ever — proof that wrapped atomics scale to emergencies.",
    },
    reporting: ["Alibaba Cloud disclosure via Apache (Nov 2021)", "CISA AA21-356A", "Cloudflare, Mandiant public analyses"],
  },
  {
    year: 2022, name: "Lapsus$", actor: "Criminal group (notable: young, loud, social-engineering led)",
    summary:
      "Persistent social engineering of help desks and employees — MFA-fatigue pushes, SIM swaps, recruiter-targeting — produced privileged access at major technology companies, followed by loud extortion rather than stealth.",
    attack: ["T1566 Phishing", "T1621 MFA Request Generation", "T1078 Valid Accounts", "T1656 Impersonation"],
    triad: {
      red: "Access tradecraft here was almost entirely human — the emulation lesson is that identity processes are attack surface.",
      blue: "Number matching and phishing-resistant MFA killed most of the toolkit; identity controls outrank detection here.",
      purple: "Simulate MFA-fatigue at the process level (rate math, helpdesk scripts) without ever attacking real employees.",
    },
    reporting: ["Microsoft MSTIC and DART reports (Mar 2022)", "Unit42 analysis", "UK arrests public record"],
  },
  {
    year: 2023, name: "MOVEit / Cl0p", actor: "Cl0p extortion group",
    summary:
      "A SQL-injection zero-day in a widely used managed file-transfer product let attackers mass-harvest stored files from hundreds of organizations, then extort from the stolen data inventory. The blast radius compounded through MSP and downstream data sharing.",
    attack: ["T1190 Exploit Public-Facing Application", "T1530 Data from Cloud Storage", "T1490 Inhibit System Recovery / extortion"],
    triad: {
      red: "The canary-file lesson in reverse: know what your data-transfer systems store, because the adversary inventories it too.",
      blue: "Edge telemetry (abnormal query patterns) plus honest data inventory were the difference between knowing and not knowing scope.",
      purple: "Sweep discipline: indicator-driven fleet sweeps found affected hosts in hours once the pattern was public.",
    },
    reporting: ["Progress Software advisories (2023)", "CISA AA23-158A (Cl0p)", "Mandiant and Rapid7 analyses"],
  },
  {
    year: 2023, name: "3CX supply chain attack", actor: "Attributed with high confidence to DPRK-nexus Lazarus",
    summary:
      "A VoIP vendor's desktop application was rebuilt with malicious code inside valid signing infrastructure, then pushed through the legitimate update channel — a second-stage supply chain (the vendor was itself likely compromised upstream) delivering infostealers to corporate environments.",
    attack: ["T1195.002 Compromise Software Supply Chain", "T1553.002 Code Signing", "T1071.001 Web Protocols"],
    triad: {
      red: "Chained supply-chain compromise shows trust compounds — emulation should model second-order trust, not just first-order.",
      blue: "Egress telemetry (unexpected icon/CDN pulls) was where detection lived; the signature was valid, the behavior was not.",
      purple: "Hypothesis test: 'does our telemetry join signed-binary identity with network destinations?' Most estates: no.",
    },
    reporting: ["3CX public statements", "SentinelOne and CrowdStrike analyses (2023)", "ESET attribution research"],
  },
  {
    year: 2024, name: "Snowflake credential campaign", actor: "UNC5537 (financially motivated)",
    summary:
      "Infostealer-harvested credentials (no MFA on targeted accounts) were replayed against a cloud data platform's customer tenants, producing mass data theft across many downstream organizations — the session/token lesson at industry scale.",
    attack: ["T1078.004 Cloud Accounts", "T1539 Steal Web Session Cookie", "T1213 Data from Information Repositories"],
    triad: {
      red: "Token replay needs no exploit — emulation of 'infostealer output as access' is cheap and devastatingly realistic.",
      blue: "Phishing-resistant MFA and behavioral identity rules (impossible context, new ASNs) were the whole defense.",
      purple: "The identity battery (token replay from new context) simulates this read-only and proves the rules fire.",
    },
    reporting: ["Mandiant/Google Cloud Threat Intelligence (2024)", "Snowflake public guidance", "Multiple SEC 8-K filings"],
  },
  {
    year: 2024, name: "CrowdStrike content-update outage", actor: "Self-inflicted (detection pipeline failure)",
    summary:
      "A flawed content update to a kernel-level sensor crashed millions of Windows endpoints globally. Not an intrusion — a detection-engineering failure mode: unvalidated rapid-release content touching kernel space, no staged rollout, no safe rollback path.",
    attack: ["(Not an attack — a resilience failure in the detection supply chain)"],
    triad: {
      red: "N/A — but engagement RoE should always consider 'what if our test tooling fails ugly?' The blue lesson applies to red tooling too.",
      blue: "Detection-as-code lessons written in blood: staged rollout, canary fleets, safe-mode recovery, and rollback — for YOUR content pipeline.",
      purple: "Add a non-adversary exercise: 'our biggest sensor breaks badly at scale.' IR drills against vendor failure are rare and precious.",
    },
    reporting: ["CrowdStrike root-cause analysis (2024)", "Multiple airline/regulator incident reports", "US House oversight testimony"],
  },
  {
    year: 2025, name: "Salesloft Drift OAuth compromise", actor: "Financially motivated (UNC6395 et al.)",
    summary:
      "Threat actors compromised a SaaS integration vendor's OAuth credentials and used them to query customer environments through the trusted integration — stealing secrets (including cloud API keys) from supported-tool telemetry, then pivoting to cloud access. The trust chain: your vendor's app IS your environment.",
    attack: ["T1078.004 Cloud Accounts", "T1528 Steal Application Access Token", "T1552.001 Credentials In Files"],
    triad: {
      red: "OAuth-app compromise is initial access without a single exploit against you — emulation should include one trusted-integration path per year.",
      blue: "Detection: integration service principals behaving unlike themselves (volume, scope, timing) in the audit stream.",
      purple: "Sweep discipline worked here: rapid IOC sweeps across tenant audit logs scoped exposure in days, not months.",
    },
    reporting: ["Salesloft/Drift public notices (Aug 2025)", "Google Threat Intelligence and Mandiant analyses", "CISA guidance (2025)"],
  },
  {
    year: 2025, name: "Shai-Hulud npm worm", actor: "Unknown (self-propagating package supply chain)",
    summary:
      "A self-replicating malicious npm package harvested maintainer credentials and published infected versions of packages it could reach — the first widely documented worm through a package registry's trust fabric. Developer machines became the intrusion path into hundreds of repos.",
    attack: ["T1195.002 Compromise Software Supply Chain", "T1552.001 Credentials In Files", "T1078 Valid Accounts (registry)"],
    triad: {
      red: "Developer identity is the crown jewel: emulation should treat build systems and package accounts as tier-0 assets.",
      blue: "Provenance controls (pinning, attestations, scoped tokens, 2FA on publishing) are prevention; egress telemetry catches the rest.",
      purple: "Hunt: 'CI principals publishing outside release windows' — the workflow-persistence theme in the wild.",
    },
    reporting: ["Socket.dev and Snyk research (Sep 2025)", "GitHub security advisories", "CISA alert (2025)"],
  },
  {
    year: 2025, name: "Salesforce-linked voice-phishing campaign", actor: "Financially motivated groups (ShinyHunters et al.)",
    summary:
      "Social engineering by voice (vishing) against employees, impersonating IT support to approve MFA or hand over credentials, led to Salesforce tenant data theft and extortion — the human layer, again, and again, and again.",
    attack: ["T1566.004 Spearphishing Voice", "T1621 MFA Request Generation", "T1078 Valid Accounts"],
    triad: {
      red: "Engagement-process phishing (voice scripts, approval flows) is simulatable with full RoE — and more realistic than most email lures now.",
      blue: "Helpdesk verification procedures are a control with measurable failure rates; train and test them like detections.",
      purple: "Measure the human sensor: report rate and time-to-report for voice-based social engineering, not just email.",
    },
    reporting: ["Mandiant/Google Threat Intelligence (2025)", "Salesforce advisories", "FBI notifications (2025)"],
  },
  {
    year: 2026, name: "Agent-runtime intrusions (emerging theme)", actor: "Multiple early cases in public reporting",
    summary:
      "Early documented cases of attacks against AI-agent infrastructure: prompt-injection chains driving agent tool use into data exfiltration, agent-holding credentials abused as lateral paths, and poisoned agent memories persisting malicious instructions. The trusted-execution problem has a new family.",
    attack: ["T1059.007 JavaScript execution (agent tooling)", "T1552.001 Agent-held credentials", "T1071.001 Web Protocols"],
    triad: {
      red: "Conceptual-only in this program: model the trust chain (prompt → tool → credential → egress) and its detection seams.",
      blue: "Agent audit logs (tool calls, memory writes) are the new endpoint telemetry — inventory them like autostart families.",
      purple: "Theme battery addition: agent-tool-call anomalies joined to egress. Simulate with synthetic agents only.",
    },
    reporting: ["Researcher disclosures (2025–2026)", "Vendor platform security blogs", "Treat this entry as an evolving theme, not settled history"],
  },
  {
    year: 2021, name: "Colonial Pipeline", actor: "DarkSide ransomware affiliate crew",
    summary:
      "A single compromised VPN account — legacy, without multifactor authentication according to the company's public statement — gave DarkSide operators a path into business IT. One phishing-derived credential later, encryption swept ~100 terminals; the company shut down a fuel pipeline serving roughly half the US East Coast and paid ~$4.4M (partially recovered by the DOJ). The intrusion story was boring; the consequence mapping — IT compromise forcing operational-technology decisions — was not.",
    attack: ["T1078 Valid Accounts", "T1133 External Remote Services", "T1486 Data Encrypted for Impact"],
    triad: {
      red: "The chain is two clicks and one unmanaged remote path: emulation plans should include 'stale VPN edge' as a named scenario for every OT-adjacent client.",
      blue: "Detection here is process-level ransomware behavior on servers that never run shells (the DC-class replication burst); the real control is MFA on every remote path, no exceptions.",
      purple: "Hypothesis: 'we can answer which servers an account touched within 48h.' Post-mortems showed hours of uncertainty — run the join drill before the intrusion picks the day.",
    },
    reporting: ["Colonial Pipeline public statements (May 2021)", "DOJ ransom-recovery announcements (2021)", "FBI DarkSide advisories"],
  },
  {
    year: 2022, name: "MGM & Caesars — identity-plane sieges", actor: "Scattered Spider (and copycat crews)",
    summary:
      "Casino groups fell not to malware but to phone calls: help-desk pretexting at a cloud communications vendor reset an executive password, MFA was re-registered, and roamers took AD, ESXi, and point-of-sale adjacent systems. MGM's public filings described ~$100M of combined impact including disrupted casino floors; Caesars disclosed seven-figure-to-$20M-class costs across two incidents in a month. The crews sold access into ransomware (ALPHV-class) and treated slot systems and parking garages as messaging channels.",
    attack: ["T1656 Impersonation", "T1078 Valid Accounts", "T1489 Service Stop", "T1490 Inhibit System Recovery"],
    triad: {
      red: "The entry move is a process bypass, not a binary — run authorized help-desk tests with identity-proofing scripts measured, not people shamed.",
      blue: "The reset→MFA-change→first-sign-in triple needs to be alert-grade in every IdP; the ESXi/vCenter unmanaged-host lesson is pure telemetry-coverage homework.",
      purple: "Theme: physical-adjacent impact. Score the detection of identity-chain events AND rehearse the no-SIEM-covers-it tabletop — because the loss was operational.",
    },
    reporting: ["MGM/Caesars SEC disclosures & congressional testimony (2023)", "Google/Mandiant Scattered Spider analyses", "DOJ prosecutions (2024–2025)"],
  },
  {
    year: 2022, name: "LastPass — the keeper of keys, keyed", actor: "Unknown (extortion-adjacent intrusion set)",
    summary:
      "A password manager's own developer environment (isolated, used for source code and credentials) was breached via a vulnerability in an unused media-streaming application. The company initially described limited data; later disclosures revealed source code, cloud-service credential fragments, and customer vault metadata taken — and a follow-on wave exploiting users whose credentials lived in unsecured third-party credential-harvesting dumps. The lesson is recursive: your security vendors are part of your attack surface inventory.",
    attack: ["T1190 Exploit Public-Facing Application", "T1555 Credentials from Password Stores", "T1530 Data from Cloud Storage"],
    triad: {
      red: "Assume vendor trust paths in every engagement's target graph — third-party access is the modern initial-access shortcut, documented in a decade of cases.",
      blue: "Inventory the software supply side like an asset class: unused-but-connected appliances are exposure, and vendor incidents need a standing comms/runbook, not ad-hoc panic.",
      purple: "Coverage question: if our identity vendor were compromised mid-week, which of our sensors would notice before their email arrives?",
    },
    reporting: ["LastPass public disclosures (Nov-Dec 2022, updates 2023)", "Independent security analyses (2023)", "Krebs Security reporting"],
  },
  {
    year: 2024, name: "Change Healthcare", actor: "ALPHV/BlackCat affiliate (later 'SafePay' orbit)",
    summary:
      "A remote-access tool protected by no MFA and reachable via old credentials produced the largest documented US healthcare disruption: claims, pharmacy benefit and billing rails went down for weeks across a third of American medical visits, per the company's estimate. The $22M ransom was publicly reported; DOJ later seized much of it back through the hosting infrastructure of the group. Congress examined why a critical-infrastructure company ran a key path without MFA — an answer that was also, in 2023, a warning letter from an internal auditor.",
    attack: ["T1078 Valid Accounts", "T1133 External Remote Services", "T1486 Data Encrypted for Impact", "T1567 Exfiltration"],
    triad: {
      red: "Emulation targets the crown-junction: the file-transfer/integration rails themselves, not just endpoints — the chain that mattered was a single unguarded door.",
      blue: "This is a prevention+telemetry case: MFA coverage across every remote path is a compliance-adjacent identity metric; the detection gap was nobody watching integration servers that 'only move files'.",
      purple: "Theme: societal dependency mapping — run this as the case study for coverage-as-risk-language with boards and regulators.",
    },
    reporting: ["UnitedHealth Group public statements & SEC filings (2024)", "Senate/House committee materials", "DOH/HHS 405(d) joint guidance", "DOJ seizure announcements (2024–2025)"],
  },
  {
    year: 2024, name: "Operation ENDGAME & the loader economy", actor: "Initial-access malware ecosystems (IcedID, Bumblebee, Pikabot, Smokeloader, SystemBC, Lumma-class)",
    summary:
      "Successive international actions (2024–2026, Europol/Eurojust/DOJ-coordinated) seized thousands of servers, domains and millions in crypto behind the initial-access loaders that feed ransomware: first 'the biggest botnet operation ever' against droppers, then waves against Lumma stealer infrastructure, then phases targeting loaders like Latrodectus/Bumblebee and commodity infostealers. Every phase produced the same observation: takedowns displaced the economy — affiliates rebranded, new loaders filled voids, and victim-data availability spiked after seizure dumps.",
    attack: ["T1105 Ingress Tool Transfer", "T1059 Command and Scripting Interpreter", "T1555 Credentials from Password Stores"],
    triad: {
      red: "The loader's job is boring — macro → dropper → next-stage — which is exactly why behavior rules (write-and-execute trees, script-block joins) still work long after hashes churn.",
      blue: "Stealer-cleared accounts are a live intelligence feed: monitor exposure of your own identities in breach/stealer corpora (with legal scope) and pre-emptively rotate.",
      purple: "Measure both: does the battery for one loader catch a renamed successor? The variant matrix was designed for exactly this ecosystem churn.",
    },
    reporting: ["Europol & Eurojust operation releases (2024–2026)", "DOJ press releases", "Microsoft DFIR Lumma-takedown analyses (2025)"],
  },
  {
    year: 2025, name: "Retail under vishing — the UK spring wave", actor: "Scattered Spider-affiliated crews",
    summary:
      "In spring 2025, help-desk voice phishing knocked the lights out of British retail: a major grocer's nationalized-adjacent brand lost hundreds of millions in projected profit and weeks of online sales; a department store and others followed. The intrusion move was policy-failure theater: password reset + MFA re-registration without out-of-band proofing, then workstations and SaaS roaming. Arrests came quickly (NCA, July; later pleas), and the campaigns visibly merged with the Salesforce-extortion ecosystem under the 'Scattered Lapsus$ Hunters' banner.",
    attack: ["T1621 MFA Request Generation", "T1078 Valid Accounts", "T1567.002 Exfiltration to Cloud Storage", "T1489 Service Stop"],
    triad: {
      red: "Process engagements: the deliverable is a list of identity-proofing failures with named controls — never a transcript of the trick that worked.",
      blue: "The chain-detection recipe is now canonical: reset ∧ MFA-enrollment ∧ unseen-device sign-in in one window — build it, tune it, and rehearse the kill of the session tree, not the password.",
      purple: "Budget conversation material: three controls (phishing-resistant MFA, OOB verification, SaaS app restrictions) out-rank half the detection stack for this profile.",
    },
    reporting: ["Company disclosures (M&S, Co-op, et al.) (2025)", "Google/Mandiant UNC3944/UNC6040 reporting", "NCA statements & court records (2025–2026)"],
  },
  {
    year: 2025, name: "LockBit's humiliation & the Qilin tide", actor: "Ransomware ecosystem (LockBit → successor groups)",
    summary:
      "The year ransomware's biggest brand learned it was software, not a cartel: a CMS injection on its own affiliate-onboarding site defaced the leak site network in classic opsec irony; law-enforcement actions (Operation Cronos) seized its infrastructure and charged administrators; affiliates defected to Qilin and a swarm of smaller crews. Industry analyses (GRIT 2026) recorded Qilin inheriting the lead while the overall extortion economy kept growing — fragmentation, not shrinkage. The lesson for defenders: threat landscapes are markets, and takedowns are reorganizations.",
    attack: ["T1583.001 Acquire Infrastructure", "T1486 Data Encrypted for Impact", "T1490 Inhibit System Recovery"],
    triad: {
      red: "Emulation brands change but chains persist: rehearse the current market leaders' documented stacks, then re-score quarterly as the market shares move.",
      blue: "Detection portfolios should be brand-agnostic by design — encrypt-behavior rules catch Qilin, Play, or the rebranded successor without IOC updates.",
      purple: "Use market shifts as heatmap events: when a group collapses, your coverage question becomes 'which replacement crew's TTPs do we not score?'—and that goes into the retest plan.",
    },
    reporting: ["Europol/FBI Operation Cronos releases (2024–2025)", "Recorded Future & SOCRIDX leak-site analyses", "Guidepoint GRIT 2026 ransomware report (Qilin spotlight)"],
  },
];
