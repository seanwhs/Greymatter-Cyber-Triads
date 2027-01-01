"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, RotateCcw, Zap } from "lucide-react";
import type { Metadata } from "next";
import { allQuiz, triadQuiz } from "@/content/quiz";
import { lessonBySlug } from "@/content/lessons";
import { trackById } from "@/content/tracks";
import { useProgress } from "@/hooks/use-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuizBlock } from "@/components/lesson/quiz-block";
import { cn } from "@/lib/utils";



const ARENA_LEN = 10;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function QuizArena() {
  const progress = useProgress();
  const [seed, setSeed] = useState(0);

  // Weakness-weighted: questions from lessons not yet quiz-passed appear twice.
  const arenaQs = useMemo(() => {
    void seed;
    const pool: typeof allQuiz = [];
    for (const q of allQuiz) {
      pool.push(q);
      const lesson = lessonBySlug[q.topic];
      if (lesson && !progress.isQuizPassed(lesson.slug)) pool.push(q);
    }
    // Guarantee triad-round presence
    const triad = shuffle(triadQuiz).slice(0, 3);
    const rest = shuffle(pool.filter((q) => q.topic !== "arena")).slice(ARENA_LEN - triad.length);
    return shuffle([...triad, ...rest]);
  }, [seed, progress.facts]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const q = arenaQs[idx];
  const lesson = lessonBySlug[q?.topic];

  const pick = (i: number) => {
    if (picked !== null || finished) return;
    setPicked(i);
    if (q && i === q.a) setCorrect((c) => c + 1);
  };

  const next = async () => {
    if (idx + 1 < arenaQs.length) {
      setIdx((i) => i + 1);
      setPicked(null);
      return;
    }
    setFinished(true);
    if (!recorded) {
      setRecorded(true);
      await progress.recordQuiz("arena", "arena", correct, arenaQs.length);
    }
  };

  const restart = () => {
    setSeed((s) => s + 1);
    setIdx(0);
    setPicked(null);
    setCorrect(0);
    setFinished(false);
    setRecorded(false);
  };

  const topicOptions = Object.entries(
    allQuiz.reduce((acc, item) => {
      const lesson = lessonBySlug[item.topic];
      if (lesson) acc[lesson.track] = (acc[lesson.track] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Badge variant="purple">Practice</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Quiz Arena</h1>
      <p className="mt-2 text-muted-foreground">
        {allQuiz.length} questions across the triad. The arena weights questions from topics you
        haven't banked yet, and always mixes in cross-triad rounds — the questions that need all
        three sides in your head. {progress.guestMode ? "Guest mode: results mirror locally." : "Synced to your account."}
      </p>

      <Tabs defaultValue="arena" className="mt-8">
        <TabsList>
          <TabsTrigger value="arena">Arena run</TabsTrigger>
          <TabsTrigger value="topics">By topic</TabsTrigger>
        </TabsList>

        <TabsContent value="arena">
          {finished ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {correct / arenaQs.length >= 0.8 ? (
                    <CheckCircle2 className="size-5 text-success" />
                  ) : (
                    <XCircle className="size-5 text-warning" />
                  )}
                  Run complete — {correct}/{arenaQs.length} correct
                </CardTitle>
                <CardDescription>
                  {Math.round((correct / arenaQs.length) * 100)}% · your lifetime arena total is
                  mirrored to the dashboard. New run picks fresh weakness-weighted questions.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Button onClick={restart}><RotateCcw className="mr-1" /> New arena run</Button>
                <Button variant="outline" asChild><Link href="/dashboard">Dashboard →</Link></Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Arena — question {idx + 1}/{arenaQs.length}</CardTitle>
                  {lesson && <Badge variant={lesson.track}>{trackById[lesson.track].name}</Badge>}
                </div>
                <Progress value={(idx / arenaQs.length) * 100} className="mt-2" />
              </CardHeader>
              <CardContent>
                <p className="font-medium">{q.q}</p>
                <div className="mt-4 space-y-2">
                  {q.o.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => pick(i)}
                      disabled={picked !== null}
                      className={cn(
                        "w-full rounded-lg border p-3 text-left text-sm transition-colors",
                        picked === null && "hover:border-primary/60 hover:bg-accent",
                        picked !== null && i === q.a && "border-success bg-success/10",
                        picked !== null && picked === i && i !== q.a && "border-destructive bg-destructive/10",
                        picked !== null && picked !== i && i !== q.a && "opacity-50",
                      )}
                    >
                      <span className="mr-2 font-mono text-xs text-muted-foreground">{String.fromCharCode(65 + i)}.</span>
                      {opt}
                    </button>
                  ))}
                </div>
                {picked !== null && (
                  <div className="mt-4 rounded-lg border bg-secondary/50 p-3 text-sm">
                    <b>Why:</b> {q.w}
                    {lesson && (
                      <div className="mt-2 text-xs text-muted-foreground">
                        Miss it? Re-read{" "}
                        <Link href={`/learn/${lesson.slug}`} className="underline-offset-2 hover:underline">
                          {lesson.title}
                        </Link>
                      </div>
                    )}
                  </div>
                )}
                <div className="mt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Zap className="size-3.5 text-warning" /> {correct} correct so far
                  </span>
                  <Button onClick={next} disabled={picked === null}>
                    {idx + 1 < arenaQs.length ? "Next" : "Finish run"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="topics">
          <div className="space-y-4">
            {(["red", "blue", "purple"] as const).map((track) => (
              <Card key={track}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base" style={{ color: trackById[track].color }}>
                    {trackById[track].name} — {topicOptions.find(([t]) => t === track)?.[1] ?? 0} questions
                  </CardTitle>
                  <CardDescription>Run a full 10-question set from any lesson you've opened.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {Object.keys(quizByTopicMap())
                    .filter((topic) => lessonBySlug[topic]?.track === track)
                    .map((topic) => {
                      const lesson = lessonBySlug[topic];
                      const passed = progress.isQuizPassed(topic);
                      return (
                        <div key={topic} className="rounded-lg border p-3">
                          <div className="text-xs font-medium leading-snug">{lesson.title}</div>
                          <div className="mt-2 flex items-center justify-between">
                            <span className={cn("text-[10px] font-semibold", passed ? "text-success" : "text-muted-foreground")}>
                              {passed ? "✓ passed" : "unbanked"}
                            </span>
                            <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" asChild>
                              <Link href={`/learn/${topic}#quiz`}>Go</Link>
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function quizByTopicMap(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const q of allQuiz) map[q.topic] = (map[q.topic] || 0) + 1;
  return map;
}
