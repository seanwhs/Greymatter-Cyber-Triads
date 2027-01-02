import { lessonBySlug, allLessons } from "@/content/lessons";
import { katas } from "@/content/katas";
import { tracks } from "@/content/tracks";
import type { Track } from "@/content/types";

const katasTotal = katas.length;

/**
 * Server-side XP + badge derivation.
 *
 * Invariant (matches the XP identity checked in scripts/validate.mjs):
 *   xp == 15 * lessons + 10 * quizzes + 25 * katas
 * XP is NEVER taken from the client — the client sends facts (which lesson
 * slug was completed), the server recomputes awards idempotently.
 */

export const XP = { lesson: 15, quiz: 10, kata: 25 } as const;

export interface ProgressFacts {
  completedLessons: string[]; // slugs
  passedQuizTopics: string[]; // lesson slugs with a passing (>=80%) run
  approvedKatas: string[]; // kata slugs
  arenaCorrect: number; // lifetime arena correct answers (informational)
}

export function deriveXp(facts: ProgressFacts): number {
  const lessons = facts.completedLessons.filter((s) => !!lessonBySlug[s]).length;
  const quizzes = facts.passedQuizTopics.filter((s) => !!lessonBySlug[s]).length;
  const katas = facts.approvedKatas.length;
  return lessons * XP.lesson + quizzes * XP.quiz + katas * XP.kata;
}

export function trackProgress(facts: ProgressFacts, track: Track) {
  const total = tracks.find((t) => t.id === track)!.stages.length * 3;
  const done = facts.completedLessons.filter((s) => lessonBySlug[s]?.track === track).length;
  return { done, total, pct: Math.round((done / total) * 100) };
}

export function deriveBadges(facts: ProgressFacts): string[] {
  const out: string[] = [];
  const completed = new Set(facts.completedLessons.filter((s) => !!lessonBySlug[s]));
  const quizzes = new Set(facts.passedQuizTopics.filter((s) => !!lessonBySlug[s]));
  const katas = new Set(facts.approvedKatas);
  const inTrack = (t: Track) => [...completed].some((s) => lessonBySlug[s]?.track === t);

  if (completed.size >= 1) out.push("first-contact");
  if (inTrack("red") && inTrack("blue") && inTrack("purple")) out.push("triad-citizen");
  if (["p-model", "p-loop", "p-coverage"].every((s) => completed.has(s))) out.push("loop-closer");
  if (quizzes.size >= 1) out.push("quiz-start");
  if (quizzes.size >= 10) out.push("quiz-sharp");
  if (facts.arenaCorrect >= 30) out.push("arena-veteran");
  if (katas.size >= 1) out.push("kata-first");
  if (["k-red-manifest", "k-blue-rule", "k-purple-loop"].some((k) => katas.has(k)) &&
      inTrack("red") && inTrack("blue") && inTrack("purple")) out.push("kata-triad");
  const trackTotal = (t: Track) => allLessons.filter((l) => l.track === t).length;
  if ([...completed].filter((s) => lessonBySlug[s]?.track === "red").length >= trackTotal("red")) out.push("red-belt");
  if ([...completed].filter((s) => lessonBySlug[s]?.track === "blue").length >= trackTotal("blue")) out.push("blue-belt");
  if ([...completed].filter((s) => lessonBySlug[s]?.track === "purple").length >= trackTotal("purple")) out.push("purple-belt");
  if (["r-pqc-objectives", "b-pqc-defense", "p-pqc-assurance"].every((s) => completed.has(s))) out.push("pqc-ready");
  if (["r-ai-surface", "r-prompt-ops", "r-agent-opsec", "b-ai-runtime", "b-agent-incident", "p-ai-coverage", "p-hunt-ai", "p-ai-sim", "p-agent-exercise"].every((s) => completed.has(s))) out.push("ai-sentinel");
  if (completed.size >= allLessons.length && quizzes.size >= allLessons.length && katas.size >= katasTotal) out.push("triad-master");
  const stageCounts = new Map<string, number>();
  for (const s of completed) {
    const l = lessonBySlug[s];
    if (l) stageCounts.set(`${l.track}:${l.stage}`, (stageCounts.get(`${l.track}:${l.stage}`) ?? 0) + 1);
  }
  if ([...stageCounts.values()].some((n) => n >= 3)) out.push("stage-clearer");
  if (completed.size >= 25) out.push("marathon");
  if (quizzes.size >= 25) out.push("quiz-ace");
  return out;
}
