"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import type { QuizQ } from "@/content/types";
import { useProgress } from "@/hooks/use-progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface Props {
  topic: string; // lesson slug
  questions: QuizQ[];
  title?: string;
}

/** Lesson quiz — pass at 80% to bank the +10 XP (server-verified). */
export function QuizBlock({ topic, questions, title }: Props) {
  const progress = useProgress();
  const [order] = useState<number[]>(() => shuffle(questions.map((_, i) => i)));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const qs = useMemo(() => order.map((i) => questions[i]), [order, questions]);
  const q = qs[idx];

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.a) setScore((s) => s + 1);
  };

  const next = async () => {
    if (idx + 1 < qs.length) {
      setIdx((i) => i + 1);
      setPicked(null);
      return;
    }
    const finalScore = score;
    setDone(true);
    if (!recorded) {
      setRecorded(true);
      await progress.recordQuiz(topic, "lesson", finalScore, qs.length);
    }
  };

  const restart = () => {
    const reshuffled = shuffle(questions.map((_, i) => i));
    order.length = 0;
    order.push(...reshuffled);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / qs.length) * 100);
    const passed = pct >= 80;
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {passed ? <CheckCircle2 className="size-5 text-success" /> : <XCircle className="size-5 text-destructive" />}
            {passed ? "Passed" : "Not yet"} — {score}/{qs.length} ({pct}%)
          </CardTitle>
          <CardDescription>
            {passed
              ? `+10 XP recorded${progress.guestMode ? " (guest — synced when you sign in)" : ""}. 80% is the pass line.`
              : "80% is the pass line. Re-read the key points and try again — the wrong answers below explain why."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {qs.map((item, i) => (
              <li key={i} className="rounded-lg border p-3">
                <div className="font-medium">{item.q}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  <span className="text-success">✓ {item.o[item.a]}</span> — {item.w}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2">
            <Button variant="outline" onClick={restart}><RotateCcw className="mr-1" /> Retake</Button>
            <Button variant="ghost" asChild><Link href="/quiz">Arena →</Link></Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{title ?? "Lesson quiz"}</CardTitle>
          <Badge variant="secondary">{idx + 1} / {qs.length}</Badge>
        </div>
        <Progress value={((idx + (picked !== null ? 1 : 0)) / qs.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="font-medium">{q.q}</p>
        <div className="mt-4 space-y-2">
          {q.o.map((opt, i) => {
            const isPicked = picked === i;
            const isCorrect = i === q.a;
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                disabled={picked !== null}
                className={cn(
                  "w-full rounded-lg border p-3 text-left text-sm transition-colors",
                  picked === null && "hover:border-primary/60 hover:bg-accent",
                  picked !== null && isCorrect && "border-success bg-success/10",
                  picked !== null && isPicked && !isCorrect && "border-destructive bg-destructive/10",
                  picked !== null && !isCorrect && !isPicked && "opacity-50",
                )}
              >
                <span className="mr-2 font-mono text-xs text-muted-foreground">{String.fromCharCode(65 + i)}.</span>
                {opt}
                {picked !== null && isCorrect && <CheckCircle2 className="ml-2 inline size-4 text-success" />}
                {picked !== null && isPicked && !isCorrect && <XCircle className="ml-2 inline size-4 text-destructive" />}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-4 rounded-lg border bg-secondary/50 p-3 text-sm">
            <b>Why:</b> {q.w}
          </div>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={next} disabled={picked === null}>
            {idx + 1 < qs.length ? "Next question" : "Finish quiz"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
