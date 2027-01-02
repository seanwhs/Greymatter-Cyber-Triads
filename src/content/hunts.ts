import type { Track } from "./types";

export interface Hunt {
  slug: string;
  track: Track;
  title: string;
  attack: string; // ATT&CK technique id
  tactic: string;
  hypothesis: string;
  dataSources: string[];
  query: string; // pseudo-query, platform-neutral
  baseline: string;
  falsePositives: string[];
  successCriteria: string;
}

export const hunts: Hunt[] = [
  {
    slug: "kerberoasting-rc4-burst",
    track: "purple",
    title: "Kerberoasting via RC4 service-ticket burst",
    attack: "T1558.003",
    tactic: "Credential Access",
    hypothesis: "If an attacker is Kerberoasting, one host will request many RC4 (0x17) service tickets for service accounts in a short window.",
    dataSources: ["Windows Security 4769 (TGS request)", "Encryption type field", "Service name and client address"],
    query: "4769 where TicketEncryptionType == 0x17 and ServiceName not endswith '$' | summarize count() by ClientAddress, bin(5m) | where count_ > 10",
    baseline: "Normal RC4 usage is rare on modern domains; record the per-host RC4 ticket rate for two weeks before alerting.",
    falsePositives: ["Legacy applications pinned to RC4", "Vulnerability scanners enumerating SPNs", "Backup agents with many service accounts"],
    successCriteria: "Fires on a controlled Rubeus/Impacket SPN request in the lab within five minutes, with the requesting host named in the alert."
  },
  {
    slug: "new-inbox-forwarding-rule",
    track: "blue",
    title: "New external inbox forwarding or hide-and-delete rule",
    attack: "T1114.003",
    tactic: "Collection",
    hypothesis: "A compromised mailbox owner will create an inbox rule that forwards to an external address or deletes mail matching security keywords.",
    dataSources: ["Mailbox audit: New-InboxRule / Set-InboxRule", "ForwardTo, RedirectTo, DeleteMessage parameters", "Sign-in session IP"],
    query: "MailboxAudit where Operation in ('New-InboxRule','Set-InboxRule') and (ForwardTo has external or DeleteMessage == true) | project User, RuleName, Parameters, ClientIP",
    baseline: "Maintain an allowlist of known assistant and list-owner rules; review the list quarterly.",
    falsePositives: ["Executive assistants with delegated rules", "Mailing-list rules", "Helpdesk-approved migrations"],
    successCriteria: "Any external forward or hide-and-delete rule opens a ticket that names the mailbox, the rule text and the sign-in IP within fifteen minutes."
  },
  {
    slug: "impossible-travel-signin",
    track: "blue",
    title: "Impossible travel between sign-ins",
    attack: "T1078",
    tactic: "Initial Access / Persistence",
    hypothesis: "Two successful sign-ins to one account from locations too far apart for the elapsed time indicate a shared or stolen credential.",
    dataSources: ["Entra / IdP sign-in logs with geo and timestamp", "Session ID", "Client application"],
    query: "SignIns where ResultType == 0 | sort by User, Time | compute km = geodistance(prev_loc, loc), hours = (Time - prev_time) | where km / hours > 900",
    baseline: "Build a per-user home-region profile; treat VPN and corporate egress as known locations.",
    falsePositives: ["VPN exit nodes", "Mobile carrier IP changes", "Travel with delayed token refresh"],
    successCriteria: "A synthetic sign-in from a distant region in the lab fires within one sign-in event; the alert shows both locations and the time gap."
  },
  {
    slug: "lsass-access-non-system",
    track: "purple",
    title: "Non-system process reading LSASS memory",
    attack: "T1003.001",
    tactic: "Credential Access",
    hypothesis: "An unexpected process opening a handle to lsass.exe with memory-read rights is credential dumping.",
    dataSources: ["Sysmon Event ID 10 (ProcessAccess)", "GrantedAccess mask", "SourceImage and TargetImage"],
    query: "Sysmon10 where TargetImage endswith 'lsass.exe' and GrantedAccess has_any ('0x1010','0x1410','0x1fffff') and SourceImage !in (allowlist) | summarize by SourceImage, Computer",
    baseline: "Enumerate the EDR and security-agent images that legitimately open LSASS and allowlist by signed path and hash.",
    falsePositives: ["Endpoint protection agents", "Approved credential-management tools", "Crash-dump tooling"],
    successCriteria: "A controlled procdump of LSASS in the lab is caught and names the source image and its parent process."
  },
  {
    slug: "scheduled-task-from-user-temp",
    track: "blue",
    title: "Scheduled task created to run from a user-writable path",
    attack: "T1053.005",
    tactic: "Persistence",
    hypothesis: "A scheduled task whose action runs from a user-writable directory is a persistence attempt.",
    dataSources: ["Security 4698 (task created)", "Task action path", "Creating account"],
    query: "4698 where TaskContent has_any ('\\AppData\\','\\Temp\\','\\Users\\Public\\') | project Computer, SubjectUserName, TaskName, TaskContent",
    baseline: "Inventory software that legitimately registers tasks from user paths and allowlist by publisher.",
    falsePositives: ["Per-user updaters", "Developer tooling", "Portable apps"],
    successCriteria: "The lab persistence test raises an alert with the task name, the action path and the creating account."
  },
  {
    slug: "dns-beaconing-interval",
    track: "purple",
    title: "Periodic DNS beaconing to a rare domain",
    attack: "T1071.004",
    tactic: "Command and Control",
    hypothesis: "Queries to a rarely seen domain at a near-fixed interval suggest DNS-based command-and-control.",
    dataSources: ["DNS query logs with timestamp and client", "Domain first-seen age", "Response size"],
    query: "DNSQuery where domain_age_days < 30 | summarize times=make_list(ts) by client, domain | compute stddev(diff(times)) / mean(diff(times)) < 0.1 and count() > 20",
    baseline: "Compute the coefficient of variation of query intervals for each client-domain pair over two weeks.",
    falsePositives: ["Health checks and monitoring agents", "Time sync", "Software update checks"],
    successCriteria: "A simulated beacon with jitter below ten percent fires; a jittered benign poller does not."
  },
  {
    slug: "mass-file-rename-ransomware",
    track: "blue",
    title: "Mass file rename with shared extension",
    attack: "T1486",
    tactic: "Impact",
    hypothesis: "Hundreds of file renames to one new extension in minutes from one process indicate encryption in progress.",
    dataSources: ["File system audit or EDR file events", "Rename target extension", "Writing process"],
    query: "FileEvent where Action == 'rename' | summarize renames=count(), exts=distinct(new_ext) by Process, Computer, bin(2m) | where renames > 200 and exts == 1",
    baseline: "Measure normal rename bursts on build servers and sync clients; set thresholds per host role.",
    falsePositives: ["Build output renames", "Backup restores", "Sync client bulk operations"],
    successCriteria: "A canary folder encryption test triggers isolation within the containment checkpoint target."
  },
  {
    slug: "cloud-role-assumption-new-principal",
    track: "purple",
    title: "Cloud role assumed by a principal never seen before",
    attack: "T1078.004",
    tactic: "Privilege Escalation",
    hypothesis: "A cloud role assumed by an identity with no prior history on that role is an escalation or lateral move.",
    dataSources: ["Cloud audit: AssumeRole events", "Principal ID", "Source IP and user agent"],
    query: "CloudAudit where Action == 'AssumeRole' | join (baseline = first_seen(principal, role)) | where is_new_pair == true and RoleRisk == 'high'",
    baseline: "Store the first-seen principal-to-role pairs for thirty days before enabling the alert.",
    falsePositives: ["New CI pipeline roles", "Onboarding of contractors", "Break-glass drills"],
    successCriteria: "Assuming a high-privilege role from a new principal in the lab raises an alert naming both identities."
  },
  {
    slug: "powershell-encoded-download",
    track: "blue",
    title: "Encoded PowerShell that downloads and executes",
    attack: "T1059.001",
    tactic: "Execution",
    hypothesis: "Encoded PowerShell command lines that fetch remote content are a common first-stage execution pattern.",
    dataSources: ["Script block logging 4104", "Process command line", "Parent process"],
    query: "4104 where ScriptBlockText has_any ('-enc','FromBase64String','IEX','DownloadString') | summarize count() by Computer, ParentImage",
    baseline: "Script block logging coverage must be confirmed per host before this hunt is trusted.",
    falsePositives: ["Software deployment tools", "Admin scripts using encoded commands", "Endpoint management agents"],
    successCriteria: "An atomic encoded download test in the lab is captured with the decoded command and the parent process."
  },
  {
    slug: "vpn-login-off-hours-admin",
    track: "blue",
    title: "Privileged VPN login outside approved hours",
    attack: "T1133",
    tactic: "Initial Access",
    hypothesis: "Privileged accounts connecting over VPN outside their change windows may indicate a stolen or abused credential.",
    dataSources: ["VPN gateway logs", "Privileged group membership", "Change calendar"],
    query: "VpnLogin where user in (privileged_group) and hour(Time) not in (approved_window) | project User, Time, SourceIP",
    baseline: "Export the change calendar and match on-call rotations before tuning the window.",
    falsePositives: ["On-call responders", "Follow-the-sun teams", "Incident response work"],
    successCriteria: "A test login at an unapproved hour raises an alert that the on-call roster can clear in one step."
  }
];
