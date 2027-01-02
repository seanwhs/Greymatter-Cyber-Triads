"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarCheck, Flame, RotateCcw, Sparkles } from "lucide-react";
import { allQuiz } from "@/content/quiz";
import { lessonBySlug } from "@/content/lessons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

/**
 * DAILY DRILL — a deterministic, date-seeded set of five questions per day
 * with a streak counter in localStorage. Separate from the XP identity:
 * the streak is a habit metric, never worth XP, and drill answers don't
 * change server-derived progress.
 */

const STORE_KEY = "gm.triads.daily.v1";
const DRILL_LEN = 5;

interface DailyState {
  lastDay: string; // "2027-01-02" of the last completed drill
  streak: number;
  bestStreak: number;
  history: { day: string; score: number; total: number }[]; // last 30
}

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function dayNumber(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

/** Deterministic LCG shuffle — the same five questions for everyone on a given day. */
function drillIndices(poolSize: number, seed: number): number[] {
  const arr = Array.from({ length: poolSize }, (_, i) => i);
  let s = seed >>> 0 || 1;
  for (let i = poolSize - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, DRILL_LEN);
}

function loadState(): DailyState {
  if (typeof window === "undefined") return { lastDay: "", streak: 0, bestStreak: 0, history: [] };
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return { lastDay: "", streak: 0, bestStreak: 0, history: [] };
    const parsed = JSON.parse(raw) as DailyState;
    return {
      lastDay: parsed.lastDay ?? "",
      streak: parsed.streak ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
      history: Array.isArray(parsed.history) ? parsed.history.slice(-30) : [],
    };
  } catch {
    return { lastDay: "", streak: 0, bestStreak: 0, history: [] };
  }
}

function saveState(s: DailyState) {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch {
    /* private mode — drill still works, streak just won't persist */
  }
}

export function DailyDrill() {
  const day = todayKey();
  const seed = useMemo(() => dayNumber(day), [day]);
  const drillQs = useMemo(
    () => drillIndices(allQuiz.length, seed * 7919 + 13).map((i) => allQuiz[i]),
    [seed],
  );
  const [state, setState] = useState<DailyState>(loadState);
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    setState(loadState());
  }, []);

  const alreadyDone = hydrated && state.lastDay === day;

  const finish = useCallback(() => {
    setState((prev) => {
      const continued = prev.lastDay === yesterdayKey();
      const streak = continued ? prev.streak + 1 : 1;
      const next: DailyState = {
        lastDay: day,
        streak,
        bestStreak: Math.max(prev.bestStreak, streak),
        history: [...prev.history, { day, score: correct, total: DRILL_LEN }].slice(-30),
      };
      saveState(next);
      return next;
    });
  }, [correct, day]);

  const q = drillQs[idx];
  const lesson = lessonBySlug[q?.topic ?? ""];

  const pick = (i: number) => {
    if (picked !== null || finished) return;
    setPicked(i);
    if (q && i === q.a) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (idx + 1 < drillQs.length) {
      setIdx((i) => i + 1);
      setPicked(null);
      return;
    }
    setFinished(true);
    finish();
  };

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setCorrect(0);
    setFinished(false);
    setStarted(true);
  };

  if (alreadyDone && !started) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-xl"><Flame className="size-5 text-warning" /> Today's drill is done</CardTitle>
            <Badge variant="secondary">{state.streak}-day streak</Badge>
          </div>
          <CardDescription>Come back tomorrow for a new five. Consistency beats cramming.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Score today: <b>{state.history.find((h) => h.day === day)?.score ?? 0}/{DRILL_LEN}</b> · best streak: {state.bestStreak} days
          </p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={reset}><RotateCcw className="mr-1" /> Practice again (untracked)</Button>
            <Button variant="ghost" asChild><Link href="/quiz">Enter the arena →</Link></Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (finished) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl"><Sparkles className="size-5 text-triad-purple" /> Drill complete — {correct}/{DRILL_LEN}</CardTitle>
          <CardDescription>{state.streak}-day streak · best: {state.bestStreak} days</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {correct === DRILL_LEN ? "Clean sweep — the streak continues." : "Every miss is a lead: open the lesson links and close the gap before tomorrow."}
          </p>
          <div className="flex gap-2">
            <Button variant="outline" onClick={reset}><RotateCcw className="mr-1" /> Practice again (untracked)</Button>
            <Button asChild><Link href="/dashboard">See progress →</Link></Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!started) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-xl"><CalendarCheck className="size-5 text-triad-purple" /> Daily drill — {day}</CardTitle>
            <Badge variant="secondary">{hydrated ? `${state.streak}-day streak` : "…"}</Badge>
          </div>
          <CardDescription>Five questions, same set for everyone today, seeded by the date. Miss a day and the streak resets — that's the point.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button size="lg" onClick={() => setStarted(true)} disabled={alreadyDone}>
            {alreadyDone ? "Already logged today" : "Start today's drill"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Question {idx + 1} / {DRILL_LEN}</CardTitle>
          <Badge variant="secondary">{correct} correct so far</Badge>
        </div>
        <Progress value={(idx / DRILL_LEN) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        {lesson && <p className="text-xs text-muted-foreground">from <Link className="underline" href={`/learn/${lesson.slug}`}>{lesson.title}</Link></p>}
        <p className="mt-2 rounded-lg border bg-secondary/40 p-4 text-sm font-medium leading-relaxed">{q?.q}</p>
        <div className="mt-4 space-y-2">
          {q?.o.map((opt, i) => (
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
              {opt}
              {picked !== null && i === q.a && <span className="mt-1 block text-xs text-muted-foreground">{q.w}</span>}
            </button>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button onClick={next} disabled={picked === null}>
            {idx + 1 < DRILL_LEN ? "Next" : "Finish"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
