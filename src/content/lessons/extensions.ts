import type { Lesson } from "../types";

export const extensionLessons: Lesson[] = [
  {
    slug: "r-opsec-ledger",
    track: "red",
    stage: 4,
    title: "OPSEC ledger: what your operation leaves behind",
    tagline: "Every action writes a record somewhere. A professional tracks those records as carefully as the objective.",
    minutes: 25,
    objectives: [
      "Enumerate the artifacts an emulation leaves across endpoint, identity, network and cloud",
      "Separate necessary evidence from accidental noise in an operation log",
      "Write an OPSEC ledger that lets blue verify every action",
    ],
    sections: [
      {
        h: "Why an operator keeps a ledger",
        p: [
          "An emulation that cannot be reconstructed is a story, not a measurement. The ledger is the artifact that turns your actions into something blue can check: a UTC-stamped record of each step, the technique it exercised, the host or identity touched, and the sensor you expected to see it. Without it, a blue team that finds nothing cannot tell whether detection failed or the action never happened.",
          "The ledger is also your safety record. If an action goes wider than the rules of engagement allow, the ledger shows when it happened and how to roll it back. Keep it in the engagement system of record, not in your notes app.",
        ],
        table: {
          head: ["Ledger field", "Why it exists"],
          rows: [
            ["UTC timestamp", "Lets blue join your actions to their telemetry"],
            ["ATT&CK technique id", "Lets scoring and coverage maps attribute the action"],
            ["Target host / identity", "Lets blue scope the sensor check"],
            ["Expected sensor", "Turns a miss into a measured gap, not a mystery"],
            ["Rollback step", "Proves the environment was returned to baseline"],
          ],
        },
      },
      {
        h: "Necessary evidence versus accidental noise",
        p: [
          "Not every artifact is a lesson. A service installed for the emulation is necessary evidence because blue is meant to see it. A stray scan that hit a host outside scope is accidental noise, and it must be reported as an incident of your own. Sorting the two is a discipline: if an artifact is not in the plan, it is noise until you document why it exists.",
          "Common accidental noise includes tool default user agents that leak your operator identity, broad queries that lock accounts, and temporary files left in world-readable paths. Each one is a finding for the report, and each one can trip a real incident response if nobody tells blue.",
        ],
        bullets: [
          "Planned artifact: in the plan, in the ledger, expected by a named sensor",
          "Accidental noise: outside the plan, reported as your own finding",
          "Never let accidental noise reach a live incident queue unannounced",
        ],
      },
      {
        h: "The deconfliction link",
        p: [
          "The ledger is what makes deconfliction work in practice. When blue asks whether activity at 14:07 UTC was you, you answer from the ledger in seconds. Without it, the defender's only safe choice is to assume a real intrusion, and your engagement becomes their incident.",
        ],
      },
    ],
    keyPoints: [
      "An unrecorded action cannot be verified, scored, or rolled back",
      "Separate planned artifacts from accidental noise, and report the noise yourself",
      "The ledger is the deconfliction tool: answer blue's questions from it in seconds",
    ],
    attack: {
      tactic: "Defense Evasion",
      techniques: [["T1070", "Indicator Removal"]],
    },
    cross: {
      red: "Keep the ledger as you go, never reconstruct it afterwards from memory.",
      blue: "A ledger gives you ground truth for tuning: every planned action has an expected sensor to check.",
      purple: "Purple joins the ledger to the telemetry timeline; a missing ledger entry is the first thing the review flags.",
    },
    lab: {
      title: "Write the ledger for a tabletop action",
      brief: "For a three-step tabletop emulation (recon, credential access, lateral movement), write the ledger with every required field.",
      steps: [
        "List the three actions with a UTC start time each",
        "Assign one ATT&CK technique id and one expected sensor to each",
        "Write the rollback step for each action",
        "Name one accidental-noise scenario and how you would report it",
      ],
      artifact: "A three-row OPSEC ledger with an accidental-noise note",
      rubric: [
        "Every action has a UTC time, technique id, expected sensor and rollback",
        "Noise is separated from planned artifacts with a reason",
        "The ledger could answer a deconfliction question in under a minute",
      ],
    },
    related: ["r-ethics", "p-model"],
  },
  {
    slug: "b-alert-fatigue",
    track: "blue",
    stage: 5,
    title: "Alert fatigue: the economics of a noisy queue",
    tagline: "Too many alerts is not a volume problem. It is a decision problem that the queue cannot absorb.",
    minutes: 25,
    objectives: [
      "Explain how false-positive rate and volume combine into analyst workload",
      "Calculate queue load from alert rate, triage time and analyst capacity",
      "Choose between suppression, tuning and retirement for a noisy rule",
    ],
    sections: [
      {
        h: "The arithmetic of noise",
        p: [
          "Take a rule that fires 400 times a day with a 98 percent false-positive rate. That is 392 wasted investigations a day. At 12 minutes each, that is about 78 analyst hours, roughly ten full-time analysts, spent confirming nothing. The rule is not a detection; it is a staffing decision that nobody approved.",
          "Fatigue is the second-order effect. When most alerts are noise, analysts learn to close them quickly, and the one real alert in the pile gets the same fast close. The queue looks busy while the real signal is buried.",
        ],
        table: {
          head: ["Daily alerts", "False-positive rate", "Wasted minutes (at 12 min each)"],
          rows: [
            ["50", "90%", "540"],
            ["400", "98%", "4,704"],
            ["400", "60%", "2,880"],
          ],
        },
      },
      {
        h: "Suppress, tune or retire",
        p: [
          "Three levers exist, and they are not interchangeable. Suppression hides the noise without changing the rule: it is fast, and it is dangerous because the hidden events stop being visible to hunters too. Tuning narrows the logic to the malicious variant, which keeps the evidence and costs engineering time. Retirement removes a rule whose threat model no longer matches the estate.",
          "Choose by cause. A rule that fires on a known-good admin tool needs an allowlist with an owner and an expiry date. A rule written for a technique your estate no longer uses should be retired, with the reason written in the rule history.",
        ],
        bullets: [
          "Suppress only with an expiry date and a named owner",
          "Tune when the malicious variant is identifiable in the fields",
          "Retire when the threat model no longer matches the estate",
        ],
      },
      {
        h: "Measure before you cut",
        p: [
          "Every change should be measured against the false-positive rate before and after, using a fixed window. A rule change that drops volume by 80 percent but also drops true positives to zero is a failure that looks like a win on the dashboard.",
        ],
      },
    ],
    keyPoints: [
      "Alert volume times false-positive rate sets the real analyst workload",
      "Suppression, tuning and retirement are different levers; pick by cause",
      "Measure true positives as well as volume before and after every change",
    ],
    cross: {
      blue: "Track the wasted-minutes figure per rule; it is the number that earns tuning time.",
      red: "Noisy rules are where a quiet operation hides; a tuned rule that missed your variant is the finding you want.",
      purple: "Use fixed-window measurements so a tuning change is a comparison, not an opinion.",
    },
    lab: {
      title: "Rank your noisy rules",
      brief: "Given a table of five rules with daily volume and true-positive counts, rank them by wasted analyst time and recommend one lever each.",
      steps: [
        "Compute false-positive rate and wasted minutes for each rule at 12 minutes per alert",
        "Rank the rules by wasted minutes",
        "Pick suppress, tune or retire for the top two, with a reason",
        "State the true-positive count you must still see after the change",
      ],
      artifact: "A ranked noise table with a lever and a keep-condition per rule",
      rubric: [
        "Arithmetic is shown, not estimated",
        "Each lever matches a stated cause",
        "Every change names the true positives it must keep",
      ],
    },
    related: ["b-triage", "b-metrics"],
  },
  {
    slug: "p-hypothesis-library",
    track: "purple",
    stage: 2,
    title: "The hypothesis library: writing hunts you can retest",
    tagline: "A hunt that cannot be written down cannot be repeated, scored, or handed to the next analyst.",
    minutes: 25,
    objectives: [
      "Write a hunt hypothesis as a testable statement with a named data source",
      "Separate a hypothesis from a query and a finding",
      "Store hunts so they can be re-run on a schedule and scored over time",
    ],
    sections: [
      {
        h: "A hypothesis is a claim that can fail",
        p: [
          "Weak hunts start with a search term. Strong hunts start with a claim: 'Service accounts in finance authenticate only from their assigned subnet, so a successful logon from elsewhere is a lead.' The claim names the population, the expected behavior and the data that would show a violation. If the data cannot show a violation, the hunt is a browse, not a test.",
          "Write the claim first, the query second, and the finding last. Keeping the three separate is what lets another analyst re-run the hunt and reach the same answer.",
        ],
      },
      {
        h: "The library entry",
        p: [
          "Each hunt becomes a library entry with a stable id, the hypothesis, the data source and fields, the query logic in plain words, the expected false-positive families, and the last run date with its result. A hunt that has been run and found nothing is still valuable: it is a documented absence with a date on it.",
        ],
        table: {
          head: ["Field", "Example"],
          rows: [
            ["Hypothesis", "Finance service accounts log on only from their subnet"],
            ["Data source", "Identity sign-in logs, fields: account, source IP, subnet map"],
            ["Expected noise", "New subnet during a migration window"],
            ["Last run", "2027-01-02: 0 violations in 30 days"],
          ],
        },
      },
      {
        h: "Scheduling and scoring",
        p: [
          "A library that is not re-run decays. Schedule the hunts that have produced leads before, and record each run's result so you can see which hypotheses keep paying out. A hunt that has returned nothing for a year is a candidate for a detection rule, since its logic is now stable enough to automate.",
        ],
      },
    ],
    keyPoints: [
      "Write the claim before the query, and the query before the finding",
      "A hunt that finds nothing is a documented absence, not a failure",
      "Re-run scheduled hunts and record results so they can be scored over time",
    ],
    cross: {
      purple: "The library is the bridge from one-off hunting to a repeatable program.",
      blue: "Hunts that stay stable for a year are detection candidates; promote them with their history attached.",
      red: "Your emulation plan is a ready source of hypotheses: each planned technique implies a claim about what should be visible.",
    },
    lab: {
      title: "Write three library entries",
      brief: "Write three hunt hypotheses from the lab range, each with a data source, expected noise and a last-run note.",
      steps: [
        "Write each hypothesis as a claim that names a population and an expected behavior",
        "Name the data source and the exact fields the claim depends on",
        "List the expected false-positive family for each",
        "Mark which one you would promote to a detection rule first and why",
      ],
      artifact: "Three library entries and one promotion decision",
      rubric: [
        "Each hypothesis can be shown false by the named data",
        "Fields named, not described vaguely",
        "The promotion decision cites run history",
      ],
    },
    related: ["p-hunting", "p-loop"],
  },
];
