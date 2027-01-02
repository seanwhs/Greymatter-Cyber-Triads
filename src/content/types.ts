export type Track = "red" | "blue" | "purple";

export interface LessonSection {
  h: string;
  p: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface AttackRef {
  tactic: string;
  techniques: [string, string][];
}

export interface Lesson {
  slug: string;
  track: Track;
  stage: number;
  title: string;
  tagline: string;
  minutes: number;
  objectives: string[];
  sections: LessonSection[];
  keyPoints: string[];
  attack?: AttackRef;
  /** Cross-triad views — at least two of the three sides must be present. */
  cross: Partial<Record<Track, string>>;
  lab: {
    title: string;
    brief: string;
    steps: string[];
    artifact: string;
    rubric: string[];
  };
  related: string[];
}

export interface QuizQ {
  topic: string; // lesson slug, or "arena"
  q: string;
  o: string[];
  a: number; // index of correct option
  w: string; // why
}

export interface DuelCard {
  scene: string;
  moves: { who: Track; text: string }[];
  best: number;
  why: string;
}

export interface SignalCase {
  line: string;
  verdict: "suspicious" | "benign";
  why: string;
}

export interface ChainCase {
  name: string;
  steps: [string, string][]; // ATT&CK id + short label, in correct order
  note: string;
}

export interface GolfHole {
  scene: string;
  options: { code: string; why: string }[];
  best: number;
}

export interface AttributorCard {
  cluster: string; // observed behavior cluster, written like an intel summary fragment
  options: { id: string; label: string }[]; // intel profile ids + display names
  best: number;
  why: string;
}

export interface BudgetScenario {
  scene: string;
  budget: string;
  options: { plan: string; why: string }[];
  best: number;
  why: string;
}

export interface TrifectaCase {
  line: string; // an agent session summary line, written like telemetry
  verdict: "allow" | "flag" | "block";
  why: string;
}

export interface MigrationScenario {
  scene: string;
  horizon: string;
  options: { plan: string; why: string }[];
  best: number;
  why: string;
}

export interface AttackTactic {
  id: string;
  name: string;
  blurb: string;
  techniques: [string, string, string][]; // id, name, telemetry note
}

export interface GlossaryTerm {
  term: string;
  def: string;
}

export interface CaseEntry {
  year: number;
  name: string;
  actor?: string;
  summary: string;
  attack: string[];
  triad: { red: string; blue: string; purple: string };
  reporting: string[];
}

export interface Kata {
  slug: string;
  track: Track;
  title: string;
  scenario: string;
  skills: string[];
  deliverables: { id: string; label: string }[];
  coverage: string;
}

export interface PathStep {
  ref: string; // lesson slug
  why: string;
}

export interface RolePath {
  slug: string;
  name: string;
  blurb: string;
  audience: string;
  steps: PathStep[];
  milestone: string;
}

export interface BadgeDef {
  id: string;
  name: string;
  how: string;
}

/* ---- Intel library ---- */

export type IntelMotive = "espionage" | "financial" | "disruption" | "mixed";
export type IntelSurface =
  | "identity"
  | "email"
  | "edge-network"
  | "cloud-saas"
  | "supply-chain"
  | "endpoint"
  | "ot-ics"
  | "payments"
  | "voice-helpdesk";

export interface IntelProfile {
  id: string; // slug
  name: string;
  aka: string[];
  origin: string;
  motive: IntelMotive;
  active: string; // human readable, e.g. "2013 — present"
  sectors: string[];
  surfaces: IntelSurface[];
  summary: string; // 3–4 sentences: who they are, what they want, how they behave
  tradecraft: { phase: string; detail: string }[]; // 5–6 steps, the documented chain
  detectionNotes: string[]; // what catches them; each ties to real telemetry
  emulationPlan: string[]; // safe, authorized ways to rehearse their play
  drillValue: string; // the one-line reason this profile matters
  lessons: string[]; // lesson slugs for practice
  caseLinks: string[]; // casebook entry names
  sources: string[]; // public reporting backing the profile
}

/* ---- Detection recipes ---- */

export interface DetectionRecipe {
  id: string; // slug
  name: string;
  hypothesis: string; // the detection question, one sentence
  tactic: string; // ATT&CK tactic label (current version)
  techniques: string[]; // "T1059.001" style ids
  sources: string[]; // telemetry source ids
  logic: string[]; // 3–6 steps, prose pseudocode
  joins: string; // the field-level join that makes it work
  pitfalls: string; // where naive versions fail
  fpNotes: string; // expected false-positive families + tuning
  response: string; // triage/runbook sketch
  difficulty: 1 | 2 | 3;
  profiles: string[]; // intel profile ids observed using this behavior
  lesson?: string; // lesson slug with the deep dive
}

/* ---- Telemetry atlas ---- */

export type TelemetryTier = "core" | "extended" | "specialized";
export type TelemetrySurface =
  | "endpoint"
  | "network"
  | "identity"
  | "cloud"
  | "saas"
  | "container"
  | "ot"
  | "application"
  | "ai-runtime";

export interface TelemetrySource {
  id: string;
  name: string;
  surface: TelemetrySurface;
  tier: TelemetryTier;
  what: string; // one paragraph: what the source observes and why it matters
  keyEvents: string[]; // the specific event ids / record types worth collecting
  keyFields: string[]; // fields that actually get used in joins
  volume: string; // cost/scale note, honest numbers where public
  gotchas: string[]; // blind spots and failure modes
  enables: string[]; // detection recipe ids or short labels
  minEffort: string; // the smallest step to get this source working
}

/* ---- Drill playbooks ---- */

export type PlaybookKind = "technical-drill" | "tabletop" | "workshop" | "audit";

export interface Playbook {
  slug: string;
  name: string;
  kind: PlaybookKind;
  audience: string;
  duration: string;
  participants: string;
  brief: string; // the scenario / goal
  prep: string[];
  agenda: { phase: string; minutes: number; actions: string[] }[];
  successCriteria: string[];
  artifacts: string[];
  failureModes: string[];
  lessons: string[]; // related lesson slugs
}

/* ---- Field notes ---- */

export interface FieldNote {
  slug: string;
  title: string;
  dek: string;
  minutes: number;
  tags: string[];
  sections: LessonSection[];
  pull: string; // the quote to feature
}

/* ---- Career compass ---- */

export interface Certification {
  name: string;
  issuer: string;
  level: "entry" | "intermediate" | "advanced" | "expert" | "leadership";
  side: "blue" | "red" | "purple" | "general";
  format: string; // exam style + cost band
  proves: string;
  next: string; // where it leads
}

export interface PracticeRange {
  name: string;
  kind: string; // labs | ranges | datasets | tooling
  cost: string;
  blurb: string;
  best: string;
}

export interface ReadingPick {
  title: string;
  author: string;
  kind: "book" | "report" | "framework" | "blog";
  why: string;
}
