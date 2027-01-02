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
