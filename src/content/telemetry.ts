import type { TelemetrySource } from "./types";

/**
 * The Telemetry Atlas — the sensor map behind the detections. Each entry is
 * a source the triad can actually collect: what it observes, the events
 * worth paying for, the joins it enables, and the honest failure modes.
 * Volume numbers are order-of-magnitude guidance from public documentation,
 * not vendor promises — measure in your own estate before you trust any
 * number on this page.
 */
export const telemetrySources: TelemetrySource[] = [
  {
    id: "t-sysmon",
    name: "Sysmon (Windows)",
    surface: "endpoint",
    tier: "core",
    what:
      "The free workhorse of Windows endpoint visibility: process lineage with full command lines, network connections per process, image loads, fileCreate/stream events, registry and service events, and DNS query capture. Config is a policy file — opinionated community configs exist; the professional move is your own baseline and versioned changes, because every field you add is money and every field you drop is blindness.",
    keyEvents: [
      "E1 Process Create (command line, hashes, parent)",
      "E3 Network Connect (initiated)",
      "E7 Image Load (driver/DLL; filter aggressively)",
      "E8 Create Remote Thread",
      "E10 Process Access (LSASS catch-all)",
      "E11 File Create",
      "E12/13/14 Registry",
      "E22 DNS Reply",
    ],
    keyFields: ["UtcTime", "Image", "ParentImage", "CommandLine", "User", "Hashes", "DestinationIp", "DestinationHostname", "RuleName"],
    volume: "E1/E3/E11/E22 dominate; E7/E8 need hard filtering or they bury pipelines. Typical fleet: expect GB/day per 100 hosts without curation — a tuning job that pays for itself.",
    gotchas: [
      "Deployed with a default config = half-blind; audit the config version from the SIEM side, not the GPO side",
      "Driver-load and image events go to hell after OS upgrades — schema-lint the stream",
      "Attacker class documented since 2018: ELS/PAC tampering and event-log clearing — pair with heartbeat + change alerts or the sensor dies silently",
    ],
    enables: ["d-office-child-shell", "d-encoded-ps", "d-task-persistence", "d-lsass-handle", "d-staging-archive", "d-remote-tool-firstseen"],
    minEffort: "Take the community baseline config, prune the noisy filters to your estate, deploy to SOC workstations first, and forward E1/E3/E10/E11/E22 to the SIEM hot tier.",
  },
  {
    id: "t-winsec",
    name: "Windows Security Event Log",
    surface: "endpoint",
    tier: "core",
    what:
      "The built-in audit trail: logons, privilege use, account and group changes, policy changes and log integrity events. Coarse but universal, and the only source that describes the identity plane inside Windows. Sub-category audit policy is the real config surface; 'Success only' plus the right 20 event IDs beats drowning in everything.",
    keyEvents: [
      "4688 Process Create (with command-line auditing)",
      "4624/4625 Logon/Failed logon (type matters)",
      "4648 Explicit credential use",
      "4672 Special privileges",
      "4720/4726/4732 Account & group changes",
      "4769 Kerberos TGS (flags & encryption)",
      "4771 Pre-auth failures",
      "1102/1100 Audit log cleared/protected",
      "5140/5145 Share access",
    ],
    keyFields: ["EventID", "LogonType", "SubjectUserName", "TargetUserName", "Workstation", "IpAddress", "AuthenticationPackageName", "TicketOptions", "ServiceName"],
    volume: "4624/4625/5140 are the noise kings; ship a curated ID list, not 'Security, all'. DCs are the highest-value forwarders.",
    gotchas: [
      "LogonType semantics get misunderstood constantly (3=network, 9=newroot, 10=RDP) — teach the table or build wrong detections",
      "Local-account events die with the host unless forwarded — DCs and jump hosts only isn't enough for tier-1 tells",
      "Time skew breaks joined timelines; DCs as your clock anchor, everything NTP-disciplined",
    ],
    enables: ["d-serviceacct-interactive", "d-kerberoast-burst", "d-rdp-unseen-src", "d-log-clear-absence", "d-account-creation-odd"],
    minEffort: "Enable command-line auditing via GPO, collect the 15-ID shortlist from DCs plus all servers, and alert on 1102 the day you turn it on.",
  },
  {
    id: "t-powershell",
    name: "PowerShell Logging (4104/4103/403)",
    surface: "endpoint",
    tier: "core",
    what:
      "Script-block logging (4104) captures de-obfuscated code at the point of execution, pipeline logging (4103) adds cmdlet-level context, and Module/Engine events add more. This is the single cheapest high-yield Windows source: encoded commands, IEX cradles and download strings become searchable text instead of guesswork.",
    keyEvents: [
      "4104 Script Block Logging (the money one)",
      "4103 Pipeline Execution",
      "400/403 Engine lifecycle",
      "800 (PowerShell 8+ ETW) on some builds",
    ],
    keyFields: ["Path", "ScriptBlockText", "ScriptBlockId", "ConnectedUser", "AppName"],
    volume: "Script blocks are text blobs — big events; chunk and index selectively, and expect 10–100× growth once enabled. Worth it; then tune via allowed-module exclusions.",
    gotchas: [
      "Only v5+ logs script blocks; constrained-language mode changes what you see — and attackers check both",
      "AMSI/ETW path differs between OS builds — parse drift is the classic silent-disable",
      "Script content can embed secrets; the log itself needs access control (this is a real data-protection finding, review who can read 4104)",
    ],
    enables: ["d-encoded-ps", "d-macro-drop-exec", "d-office-child-shell"],
    minEffort: "GPO-enable ScriptBlockLogging on servers and workstations, forward 4104, and build your first exact-logic rule on Invoke-Expression + WebRequest patterns.",
  },
  {
    id: "t-edr",
    name: "EDR / EDR events (behavioral + raw)",
    surface: "endpoint",
    tier: "core",
    what:
      "Vendor sensor telemetry: process trees, behavioral alerts, tamper events, isolation actions and (on good contracts) raw event export. The strategic question is not 'EDR vs Sysmon' — it's that the EDR alert stream must be exported to your own store, or your detection history belongs to a console you can't query or migrate.",
    keyEvents: ["Behavioral IOA alerts", "Raw process/network/registry export", "Agent health & tamper events", "Containment action logs"],
    keyFields: ["ActionType", "ProcessTree", "SensorVersion", "Ttl", "AlertId", "HostGuid"],
    volume: "Raw export rivals Sysmon+; most teams keep behavioral alerts hot and raw in bulk/cold storage with a retention contract that matches investigations, not dashboards.",
    gotchas: [
      "The vendor's detection update changes your alert volume silently — version-stamp alerts and keep an FP-drift metric",
      "Agent offline ≠ host off: heartbeat gaps are detections (d-log-clear-absence), so collect the health stream like a security source",
      "Alert-only exports leave you unable to hunt — negotiation footnote, not afterthought",
    ],
    enables: ["d-lsass-handle", "minidump writes + handle rights", "d-remote-tool-firstseen"],
    minEffort: "Export alerts + agent-health events to your store with a schema contract test; add a nightly canary that verifies a known-benign hash lands end to end.",
  },
  {
    id: "t-dns",
    name: "DNS (resolver logs + Zeek)",
    surface: "network",
    tier: "core",
    what:
      "The independent witness: every beacon, tunnel and DGA tries DNS before it tries anything else. Per-client views of query name/length/record-type/response codes at your resolvers (or via Zeek dns.log) is the cheapest detection gold after process telemetry.",
    keyEvents: ["Query name/type/response per client", "NXDOMAIN bursts", "Non-standard record types (TXT/NULL/SRV)", "DoH/DoT exits to third-party resolvers"],
    keyFields: ["client", "query", "qtype", "rcode", "ttl", "response_ips"],
    volume: "Surprisingly cheap per event vs its detection value; aggregate to per-client baselines nightly if volume is a problem.",
    gotchas: [
      "Caching hides queries — log at the client edge or accept resolver gaps",
      "DoH to big platforms bypasses the sensor entirely; policy or visibility, pick one honestly",
      "One shared egress = one client per server in baselines — map NAT identity or your per-client stats lie",
    ],
    enables: ["d-dns-tunnel", "d-beacon-periodicity", "d-dga-entropy"],
    minEffort: "Forward Windows DNS server logs or Zeek dns.log to the SIEM hot tier; baseline three enterprise clients immediately by query entropy.",
  },
  {
    id: "t-flow",
    name: "NetFlow / VPC Traffic Mirroring / sFlow",
    surface: "network",
    tier: "extended",
    what:
      "Who-talks-to-whom at volume and interval granularity. No payloads, which is exactly why it survives scale and privacy reviews. The data for lateral-movement matrices, beacon periodicity and egress discovery when packet capture is not an option.",
    keyEvents: ["5-tuples + bytes + packets + flags (per record)", "Inter-arrival patterns (aggregate)", "First-seen destination contacts"],
    keyFields: ["src/dst ip+port", "proto", "packets", "bytes", "start/end", "direction", "AS numbers (enriched)"],
    volume: "Record-level is cheap; sampling (1:1000) kills low-and-slow tells — know which you need per use case before you ship it.",
    gotchas: [
      "Encrypted transport hides content but not rhythm — rhythm is the detection",
      "Cloud 'flow' logs are region- and subnet-scoped; missing a VPC is a blind spot you'll never see in dashboards",
      "Aggregation windows hide jitter — beacon work needs ≤60s windows at least for sensitive segments",
    ],
    enables: ["d-beacon-periodicity", "site-to-site relay matrix", "d-exfil-volume"],
    minEffort: "Ship one segment's flows end-to-end for a week; replay the known-benign baseline as your first canary.",
  },
  {
    id: "t-proxy",
    name: "Web Proxy / TLS (JA3/JA4) + DNS-over-HTTPS tells",
    surface: "network",
    tier: "extended",
    what:
      "Where the estate exits the internet: URL, destination, UA, and on modern stacks a TLS client fingerprint (JA3/JA4) that identifies tooling regardless of destination reputation. Central egress = identity joins; BYOD/VPN chaos = an invisible fleet.",
    keyEvents: ["URL + method + status", "User (SSO-bound proxy logs)", "TLS fingerprint (JA3/JA4) where supported", "CONNECT to unusual ports"],
    keyFields: ["user", "url", "dst_host", "ja3/ja4", "ua", "bytes", "cert fields"],
    volume: "Moderate; prune media/CDN noise with policy, keep anomalies whole.",
    gotchas: [
      "Split tunnels (office VPN + home ISP) move the exit point — pair with VPN/session context or user-joins break",
      "Rooted CAs for inspection are their own risk register — document scope and rotation like any credential",
      "Fingerprints identify tooling, not guilt — joins with rhythm/destination to convict",
    ],
    enables: ["d-beacon-periodicity", "d-exfil-volume", "first-seen destination", "agent tool fingerprint"],
    minEffort: "Bind proxy auth to the identity store (no anonymous proxy), stamp JA4 at the TLS terminator, and alert first-seen destinations per user, per day.",
  },
  {
    id: "t-emailsec",
    name: "Email security + message trace",
    surface: "application",
    tier: "core",
    what:
      "The delivery, verdict and click/report trail of every inbound message, plus journal/archive for the ones that got through. Phishing is the #1 initial access vector in public reporting for a decade; this stream is both detection (callback, click) and the measurement base for the human sensor (report rate).",
    keyEvents: ["Delivery + filter verdict", "URL click events", "User report ('Report Message' button)", "Auth results: SPF/DKIM/DMARC", "Inbox rule creation & mail forwards"],
    keyFields: ["messageID", "sender_domain", "authresults", "urls", "click_user", "report_user", "verdict", "rule_id"],
    volume: "One row per message action — cheap per row, enormous in count; tier by keeping full auth+url metadata, trimming bodies.",
    gotchas: [
      "Click telemetry is privacy land-mines — collect verdict-shaped events, not reading surveillance",
      "Inbox-rule events are crown-jewel persistence telemetry and get turned off in migrations — assert them",
      "Gateway blocks hide the training signal: what got blocked tells users nothing; join block-events + report-events to measure the loop",
    ],
    enables: ["d-auto-delete-rules", "auto-forward mailbox rule", "click × reset correlation"],
    minEffort: "Turn on message trace + the report button, and alert on the trio every IR report asked for too late: new auto-forward, hiding rules, and per-user block-count spikes.",
  },
  {
    id: "t-idp",
    name: "Identity provider sign-in & risk logs (Entra/Okta/Google)",
    surface: "identity",
    tier: "core",
    what:
      "The front door's own audit: sign-ins with device, location, method, risk flags, MFA registration changes, and token events. The two campaigns that define modern intrusion (identity playbooks and OAuth abuse) live here — and this source is free with the tenant, which is why its absence in a SIEM is laziness or licensing confusion, not cost.",
    keyEvents: ["Sign-in + failure (client app, method, device claim)", "MFA registration / method change", "Token issuance & refresh anomalies", "Service principal / app registration + consent", "Risky sign-in & user-risk detections", "Role assignment changes"],
    keyFields: ["userId", "appId", "clientApp", "deviceDetail", "location", "authMethod", "riskLevel", "consentType", "servicePrincipalId"],
    volume: "Tiny compared to endpoint; the highest signal-per-GB source in most estates.",
    gotchas: [
      "Conditional-access exclusions are blind spots with sign-in consequences; test by simulating the exclusion (authorized, synthetic)",
      "Token lifetime outlives password changes — document and measure the revocation-lag risk rather than assuming 'reset = stopped'",
      "Free tiers log less; check license→retention→events mapping before you claim coverage",
    ],
    enables: ["d-identity-change-chain", "d-consent-grant", "d-oauth-bulkexport", "d-legacy-auth"],
    minEffort: "Forward sign-in and audit logs to the SIEM today (they exist already); alert on method-change + reset pairs within 15 minutes.",
  },
  {
    id: "t-ad",
    name: "Active Directory (DCs, DNS, SYSVOL)",
    surface: "identity",
    tier: "core",
    what:
      "The domain's nervous system: authentication (4768/4769/4771), group changes, GP deployments, LDAP query storms, and the SYSVOL/NTDS surfaces that credential-dump dreams are made of. DC telemetry is also your relationship-witness: who authenticated from where, with what protocol and encryption.",
    keyEvents: ["4768/4769/4771 Kerberos events", "4662/4661 directory object access", "LDAP binds + searches (DC netlogon/ldap logs, ETW)", "Group membership changes", "GPO change + SYSVOL writes", "NTDS.dit access attempts"],
    keyFields: ["TargetUserName", "TicketEncryptionType", "Service", "ClientAddress", "SearchFilter", "MemberName"],
    volume: "Mid; the events that matter (Kerberos + changes) are affordable even in giant estates.",
    gotchas: [
      "Most estates collect logons but not LDAP query patterns — recon through legit APIs (BloodHound-class) is nearly invisible without them",
      "DCs are also file servers: SYSVOL write monitoring is where golden-ticket and group-malware persistence lives",
      "Delegation/ACL changes are the sneakiest persistence class — track the DACL audit path or the trail doesn't exist",
    ],
    enables: ["d-kerberoast-burst", "d-recon-storm", "GPO/SYSVOL write anomaly"],
    minEffort: "From every DC: forward Kerberos + change IDs; enable the LDAP-ETW provider on one ring and prove you can see a (controlled) enumeration battery.",
  },
  {
    id: "t-cloudtrail",
    name: "Cloud control plane (CloudTrail + GuardDuty / Azure Activity + Entra / GCP CAI)",
    surface: "cloud",
    tier: "core",
    what:
      "Every API call that changed your cloud: identity, storage, networking, logging itself. The control-plane history is your joined timeline for cloud incidents — and the only way token theft reads as anything other than 'a user'.",
    keyEvents: ["Console/API sign-ins incl. federated roles", "IAM create/attach policies", "Logging config changes (stop/pause/redirect)", "Data events for crown-jewel buckets", "GuardDuty/Detection-class anomaly findings", "Organization policy changes"],
    keyFields: ["eventTime", " eventName", "userIdentity.type/arn", "sourceIPAddress", "userAgent", "errorCode", "requestParameters"],
    volume: "Management events are affordable; data events cost real money — enable per bucket/classifier, not estate-wide.",
    gotchas: [
      "Multi-account/orgs make source-of-truth easy to break: centralize with an ownership register or miss regions entirely",
      "Root account events are rare by definition — alert on every root use, not 'suspicious root use'",
      "CloudTrail is mutable from enough permissions: the CloudTrail-about-CloudTrail guard (org-level config + anomaly on stop-events) is the sensor that watches the sensor",
    ],
    enables: ["d-cloud-logging-tamper", "root create-user burst", "d-imds-theft", "token context anomaly"],
    minEffort: "Org-wide trail to a delegated-admin account + three first rules: root use, console login from new geo, logging stopped/modified.",
  },
  {
    id: "t-k8s",
    name: "Kubernetes audit + container runtime",
    surface: "container",
    tier: "extended",
    what:
      "Who poked the orchestrator: API-server audit events, admission decisions, and (with a runtime sensor) execs, shell-ins, and sidecar anomalies. The API server is your auth log; the runtime is your EDR.",
    keyEvents: ["API verbs on secrets/exec/PWs (create, get, list)", "Authenticated users vs service accounts", "Admission denials (policy engine)", "Container exec & attach", "Privileged container creation", "Image-pull from unregistered registries"],
    keyFields: ["user.username", "sourceIPs", "objectRef", "verb", "responseStatus", "annotations"],
    volume: "Audit levels matter: Metadata baseline, Request/Response only for secrets/exec — the full-log default melts the pipeline.",
    gotchas: [
      "Node-local work (kubelet, containerd logs) is outside the API-server view — pair with runtime events or the sidecar attack is invisible",
      "Log retention in managed offerings: event TTLs are short; export, don't admire the console",
    ],
    enables: ["d-k8s-secret-read", "exec/attach storm"],
    minEffort: "Ship API-server audit (Metadata) + RuntimeClass-aware sensor for exec events; the two rules everyone regrets missing: secret reads and privileged pod creates.",
  },
  {
    id: "t-saas",
    name: "SaaS admin/audit APIs (Salesforce Shield, Workday, Slack, GitHub…)",
    surface: "saas",
    tier: "extended",
    what:
      "The business-data plane: connected-app grants, bulk data exports, admin logins, permission changes — logged by the platforms, ignored by SIEMs. Every documented SaaS-extortion campaign in the casebook was visible in exactly these logs; the victims discovered them via extortion letters.",
    keyEvents: ["App authorization / OAuth grants & scopes", "Bulk export / Data Loader / API-read volume", "Admin login + MFA method", "Permission-set / role changes", "Token creation/revocation events"],
    keyFields: ["actor", "application", "scope", "data volume", "client ip/ASN", "ua", "event_type"],
    volume: "Low-count, high-value — the 'we already own the license' shelf of the cost conversation.",
    gotchas: [
      "Per-SaaS licensing gates (e.g., Shield Event Monitoring) decide retention — treat it as a security budget line, not an upsell surprise",
      "No SSO = no user join: shadow SaaS apps make the identity story non-existent; the inventory is step zero (OSINT lesson material)",
      "Vendor-console-only = post-incident archaeology; centralize by API polling if no native export",
    ],
    enables: ["d-oauth-bulkexport", "first-seen app grant", "token geo anomaly"],
    minEffort: "Enumerate your top-5 business platforms' audit APIs (they all have one), pick the two events each that describe account takeover, and ship one join: new-app-grant × sensitive scope.",
  },
  {
    id: "t-linuxaudit",
    name: "Linux auditd / eBPF sensor",
    surface: "endpoint",
    tier: "core",
    what:
      "Linux estates are where coverage claims go to die: the asymmetry lesson (Windows telemetry mature, Linux optional). auditd execve+identity rules give parent-child visibility; modern eBPF sensors add file/network/process depth with better perf at the price of kernel-matrix complexity.",
    keyEvents: ["execve with parent context", "Identity-changing calls (setuid, usermod)", "Critical file writes (/etc/passwd, ssh keys, ld.so, cron)", "bind/listen on new ports", "Container start inside the host view"],
    keyFields: ["exe", "ppid", "uid/euid", "cmd", "cwd", "comm", "key (rule tag)"],
    volume: "Rule-scoped: tag everything with key= so the SIEM field is meaningful; broad syscall tracing costs disk and CPU.",
    gotchas: [
      "auditd rules can vanish on restart — assert the rule set ships from config mgmt, not muscle memory",
      "eBPF on fleet kernels: map the kernel matrix first or a quiet node subset loses detections at exactly the worst time",
      "SSH-key reads look nothing like Windows: the file-access rules are your EDR equivalent for identity theft",
    ],
    enables: ["d-web-child-shell", "d-ssh-key-access", "cron/systemd writes"],
    minEffort: "Deploy the standard exec+key rule set via config mgmt, forward, and run one canary: cron-edit detection on a web server.",
  },
  {
    id: "t-ot",
    name: "OT/ICS (mirrors, gateways, historian logs)",
    surface: "ot",
    tier: "specialized",
    what:
      "Passive visibility into protocol you must never disrupt: mirrored spans parsed to Modbus/DNP3/S7/OPC-UA events, plus control-network reachability matrices. Passive-first is dogma for good reason — but 'passive' still needs the engineering budget to parse and baseline.",
    keyEvents: ["Function-code anomalies (write where only reads exist)", "Program download events on PLCs", "Unscheduled topology changes (new device talking)", "Protocol on wrong ports / vendors", "Engineering workstation sessions"],
    keyFields: ["src/dst", "protocol", "function code", "register range", "device model/serial", "session start/end"],
    volume: "Industrial protocols are chatty but predictable — baseline volume per asset, alert on deviation from the machine's own history.",
    gotchas: [
      "Asset inventory is the sensor: unknown PLC = unparseable telemetry; the CISA-style asset questions are literally detection prerequisites",
      "IT/OT bridge hosts (HMIs, historians, OP servers) are the pivot — they need the same EDR-class eyes as IT, negotiated with the plant, not sneaked in",
      "Time-series retention: process anomalies live in weeks of history; cost-plan 90+ days for the narrow parsed stream",
    ],
    enables: ["OT write-command anomalies", "bridge-host session tells"],
    minEffort: "Mirror one control segment, parse one protocol, baseline one month: 'writes from non-engineering hosts' becomes your first OT-rule with zero agents.",
  },
  {
    id: "t-agent",
    name: "AI-agent runtime logs (prompts, tool calls, guardrails)",
    surface: "ai-runtime",
    tier: "specialized",
    what:
      "The newest sensor class, and the one every documented agent-compromise case-study in the casebook asked for: what did the agent get told, what tools did it call, with what privilege, and which outputs left. Prompt-injection outcomes don't produce classic IOCs — they produce chains of legitimate-looking API calls with a story in the transcript.",
    keyEvents: ["Session start + instruction source (user vs retrieved content)", "Tool-call decisions (args, destination, volume)", "Guardrail hits/denials", "Memory/context writes", "Human-approval events", "Credential identity used by the agent"],
    keyFields: ["agent_id", "tool", "args_hash", "caller_identity", "data_destination", "decision", "guardrail_id"],
    volume: "Small counts, huge rows (transcripts) — hash/redact bodies, keep the decision chain.",
    gotchas: [
      "Agents run with service credentials humans can't read: the approval trail is the accountability trail",
      "Retention policy for transcripts is a privacy design decision, not a storage one — agree it before the first breach question",
      "Most estates have zero of this logged today; 'we cannot audit what the agent did' is the coverage-score-0 answer, honestly",
    ],
    enables: ["d-agent-toolstorm", "agent destination novelty", "approval-skip patterns"],
    minEffort: "Wrap one high-privilege agent in a logging proxy (or turn on the platform's audit export) and alert on two things: first-time destinations and approval-skips.",
  },
];

export const telemetryById: Record<string, TelemetrySource> = Object.fromEntries(
  telemetrySources.map((t) => [t.id, t]),
);

export const surfaceLabels: Record<string, { label: string; blurb: string }> = {
  endpoint: { label: "Endpoint", blurb: "Windows & Linux process/file/identity behavior" },
  network: { label: "Network", blurb: "The independent witness: DNS, flows, egress" },
  identity: { label: "Identity", blurb: "Where modern lateral movement happens: IdP + directory" },
  cloud: { label: "Cloud", blurb: "Control-plane API history for your tenants" },
  container: { label: "Container", blurb: "Orchestrator and runtime visibility" },
  saas: { label: "SaaS", blurb: "The business-data plane the SIEM forgot" },
  application: { label: "Application", blurb: "Email and app-layer delivery telemetry" },
  ot: { label: "OT / ICS", blurb: "Passive protocol visibility without disruption" },
  "ai-runtime": { label: "AI runtime", blurb: "Agent decisions, tools and approvals" },
};
