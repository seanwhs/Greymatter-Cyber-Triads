import type { Lesson } from "../types";

export const huntLessons: Lesson[] = [
  {
    slug: "hunt-hypothesis-design",
    track: "purple",
    stage: 2,
    title: "Writing a hunt hypothesis that can fail",
    tagline: "A hunt without a falsifiable hypothesis is just browsing logs.",
    minutes: 20,
    objectives: [
      "Write a hypothesis that names the actor behaviour, the data and the expected signal.",
      "Define the baseline and false positives before running any query.",
      "Decide in advance what result would prove the hypothesis wrong."
    ],
    sections: [
      { h: "Why hypotheses come first", p: ["A hunt starts from a behaviour you expect an intruder to perform, not from an alert feed. Writing the hypothesis first forces you to say what a positive and a negative result look like, so the hunt can fail."] },
      { h: "The four parts", p: ["Every hypothesis has four parts: the behaviour, the data source, the expected signal and the disproof condition."], bullets: ["Behaviour: what the intruder does, in ATT&CK terms.", "Data: the specific log source and fields you will query.", "Signal: the pattern that would appear if the hypothesis holds.", "Disproof: the result that ends the hunt as negative."] },
      { h: "Baseline before threshold", p: ["A threshold means nothing without a baseline. Measure normal behaviour for two weeks per host role or identity, then set the threshold against that measured normal, not a number you guessed."] }
    ],
    keyPoints: ["A hypothesis that cannot fail is a wish.", "Baseline first, threshold second.", "Write the disproof condition before running the query."],
    attack: { tactic: "Multiple", techniques: [["T1558.003", "Kerberoasting"], ["T1071.004", "DNS"]] },
    cross: { red: "Plan the behaviour you will perform so blue can test it.", blue: "Turn the hypothesis into a rule only after a baseline exists.", purple: "The hypothesis is the shared contract between the two sides." },
    lab: { title: "Write one hypothesis card", brief: "Pick one hunt from the Threat Hunts page and complete a card with all four parts.", steps: ["Choose a hunt from /hunts.", "Write behaviour, data, signal and disproof.", "Record the baseline you would need."], artifact: "A completed four-part hypothesis card.", rubric: ["All four parts present", "Disproof is specific and testable", "Baseline period and false positives named"] },
    related: ["kerberoasting-rc4-burst"]
  },
  {
    slug: "hunt-credential-access",
    track: "purple",
    stage: 3,
    title: "Hunting credential access on Windows",
    tagline: "LSASS, Kerberos and the telemetry you need to see them.",
    minutes: 25,
    objectives: [
      "Explain why LSASS access and Kerberoasting leave different traces.",
      "Name the event IDs and fields you need for each hunt.",
      "Separate legitimate security tooling from real credential theft."
    ],
    sections: [
      { h: "Two common paths", p: ["Dumping LSASS memory and requesting RC4 service tickets both steal credentials, but they leave different evidence. Sysmon event 10 shows process access to LSASS; Security event 4769 shows service-ticket requests."] },
      { h: "Separating signal from tooling", p: ["Endpoint protection agents legitimately open LSASS. Allowlist them by signed path and hash, and re-test the allowlist after every agent update."], bullets: ["Sysmon 10 with GrantedAccess masks for memory read.", "Security 4769 with encryption type 0x17 for RC4 tickets.", "Script block logging 4104 to see the decoded command."] }
    ],
    keyPoints: ["LSASS access and RC4 ticket bursts need different data sources.", "Allowlist security agents by signed path and hash.", "Test every hunt with a controlled atomic action in the lab."],
    attack: { tactic: "Credential Access", techniques: [["T1003.001", "LSASS Memory"], ["T1558.003", "Kerberoasting"]] },
    cross: { red: "Run a controlled credential test and log the exact action.", blue: "Write the rule and allowlist only after the lab test fires.", purple: "Compare the two signals to confirm both are visible." },
    lab: { title: "Prove two credential hunts fire", brief: "In a lab domain, run a benign LSASS access and a service-ticket request, then confirm the hunts catch both.", steps: ["Run the controlled action.", "Query the event IDs.", "Record what fired and what did not."], artifact: "A hunt result table with both hunts marked fired or missed.", rubric: ["Both actions logged", "Allowlist documented", "Misses explained"] },
    related: ["lsass-access-non-system", "kerberoasting-rc4-burst"]
  },
  {
    slug: "hunt-cloud-identity",
    track: "blue",
    stage: 3,
    title: "Hunting in cloud identity and email",
    tagline: "Sign-ins, role assumptions and mailbox rules are where modern intrusions live.",
    minutes: 25,
    objectives: [
      "Explain impossible travel and its false positives.",
      "Recognise the mailbox rule patterns that hide attacker activity.",
      "Describe a first-seen baseline for role assumption."
    ],
    sections: [
      { h: "Sign-ins are the new perimeter", p: ["A valid credential used from a distant location is often the first sign of compromise. Impossible travel catches it, but VPN exits and carrier changes create false positives that must be allowlisted."] },
      { h: "Mailbox persistence", p: ["An attacker who reads mail will often add a forwarding or hide-and-delete rule so the owner does not notice. Alert on external forwards and delete actions, and keep an allowlist of legitimate assistant and list rules."] },
      { h: "Role assumption", p: ["Cloud role assumption by a principal with no history on that role is a strong lateral-movement signal. Store first-seen principal-to-role pairs for thirty days before you trust the alert."] }
    ],
    keyPoints: ["Impossible travel needs a VPN and carrier allowlist.", "External forwards and hide-and-delete rules are the high-value mailbox signals.", "First-seen baselines make role-assumption alerts usable."],
    attack: { tactic: "Initial Access / Collection", techniques: [["T1078", "Valid Accounts"], ["T1114.003", "Email Forwarding Rule"], ["T1078.004", "Cloud Accounts"]] },
    cross: { red: "Test whether a forwarding rule is caught without causing user harm.", blue: "Tune the impossible-travel threshold against your real sign-in baseline.", purple: "Confirm the mailbox and sign-in alerts fire together on one test account." },
    lab: { title: "Trigger and tune one identity alert", brief: "Create a test mailbox rule and a distant sign-in in a lab tenant, then tune the alert until only the test fires.", steps: ["Create the rule and sign in from a distant location.", "Check both alerts fire.", "Add allowlist entries for known legitimate sources."], artifact: "A tuned alert configuration and a before/after false-positive count.", rubric: ["Both alerts fire on the test", "Allowlist justified", "False-positive count recorded"] },
    related: ["new-inbox-forwarding-rule", "impossible-travel-signin", "cloud-role-assumption-new-principal"]
  }
];
