import type { Certification, PracticeRange, ReadingPick } from "./types";

/**
 * Career Compass — the ecosystem beyond these lessons: credentials that map
 * to the triad, free/cheap ranges to practice on, and the canonical reading.
 * Cost bands and formats as of 2026 public info — verify before you pay;
 * certification landscapes shift yearly (this page is a map, not a contract).
 */

export const certifications: Certification[] = [
  { name: "CompTIA Security+", issuer: "CompTIA", level: "entry", side: "general", format: "Multiple-choice + PBQs · ~$400 (free voucher programs common)", proves: "The vocabulary floor: it gets you past HR and into interviews, nothing more.", next: "Pick a side: BTL1 for blue, or range skill (TryHackMe/HTB) over paper next." },
  { name: "CompTIA CySA+", issuer: "CompTIA", level: "intermediate", side: "blue", format: "Performance-based · ~$400", proves: "Log-reading and triage literacy across endpoint/network/cloud.", next: "Blue-track lesson depth matters more than the cert itself; pair with ranges." },
  { name: "Blue Team Level 1 (BTL1)", issuer: "Security Blue Team", level: "intermediate", side: "blue", format: "Practical lab exam (SIEM, real-ish scenarios) · ~$400–500", proves: "You can actually work a queue, a PCAP and a memory dump under time pressure.", next: "BTLA/DFIR specials, or GCIH for incident-response framing." },
  { name: "Blue Team Level 2 (BTLA)", issuer: "Security Blue Team", level: "advanced", side: "blue", format: "Extended practical · ~$450", proves: "Program-level defender work: hunting, detection engineering, response coordination.", next: "Detection-engineer roles; or SANS GCIA/GCTI for specialization depth." },
  { name: "GCIH (Incident Handler)", issuer: "SANS", level: "advanced", side: "blue", format: "Courseware + exam · ~$7–9k (employer-funded norms)", proves: "Incident handling craft on the SANS framework; gold standard where budgets exist.", next: "GCIA (network), GCTI (intel), GREM (memory/forensics)." },
  { name: "GCIA (Intrusion Analyst)", issuer: "SANS", level: "advanced", side: "blue", format: "Courseware + exam · ~$7–9k", proves: "Packet and flow depth — the network-witness discipline this site's b-network/p-netel lessons assume.", next: "Detection engineering roles; pairing with GCTI is strong for threat-informed work." },
  { name: "GCTI (Threat Intel Analyst)", issuer: "SANS", level: "advanced", side: "purple", format: "Courseware + exam · ~$8–10k", proves: "Turning reports and activity into profiles, playbooks and hypotheses — intel-driven defense, the r-threatprofile discipline formalized.", next: "Purple-lead and threat-informed-defense roles." },
  { name: "CRTP / CRTE (The ATTACK! Method)", issuer: "Altered Security (PKI/AD focus)", level: "intermediate", side: "red", format: "Hands-on AD attack labs + exam · ~$300–400", proves: "Active Directory tradecraft at the technique level; the red track's r-creds/r-lateral made examinable.", next: "CRTL (lab design/leadership) or cross into emulation planning." },
  { name: "OSCP → OSEP line", issuer: "OffSec", level: "advanced", side: "red", format: "24h practical + 2-week lab · ~$1.5–2k", proves: "Persistence-first offensive fundamentals (OSCP); evasion depth (OSEP) if your estate work needs it.", next: "For purple/emulation leads, breadth (CRTP class + OSCP orbit) beats rabbit-holes." },
  { name: "eJPT / PJPT line", issuer: "TCM Security", level: "entry", side: "red", format: "Practical, affordable (~$200–400 bands)", proves: "Early-career offensive credibility with a practical gate; a smart step before OSCP spend.", next: "OSCP or CRTP depending on route." },
  { name: "CREST registry (CRT/CHFI/CPTS)", issuer: "CREST", level: "advanced", side: "red", format: "Varied; practicals + oral components · employer-recognized in UK/EU/SG", proves: "Framework-recognized tester/responder status where procurement asks for it.", next: "Team-lead and service-manager tracks once you have the technical registry entry." },
  { name: "CISSP", issuer: "ISC2", level: "expert", side: "general", format: "Adaptive exam · ~$750 + maintenance", proves: "Program breadth and management vocabulary; not a technical gate — the domain covers your entire career, not your terminal.", next: "Management track; pair with hands-on specialties rather than collecting more architecture paper." },
  { name: "CCSP / cloud security certs (AWS/Azure/GCP security specialty)", issuer: "ISC2 / hyperscalers", level: "advanced", side: "general", format: "Vendor exams ~$150–300", proves: "Control-plane depth on the platforms your identity-plane detections actually run in.", next: "Cloud defender path on this site expects one of these alongside b-cloudlogs." },
  { name: "SANS SEC595 / threat-hunting orbit", issuer: "SANS", level: "advanced", side: "purple", format: "Courseware + exam (SEC595 hunt-focused) · premium tier", proves: "Formalizes data-driven hunting (the p-hunting discipline) with the analytic rigor the hunt-journal demands.", next: "Lead hunting programs or detection engineering at platform scale." },
  { name: "Purple-specific: operator certs from tool vendors +Atomic/ATLand community work", issuer: "community/vendor", level: "intermediate", side: "purple", format: "Free→low-cost; portfolios, not paper", proves: "Nothing formalizes purple yet — your published batteries, variant matrices and retest artifacts are the credential.", next: "That's why this site's katas exist: ship the same artifacts without a course to attend." },
  { name: "AI security adjacent (model/agent platform badges, OWASP LLM Top 10 literacy)", issuer: "OWASP/vendor/free courses", level: "entry", side: "general", format: "Mostly free/low-cost", proves: "You can read an agent architecture and name the identity/telemetry gaps — the newest interview differentiator through 2026–2027.", next: "Fold into the detection-engineer path; the ATT&CK v20 + ATLAS mapping is the shared language." },
];

export const ranges: PracticeRange[] = [
  { name: "TryHackMe", kind: "labs", cost: "Free tier + ~$10–14/mo", blurb: "Guided paths from absolute basics to SOC-level content; the on-ramp the careers page assumes.", best: "First 6 months; pre-holiday skimming of blue paths." },
  { name: "Hack The Box — Academy & Sherlocks", kind: "labs/ranges", cost: "Subscriptions; frequent sales", blurb: "Sherlocks are pure blue-team investigation boxes (DFIR, SIEM); Academy modules go deep per-technology.", best: "Detection engineers and DFIR-inclined analysts." },
  { name: "BlueTeamLabs Online (0dayToSkills)", kind: "ranges", cost: "Sub (free trial weekends)", blurb: "Investigate-alongside-creator format; memory, Sysmon, web attacks — the closest thing to real casework as a game.", best: "T2→T3 pivots; pair with the hunt-sprint playbook." },
  { name: "LetsDefend", kind: "SOC-sim", cost: "Free tier + sub", blurb: "A fake SOC with a real queue: triage alerts, escalate, close tickets. The metric is decisions per hour.", best: "T1 readiness; the triage math in tools/ makes it bite." },
  { name: "CyberDefenders", kind: "ranges", cost: "Free + paid tiers", blurb: "Challenge-based PCAP/memory/log investigations, plus red-vs-blue duel labs; strong community writeups.", best: "Interview prep and forensic muscles." },
  { name: "ATLand / Purple_Kits / Atomic Red Team / SigmaHQ / LOTL", kind: "open tooling", cost: "Free (open source)", blurb: "The simulation batteries and rule commons the purple track teaches around — run atomics against your own canary hosts, never someone else's.", best: "Every lesson lab that says 'simulate'." },
  { name: "DetectionLab / security-bench (Range as code)", kind: "ranges", cost: "Free, build-your-own", blurb: "Full instrumented homelab stacks (Sysmon, EDR-adjacent, Splunk/OSSEC) you tear down and rebuild — the purple canary estate in a subscription-free box.", best: "The katas' environments; bring the p-sim lesson to life." },
  { name: "MISP + OpenCTI communities", kind: "intel", cost: "Free OSS; community feeds", blurb: "Practice the intel cycle: ingest, relate, produce a profile — exactly how the Intel Library entries were born.", best: "Aspiring CTI analysts; run loadout analysis on public campaigns." },
  { name: "Public incident report archives (CISA advisories, vendor blogs, court records)", kind: "reading-lab", cost: "Free", blurb: "The raw material of the casebook methodology: three sources on one incident, joined timeline, triad re-telling.", best: "One report a week becomes your analyst journal." },
  { name: "NIST / ASD Essential Eight / CIS Controls", kind: "frameworks", cost: "Free", blurb: "Mitigation-language fluency: every intel profile in this library implies a mitigation list; these catalogs supply the words management trusts.", best: "Bridging gap reports into prevention roadmaps." },
];

export const reading: ReadingPick[] = [
  { title: "Blue Team Handbook: Incident Response Edition", author: "Don Murdoch", kind: "book", why: "The field guide the b-ir lessons assume exists in your bag; reference-grade, not narrative." },
  { title: "Intelligence-Driven Incident Response", author: "Scott Roberts & Rebekah Brown", kind: "book", why: "The bridge this site teaches as purple: intel → hypothesis → hunt → detection, before the framework names were trendy." },
  { title: "Red Team Development and Operations", author: "Joe Sylve (OpenHand Security Group)", kind: "book", why: "Free online: why engagements run as campaigns and evidence work — the r-lifecycle's older sibling text." },
  { title: "The Practice of Network Security Monitoring", author: "Richard Bejtlich", kind: "book", why: "Hunt-forward network truth: the mindset behind this site's b-network/p-netel modules." },
  { title: "Crafting the InfoSec Playbook", author: "Jeff Bollinger & Brandon Dixon", kind: "book", why: "Detection engineering as an everyday discipline — the sigma/precision-policy chapters are your rule-design curriculum." },
  { title: "MITRE ATT&CK design principles + tactic matrices (attack.mitre.org)", author: "MITRE", kind: "framework", why: "Read it the way this site teaches: telemetry questions first, names second, version pinned — and follow the v19/v20 changes with the crosswalk page." },
  { title: "MITRE ATLAS", author: "MITRE", kind: "framework", why: "The AI-side companion catalog; map agent incidents here and to v20 IDs there — the bilingual skill is suddenly the differentiator." },
  { title: "CISA joint advisories archive (especially China/ ransomware series)", author: "CISA & partners", kind: "report", why: "Primary-source tradecraft: every profile in the Intel Library cites advisory families like these." },
  { title: "Annual industry reports (Verizon DBIR, Google/Mandiant M-Trends, Microsoft DART, Sophos, Guidepoint GRIT)", author: "various", kind: "report", why: "Trend literacy with a skeptic's lens: read methods sections, compare samples, watch what each vendor's business model biases toward." },
  { title: "This site's own Casebook method", author: "Greymatter", kind: "framework", why: "The re-telling discipline — facts to sources, then three triad readings — is itself the practice exercise; every new breach you read is a kata." },
];

export const levelLabels: Record<Certification["level"], string> = {
  entry: "Entry",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
  leadership: "Leadership",
};
