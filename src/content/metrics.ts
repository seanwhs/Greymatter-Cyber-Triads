export interface MetricDef {
  name: string;
  formula: string;
  why: string;
  pitfall: string;
}

export const metrics: MetricDef[] = [
  { name: "MTTD (mean time to detect)", formula: "mean(detected_at - first_malicious_event_at)", why: "Shows how long an intruder operates unseen.", pitfall: "First-event timestamps are often only known after the investigation." },
  { name: "MTTR (mean time to respond)", formula: "mean(contained_at - detected_at)", why: "Measures how fast the response loop closes.", pitfall: "Define 'contained' in writing or the number means nothing." },
  { name: "ATT&CK coverage", formula: "techniques_with_a_tested_detection / techniques_in_scope", why: "A number blue and purple can both defend.", pitfall: "A rule that was never tested against an atomic test does not count." },
  { name: "Triage queue load", formula: "alerts_per_day / analyst_hours_per_day", why: "Predicts when the queue starts to drown.", pitfall: "Ignore duplicates and it looks far healthier than it is." },
];
