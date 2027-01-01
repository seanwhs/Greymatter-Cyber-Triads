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
