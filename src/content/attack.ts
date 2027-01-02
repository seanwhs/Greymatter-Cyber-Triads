import type { AttackTactic } from "./types";

/**
 * ATT&CK Enterprise reference catalog — the triad's shared language.
 * Notes describe what each technique looks like in telemetry, which is the
 * defender's question. IDs and names follow recent Enterprise versions;
 * the matrix evolves — always check the live current version when planning.
 */
export const attackTactics: AttackTactic[] = [
  {
    id: "TA0043", name: "Reconnaissance", blurb: "Gathering information to plan the intrusion — the cheapest stage for the adversary, and the one defenders can also run for free.",
    techniques: [
      ["T1595", "Active Scanning", "Scanner fingerprints and probe rhythms against exposed services"],
      ["T1592", "Gather Victim Host Information", "Public docs, job posts, and version leaks describing your endpoints"],
      ["T1589", "Gather Victim Identity Information", "Names, roles, email patterns harvested for social operations"],
      ["T1591", "Gather Victim Organization Information", "Org charts, acquisitions, and business relationships mapped"],
      ["T1593", "Search Victim-Owned Websites", "Confidential info accidentally published on your own domains"],
      ["T1596", "Search Open Websites/Domains", "Passive DNS, breach databases, and archive lookups"],
      ["T1597", "Search Open Technical Databases", "CT logs, certificate search, code-search for leaks"],
      ["T1598", "Phishing for Information", "Credential-less lures probing replies and auto-responders"],
    ],
  },
  {
    id: "TA0042", name: "Resource Development", blurb: "Building the infrastructure and capabilities the intrusion will use — visible in registrations, certificates, and code publishing.",
    techniques: [
      ["T1583", "Acquire Infrastructure", "New domains, servers, and certificates registered before campaigns"],
      ["T1584", "Compromise Infrastructure", "Legitimate servers quietly repurposed as staging"],
      ["T1585", "Establish Accounts", "Social media and email accounts aged for credibility"],
      ["T1586", "Compromise Accounts", "Existing legitimate accounts taken over for trust"],
      ["T1587", "Develop Capabilities", "Malware, certs, and signing built or bought"],
      ["T1588", "Obtain Capabilities", "Tooling acquired — offensive frameworks, exploits, stolen certs"],
      ["T1608", "Stage Capabilities", "Payloads, lures and infrastructure parked where the campaign will fetch them"],
      ["T1608.007", "AI Result Poisoning", "Search/answer-engine results tuned so agents recommend attacker assets (new in v20 — watch agent citations)"],
    ],
  },
  {
    id: "TA0001", name: "Initial Access", blurb: "Getting the first foothold — where the human, the edge, and the supply chain meet.",
    techniques: [
      ["T1566", "Phishing", "The enduring front door — lures measured by report rate, not clicks"],
      ["T1566.001", "Spearphishing Attachment", "Documents with payloads; detonation and user reporting feed the defense"],
      ["T1566.002", "Spearphishing Link", "Links to credential harvesting or drive-by staging"],
      ["T1190", "Exploit Public-Facing Application", "Edge services and appliances — patch telemetry is the sensor"],
      ["T1195.002", "Compromise Software Supply Chain", "Trusted updates carrying hostile code; case-study detection burden"],
      ["T1078", "Valid Accounts", "The quietest access: legitimate credentials used legitimately"],
      ["T1133", "External Remote Services", "VPN, RDP gateways, and remote access brute/spray"],
      ["T1199", "Trusted Relationship", "Third-party access abused to reach you"],
    ],
  },
  {
    id: "TA0002", name: "Execution", blurb: "Running attacker code on the host — the sensor-richest stage when endpoint telemetry is healthy.",
    techniques: [
      ["T1059", "Command and Scripting Interpreter", "Shell and script telemetry; script-block logging is the fix"],
      ["T1059.001", "PowerShell", "Encoded commands, odd parents, download cradles"],
      ["T1059.004", "Unix Shell", "Linux execve chains; watch for odd parents like nginx spawning sh"],
      ["T1059.007", "JavaScript", "C2 loaders and agent-runtime abuse"],
      ["T1106", "Native API", "Direct API calls that skip interpreters"],
      ["T1204.002", "Malicious File", "User opens the payload — correlated with email telemetry"],
      ["T1053", "Scheduled Task/Job", "Task creation events; the boring stage with the clean telemetry"],
      ["T1610", "Deploy Container", "Orchestrator audit for hostile workloads"],
      ["T1698", "Indirect Prompt Injection", "Instructions hidden in content an AI agent retrieves; the injection is in what the agent reads (new in v20)"],
      ["T1699", "Direct Prompt Injection", "Guardrail-override conversations in agent/LLM interfaces; session transcripts are the witness (new in v20)"],
    ],
  },
  {
    id: "TA0003", name: "Persistence", blurb: "Staying installed — the most boring and most under-tested stage, where real intrusions live longest.",
    techniques: [
      ["T1053.005", "Scheduled Task", "Creation events are enumerable — inventory-and-diff wins here"],
      ["T1543.003", "Windows Service", "Service installs with user-writable action paths"],
      ["T1547.001", "Registry Run Keys / Startup Folder", "Small writes with big consequences; diffable"],
      ["T1505.003", "Web Shell", "Server processes spawning interpreters — the parent-child alert"],
      ["T1136", "Create Account", "Account creation outside provisioning processes"],
      ["T1136.001", "Local Account", "Server-side human accounts: rare, loud, backdoor-shaped"],
      ["T1098", "Account Manipulation", "Delegation, federation, and consent changes"],
      ["T1546", "Event Triggered Execution", "Triggers and profiles — fire on change events"],
      ["T1037", "Boot or Logon Initialization Scripts", "Logon scripts and profile edits"],
    ],
  },
  {
    id: "TA0004", name: "Privilege Escalation", blurb: "Finding trust shortcuts — patch gaps, misconfigurations, delegation, and consent flows.",
    techniques: [
      ["T1068", "Exploitation for Privilege Escalation", "Kernel and service exploits — patch state first, always"],
      ["T1548.002", "Bypass UAC", "Elevated processes with anomalous consent paths"],
      ["T1134", "Access Token Manipulation", "Token creation and use outside legitimate patterns"],
      ["T1055", "Process Injection", "Memory allocation/execute patterns in legitimate processes"],
      ["T1055.012", "Process Hollowing", "Parent-child vs image mismatch"],
      ["T1574", "Hijack Execution Flow", "Writable paths that privileged processes execute"],
      ["T1547.002", "Authentication Package", "LSA provider changes — rare and loud"],
      ["T1078.004", "Cloud Accounts", "Role assumptions and cloud account use in new contexts"],
      ["T1098.001", "Additional Cloud Credentials", "New keys/app credentials outside provisioning windows — the native-persistence tell"],
    ],
  },
  {
    id: "TA0005", name: "Stealth", blurb: "Looking legitimate — concealment that leaves defensive systems intact (formerly Defense Evasion; split in ATT&CK v19, April 2026).",
    techniques: [
      ["T1027", "Obfuscated Files or Information", "Entropy outliers, packed sections, encoded payloads"],
      ["T1036", "Masquerading", "Legit names in wrong paths/parents/contexts — beat with baselines"],
      ["T1070", "Indicator Removal", "Deletion/timestomp artifacts as events — cleanup is telemetry (event-log clearing now belongs to Defense Impairment as T1685.00x)"],
      ["T1218", "System Binary Proxy Execution", "Trusted binaries running unexpected logic — one odd tree line"],
      ["T1140", "Deobfuscate/Decode Files", "Decoder execution adjacent to encoded content"],
      ["T1564", "Hide Artifacts", "Expected entries going missing — absence detection counters it"],
      ["T1497", "Virtualization/Sandbox Evasion", "Analysis-aware behavior — sandboxes report the checks"],
      ["T1696", "Anti-Automation Evasion", "Bot-detection and scraping defenses dodged by automation (new in v20); sub-techniques cover CAPTCHA completion and avoidance"],
    ],
  },
  {
    id: "TA0112", name: "Defense Impairment", blurb: "Breaking the watcher — the second half of old Defense Evasion: degrade, disable, or poison the systems that produce knowledge (new tactic, ATT&CK v19).",
    techniques: [
      ["T1685", "Disable or Modify Tools", "Sensor/AV/logging tampering; replaces T1562 'Impair Defenses' — off-host shipping turns attempts into evidence"],
      ["T1685.001", "Disable or Modify Tools", "The v19 successor of the classic kill-the-EDR technique"],
      ["T1685.002", "Disable or Modify Cloud Logs", "Trail/diagnostic-setting edits — the config event is loud if anyone watches it"],
      ["T1685.004", "Disable or Modify Linux Audit System", "auditd rules and immutable flag edits"],
      ["T1685.005", "Clear Windows Event Logs", "1102-class events: the clearing IS the alert"],
      ["T1685.007", "Impair Autonomous Defenses", "Adversarial prompts embedded in artifacts so LLM-assisted triage misses or stops early (new in v20)"],
      ["T1686", "Disable or Modify System Firewall", "Host/cloud firewall edits — egress quietly widened, then used"],
      ["T1686.001", "Disable or Modify Cloud Firewall", "Security-group and NACL edits — the cloud edge quietly re-opened"],
      ["T1484.001", "Group Policy Modification", "Policy as a weapon: machine-wide settings changed via SYSVOL — file + event join (moved to this tactic in v19)"],
      ["T1222", "File and Directory Permissions Modification", "ACL edits that enable later hides — diff the perms, not just the payloads"],
    ],
  },
  {
    id: "TA0006", name: "Credential Access", blurb: "The loudest stage when telemetry is healthy — process handles, mass reads, ticket anomalies, consent abuse.",
    techniques: [
      ["T1003", "OS Credential Dumping", "The family that justifies handle-access auditing everywhere"],
      ["T1003.001", "LSASS Memory", "Process-access rights anomalies — the highest-value endpoint rule"],
      ["T1003.003", "NTDS", "Domain database access from DCs"],
      ["T1110", "Brute Force", "Auth failure patterns; lockout math separates spray from noise"],
      ["T1110.003", "Password Spraying", "One password, many users — low-and-slow auth anomalies"],
      ["T1558.003", "Kerberoasting", "RC4 TGS bursts from single principals"],
      ["T1621", "MFA Request Generation", "Push-bombing and fatigue: challenge volume per user is the story"],
      ["T1697", "Steal Application-Specific Passwords", "Forgotten app-password paths bypass MFA — auth-method joins catch the first use (new in v20)"],
      ["T1555", "Credentials from Password Stores", "Browser and vault access patterns"],
      ["T1552", "Unsecured Credentials", "Config files, key material in plain sight"],
      ["T1552.001", "Credentials in Files", "Config dumps, mounted secrets, unattend files — first-seen readers convict"],
      ["T1552.004", "Private Keys", "SSH key material reads/edits — the Linux lateral-movement tell"],
      ["T1552.005", "Cloud Instance Metadata API", "Metadata endpoint access from workloads — SSRF's favorite door"],
      ["T1539", "Steal Web Session Cookie", "Cookie theft beats password theft — session anomalies matter"],
      ["T1528", "Steal Application Access Token", "OAuth token theft — token replay from new contexts"],
      ["T1040", "Network Sniffing", "Bulk capture at mirror points — the HNDL sensor is volume asymmetry, not signatures"],
      ["T1557", "Adversary-in-the-Middle", "Proxy sign-ins harvest session material; the replay is the tell"],
      ["T1557.002", "AiTM Site", "Proxy pages that pass MFA through and keep the cookie"],
    ],
  },
  {
    id: "TA0007", name: "Discovery", blurb: "Learning the estate — quiet, constant, and where programs most often skip coverage.",
    techniques: [
      ["T1018", "Remote System Discovery", "Host enumeration queries and scans"],
      ["T1046", "Network Service Discovery", "Port and service probes from internal hosts"],
      ["T1057", "Process Discovery", "Process listing anomalies on servers"],
      ["T1069", "Permission Groups Discovery", "Group membership queries — recon storms are visible"],
      ["T1613", "Container & Resource Discovery", "Kubernetes API enumerations from in-pod principals — orchestrator audit sees it"],
      ["T1083", "File and Directory Discovery", "Share and file enumeration before collection"],
      ["T1087", "Account Discovery", "Account listing; volume and sequence matter"],
      ["T1135", "Network Share Discovery", "Share enumeration across the estate"],
      ["T1213", "Data from Information Repositories", "Wiki, CRM, and knowledge-base enumeration"],
    ],
  },
  {
    id: "TA0008", name: "Lateral Movement", blurb: "Between hosts and identities — relationship analytics outperform any signature here.",
    techniques: [
      ["T1021", "Remote Services", "Admin tools from non-admin sources — the matrix alert"],
      ["T1021.001", "Remote Desktop Protocol", "Interactive hops; source-role baselines catch them"],
      ["T1021.003", "SMB/Admin Shares", "Share-based staging and tool transfer"],
      ["T1021.006", "WMI", "Remote execution via management interfaces"],
      ["T1550.001", "Application Access Token", "Token reuse across services — identity-plane anomaly"],
      ["T1550.002", "Pass the Hash", "NTLM use without interactive origin"],
      ["T1550.003", "Pass the Ticket", "Kerberos tickets in new contexts"],
      ["T1570", "Lateral Tool Transfer", "Tool movement between hosts — transfer volume anomalies"],
      ["T1210", "Exploitation of Remote Services", "Internal services exploited for movement — patch state is the first sensor"],
    ],
  },
  {
    id: "TA0009", name: "Collection", blurb: "Locating and gathering the objective — staging is where the richest detection patterns live.",
    techniques: [
      ["T1005", "Data from Local System", "Mass reads on endpoints — sequence anomalies"],
      ["T1039", "Data from Network Shared Drive", "Share access bursts — the locate stage"],
      ["T1074", "Data Staged", "Mass read → single write pattern with few legitimate owners"],
      ["T1113", "Screen Capture", "Capture tools and API patterns"],
      ["T1114", "Email Collection", "Mailbox enumeration at volume"],
      ["T1119", "Automated Collection", "Scripted sweeps — rhythm anomalies"],
      ["T1560", "Archive Collected Data", "Archive creation after mass reads — the staging signature"],
      ["T1114.003", "Inbox Rules", "Mailbox cleanup rules as persistence — the identity-plane crime scene"],
      ["T1530", "Data from Cloud Storage", "Direct provider-API reads; audit streams see the whole story"],
    ],
  },
  {
    id: "TA0011", name: "Command and Control", blurb: "The channel design problem — every axis (protocol, timing, volume, path) leaves a statistical fingerprint.",
    techniques: [
      ["T1071.001", "Web Protocols", "HTTPS blending — periodicity and first-seen joins convict"],
      ["T1071.004", "DNS", "DNS-based C2 — record types, entropy, query rhythm"],
      ["T1095", "Non-Application Layer Protocol", "Raw sockets in unexpected processes"],
      ["T1090", "Proxy", "Redirector chains — infrastructure patterns repeat"],
      ["T1105", "Ingress Tool Transfer", "Payload fetches from first-seen infrastructure"],
      ["T1132", "Data Encoding", "Encoded blobs in URLs and bodies"],
      ["T1571", "Non-Standard Port", "Protocols on ports they don't belong on"],
      ["T1572", "Protocol Tunneling", "Tunnel patterns against protocol baselines"],
      ["T1573", "Encrypted Channel", "TLS fingerprints identify tooling; behavior convicts"],
      ["T1568", "Dynamic Resolution", "Fast-flux and DNS-based rendezvous — passive DNS sees it"],
      ["T1219", "Remote Access Software", "First-seen remote tool installs — the help-desk intrusion tell, and MSP abuse's twin"],
      ["T1568.002", "Domain Generation Algorithms", "Entropy + first-seen + NX-ratio per client convicts algorithmic domains"],
    ],
  },
  {
    id: "TA0010", name: "Exfiltration", blurb: "Data leaving — defense is behavioral baselines and destination trust, honestly stated.",
    techniques: [
      ["T1041", "Exfiltration Over C2 Channel", "Volume asymmetry against baseline on C2 paths"],
      ["T1048", "Exfiltration Over Alternative Protocol", "Covert channels — slow and quiet, but statistically visible"],
      ["T1048.003", "Exfiltration Over Unencrypted Protocol", "Cleartext exits — legacy protocol audits catch these"],
      ["T1567", "Exfiltration Over Web Service", "Trusted SaaS exits — first-seen destination + volume"],
      ["T1567.002", "Exfiltration to Cloud Storage", "Upload sessions to first-seen cloud destinations"],
      ["T1029", "Scheduled Transfer", "Patient drip exfil — long-window volume baselines"],
      ["T1030", "Data Transfer Size Limits", "Chunked transfer patterns — rhythm analysis"],
      ["T1020", "Automated Exfiltration", "Scripted exits — automation rhythm anomalies"],
      ["T1700", "AI-Enabled Exfiltration", "An agent pointed at its own permissions doing the export — the newest exit; transcript + destination tell (new in v20)"],
    ],
  },
  {
    id: "TA0040", name: "Impact", blurb: "Where value is destroyed or extorted — for the defense, the stage that defines what 'worst case' means.",
    techniques: [
      ["T1486", "Data Encrypted for Impact", "Ransomware — containment drills live here"],
      ["T1485", "Data Destruction", "Mass destructive operations"],
      ["T1490", "Inhibit System Recovery", "Backup and shadow-copy targeting — the pre-ransom tell"],
      ["T1489", "Service Stop", "Security and backup services stopped — silence as signal"],
      ["T1496", "Resource Hijacking", "Crypto-mining and compute theft — load anomalies"],
      ["T1498", "Network Denial of Service", "From your infrastructure — egress abuse"],
      ["T1531", "Account Access Removal", "Lockouts as sabotage or cover"],
    ],
  },
];

export const attackTechniqueCount = attackTactics.reduce((s, t) => s + t.techniques.length, 0);

export const attackById: Record<string, { name: string; tactic: string; note: string }> = {};
for (const t of attackTactics) for (const [id, name, note] of t.techniques) attackById[id] = { name, tactic: t.name, note };

/**
 * ATT&CK v19 (April 2026) replaced the Defense Evasion tactic with Stealth
 * (TA0005) and Defense Impairment (TA0112), revoking/reassigning a family of
 * rule labels in the process. This crosswalk maps the retired IDs to their
 * current homes so older lesson references (and your rule inventory) still
 * resolve. Re-verify against MITRE's published crosswalk before remapping
 * production labels.
 */
export const attackCrosswalk: { from: string; to: string }[] = [
  { from: "T1562", to: "T1685" },
  { from: "T1562.001", to: "T1685" },
  { from: "T1562.002", to: "T1685.001" },
  { from: "T1562.004", to: "T1686" },
  { from: "T1562.007", to: "T1686.001" },
  { from: "T1562.008", to: "T1685.002" },
  { from: "T1562.012", to: "T1685.004" },
  { from: "T1070.001", to: "T1685.005" },
  { from: "T1070.002", to: "T1685.006" },
];

for (const { from, to } of attackCrosswalk) {
  if (attackById[to] && !attackById[from]) {
    attackById[from] = {
      name: `${attackById[to].name} (v19 crosswalk)`,
      tactic: attackById[to].tactic,
      note: `Retired ID — v19 reassigned this behavior; current ID: ${to}`,
    };
  }
}
