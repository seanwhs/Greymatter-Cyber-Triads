export interface ExpansionEntry {
  term: string;
  kind: "detection-pattern" | "response-step" | "hunt-hypothesis";
  summary: string;
  watchFor: string;
  avoid: string;
}

export const expansionEntries: ExpansionEntry[] = [
  { term: "Impossible travel", kind: "detection-pattern", summary: "Two sign-ins for one account from locations too far apart to travel between in the elapsed time.", watchFor: "Sign-in geo plus timestamp; distance over elapsed time exceeds a plausible speed.", avoid: "VPNs, mobile carriers and shared corporate egress create false positives." },
  { term: "Mailbox forwarding rule", kind: "detection-pattern", summary: "A new inbox rule that forwards or deletes mail, often set after a credential compromise.", watchFor: "Rule creation events with external forward targets or delete-and-hide actions.", avoid: "Legitimate assistant and mailing-list rules; allowlist known mailbox owners." },
  { term: "Kerberoasting hunt", kind: "hunt-hypothesis", summary: "Service-ticket requests for service accounts with weak or old passwords, used offline to crack credentials.", watchFor: "Bursts of RC4 ticket requests against service principals from one host.", avoid: "Assuming every ticket request is abuse; baseline normal service traffic first." },
  { term: "Containment checkpoint", kind: "response-step", summary: "A written, verifiable state that proves a host or account is contained before the clock stops.", watchFor: "Isolation confirmed, credentials reset, persistence removed, and the checks recorded.", avoid: "Marking contained when isolation was requested but not confirmed on the endpoint." },
  { term: "Beaconing interval", kind: "hunt-hypothesis", summary: "Regular outbound connections at a near-fixed interval, a common sign of command-and-control.", watchFor: "Low variance in connection gaps over a long window to one destination.", avoid: "Update checks and monitoring agents also beacon; exclude known clients explicitly." },
  { term: "Evidence preservation", kind: "response-step", summary: "Capturing volatile and log evidence before reimaging or clearing a host.", watchFor: "Memory capture, log export and hash records completed before remediation.", avoid: "Reimaging first and discovering the scope later." },
];

export const frontierExpansionEntries: ExpansionEntry[] = [
  { term: "Agent session record", kind: "detection-pattern", summary: "Per-session join of identity, untrusted-input flag, tool-call set and egress set for AI runtimes.", watchFor: "All four fields present and joinable per session; the trifecta boolean is then one query.", avoid: "Relying on the chat window as the log — it is neither complete nor timestamped for correlation." },
  { term: "Mutation-chain correlation", kind: "detection-pattern", summary: "Password reset → MFA re-registration → first-seen device sign-in, correlated per account within a window.", watchFor: "The full sequence inside the window; partial sequences feed a risk score rather than a page.", avoid: "Allowlists without expiry — helpdesk bulk resets drown the rule within a quarter." },
  { term: "Negotiated-group regression", kind: "detection-pattern", summary: "A client that negotiated a post-quantum hybrid reappearing on legacy key exchange on the same path.", watchFor: "Per-service expected-group model joined to handshake telemetry; classify client-initiated vs path-initiated.", avoid: "Alerting before the wave calendar exists — CDN churn produces untraceable noise." },
  { term: "Shadow certificate watch", kind: "hunt-hypothesis", summary: "Certificates issued for your domains by CAs your inventory does not expect, visible in CT logs.", watchFor: "CT issuance joined to your CA inventory; unexpected issuers, key types or validation methods.", avoid: "Treating wildcard and SaaS-vendor issuance as anomalies — maintain the vendor-issuance inventory." },
  { term: "Payload lifecycle (AI incident)", kind: "response-step", summary: "After an agent incident: find every copy of the injected content, delete or mark at the source, and alert on re-arrival.", watchFor: "Retrieval events for the payload pattern after cleanup — the re-infection alarm.", avoid: "Cleaning the session and moving on; the next session that reads the source re-executes the incident." },
  { term: "Degradation decision", kind: "response-step", summary: "The pre-agreed choice between degrading a shared edge service and rotating its credentials during an appliance incident.", watchFor: "Which credentials the appliance holds and who can approve the service loss before the incident.", avoid: "Making the decision at 3am for the first time — the runbook must already contain the lines." },
];

expansionEntries.push(...frontierExpansionEntries);
