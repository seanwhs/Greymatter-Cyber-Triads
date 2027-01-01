import type { BadgeDef } from "./types";

/**
 * Badges — derived on read from progress data (never stored), so they can
 * evolve without migrations. XP identity: 15/lesson + 10/quiz + 25/kata.
 */
export const badges: BadgeDef[] = [
  { id: "first-contact", name: "First Contact", how: "Complete your first lesson in any track." },
  { id: "triad-citizen", name: "Triad Citizen", how: "Complete at least one lesson in each of the three tracks." },
  { id: "loop-closer", name: "Loop Closer", how: "Complete the entire Purple Model stage (p-model, p-loop, p-coverage)." },
  { id: "quiz-start", name: "Quick Study", how: "Pass your first lesson quiz." },
  { id: "quiz-sharp", name: "Sharp Shot", how: "Pass 10 lesson quizzes." },
  { id: "arena-veteran", name: "Arena Veteran", how: "Answer 30 arena questions in the quiz arena." },
  { id: "kata-first", name: "Artifact Maker", how: "Complete your first kata (full artifact checklist)." },
  { id: "kata-triad", name: "Triad Artisan", how: "Complete at least one kata in each track." },
  { id: "red-belt", name: "Red Belt", how: "Complete all 18 Red Track lessons." },
  { id: "blue-belt", name: "Blue Belt", how: "Complete all 18 Blue Track lessons." },
  { id: "purple-belt", name: "Purple Belt", how: "Complete all 18 Purple Track lessons." },
  { id: "triad-master", name: "Triad Master", how: "Reach the Triad Master level (all tracks + katas + quizzes)." },
  { id: "stage-clearer", name: "Stage Cleared", how: "Complete all three lessons of any single stage in a track." },
  { id: "marathon", name: "Marathon Runner", how: "Complete 25 lessons across the triad." },
  { id: "quiz-ace", name: "Quiz Ace", how: "Pass 25 lesson quizzes." },
];

export const badgeById = Object.fromEntries(badges.map((b) => [b.id, b]));
