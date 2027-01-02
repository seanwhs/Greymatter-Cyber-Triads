import type { Track } from "./types";

export interface StageDef {
  id: number;
  key: string;
  name: string;
  blurb: string;
  belt: number; // lessons completed in this track to earn the stage belt
}

export interface TrackDef {
  id: Track;
  name: string;
  codename: string;
  color: string; // hex
  accent: string; // tailwind class fragment
  icon: string;
  blurb: string;
  promise: string;
  stages: StageDef[];
}

export const tracks: TrackDef[] = [
  {
    id: "red",
    name: "Red Track",
    codename: "Offense & Emulation",
    color: "#ef4444",
    accent: "red",
    icon: "crosshair",
    blurb:
      "Adversary emulation tradecraft: plan and run authorized operations that reproduce real attacker objectives, and leave behind evidence a defender can measure.",
    promise:
      "You will plan engagements from threat intelligence, operate through a full attack chain conceptually, and produce reports that a blue team can act on.",
    stages: [
      { id: 0, key: "foundations", name: "Foundations", blurb: "The emulation lifecycle, ATT&CK as a language, and the law you must never break.", belt: 3 },
      { id: 1, key: "recon-access", name: "Recon & Access", blurb: "OSINT, active enumeration and the mechanics of first contact.", belt: 6 },
      { id: 2, key: "foothold", name: "Foothold & Movement", blurb: "Execution, credentials, and moving through a network like a real operator.", belt: 9 },
      { id: 3, key: "objectives", name: "Cloud & Objectives", blurb: "Cloud identity, persistence anatomy, and reaching the actual objective.", belt: 12 },
      { id: 4, key: "stealth", name: "Stealth & Sensors", blurb: "Stealth tradecraft, the impairment line, and seeing through the sensor stack.", belt: 15 },
      { id: 5, key: "evidence", name: "Evidence & the Bridge", blurb: "Proving what you did, reporting it, and handing findings to blue and purple.", belt: 18 },
    ],
  },
  {
    id: "blue",
    name: "Blue Track",
    codename: "Defense & Response",
    color: "#3b82f6",
    accent: "blue",
    icon: "shield",
    blurb:
      "Defense engineering: build the telemetry, detections and response muscle that turns raw events into decisions in minutes, not days.",
    promise:
      "You will run a SOC loop end to end: collect the right telemetry, write detections that survive contact, triage under pressure, and contain a live incident.",
    stages: [
      { id: 0, key: "foundations", name: "Defender's Foundations", blurb: "The defender's loop, adversary thinking, and mapping telemetry to ATT&CK.", belt: 3 },
      { id: 1, key: "telemetry", name: "Telemetry & Pipelines", blurb: "Endpoint and platform logging that survives scale, cost and parsing drift.", belt: 6 },
      { id: 2, key: "network-identity", name: "Network & Identity", blurb: "Network protocols, email defense, and the cloud audit trail.", belt: 9 },
      { id: 3, key: "detection", name: "Detection Engineering", blurb: "Sigma, detection-as-code, and signatures that resist evasion.", belt: 12 },
      { id: 4, key: "forensics-ir", name: "Forensics & Response", blurb: "Memory and disk forensics, then containment that actually stops bleeding.", belt: 15 },
      { id: 5, key: "operations", name: "Operations & Growth", blurb: "Triage queue math, SOAR boundaries, and metrics that drive maturity.", belt: 18 },
    ],
  },
  {
    id: "purple",
    name: "Purple Track",
    codename: "Hunting & the Feedback Loop",
    color: "#a855f7",
    accent: "purple",
    icon: "loop",
    blurb:
      "The connective tissue: hypothesis-driven hunting, safe attack simulation, coverage scoring, and the closed loop that turns every engagement into a durable control.",
    promise:
      "You will run the full loop — hypothesize, simulate, inspect, engineer, retest — and prove coverage with numbers instead of vibes.",
    stages: [
      { id: 0, key: "model", name: "The Purple Model", blurb: "The triad contract, the closed feedback loop, and coverage as a number.", belt: 3 },
      { id: 1, key: "telemetry-coverage", name: "Telemetry Coverage", blurb: "Endpoint, network and cloud coverage — and the blind spots between them.", belt: 6 },
      { id: 2, key: "hunts", name: "Structured Hunts", blurb: "PEAK, baselines, and sweeps that pivot from one event to a campaign.", belt: 9 },
      { id: 3, key: "simulation", name: "Safe Simulation", blurb: "Atomic tests, variant analysis, and the themes that matter most.", belt: 12 },
      { id: 4, key: "engineering", name: "Engineering & Retest", blurb: "Rules plus runbooks, root-cause gap analysis, and tuning for precision.", belt: 15 },
      { id: 5, key: "program", name: "Program & Growth", blurb: "Exercises, heatmaps, and a program that outlives individual heroes.", belt: 18 },
    ],
  },
];

export const trackById = Object.fromEntries(tracks.map((t) => [t.id, t])) as Record<Track, TrackDef>;

export const xpValues = { lesson: 15, quiz: 10, kata: 25 } as const;

export const levels: { name: string; min: number }[] = [
  { name: "Trace", min: 0 },
  { name: "Signal", min: 250 },
  { name: "Sentinel", min: 700 },
  { name: "Operator", min: 1250 },
  { name: "Huntmaster", min: 1850 },
  { name: "Triad Master", min: 2350 },
];

export function levelFor(xp: number): { name: string; min: number; next: number | null; pct: number } {
  let idx = 0;
  for (let i = 0; i < levels.length; i++) if (xp >= levels[i].min) idx = i;
  const next = idx + 1 < levels.length ? levels[idx + 1].min : null;
  const span = next === null ? 1 : next - levels[idx].min;
  const pct = next === null ? 100 : Math.min(100, Math.round(((xp - levels[idx].min) / span) * 100));
  return { name: levels[idx].name, min: levels[idx].min, next, pct };
}
