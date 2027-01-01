import type { Metadata } from "next";
import { QuizArena } from "@/components/quiz/arena";

export const metadata: Metadata = { title: "Quiz Arena", description: "300 triad-weighted questions with spaced weakness weighting and cross-triad rounds." };

export default function QuizPage() {
  return <QuizArena />;
}
