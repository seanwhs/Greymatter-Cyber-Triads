"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { duelCards } from "@/content/games";
import { trackById } from "@/content/tracks";
import type { Track } from "@/content/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function TriadDuel() {
  const deck = useMemo(() => [...duelCards].sort(() => Math.random() - 0.5), []);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const card = deck[idx];
  const finished = idx >= deck.length;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === card.best) setScore((s) => s + 1);
  };

  if (finished) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Duel complete — {score}/{deck.length} loop-serving decisions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {score >= deck.length * 0.8
              ? "You consistently choose the move that closes the loop — that's the triad instinct."
              : "Re-read the 'why' lines: the winning move is almost always the one that produces shared artifacts, protects analyst trust, or classifies the gap."}
          </p>
          <Button className="mt-4" onClick={() => { setIdx(0); setPicked(null); setScore(0); }}>
            <RotateCcw className="mr-1" /> New shuffle
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Scene {idx + 1}/{deck.length}</CardTitle>
          <Badge variant="purple">{score} loop-points</Badge>
        </div>
        <Progress value={(idx / deck.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="rounded-lg border bg-secondary/40 p-4 text-sm font-medium leading-relaxed">{card.scene}</p>
        <div className="mt-4 space-y-2">
          {card.moves.map((move, i) => {
            const who = trackById[move.who as Track];
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                disabled={picked !== null}
                className={cn(
                  "w-full rounded-lg border p-3 text-left text-sm transition-colors",
                  picked === null && "hover:border-primary/60 hover:bg-accent",
                  picked !== null && i === card.best && "border-success bg-success/10",
                  picked !== null && picked === i && i !== card.best && "border-destructive bg-destructive/10",
                  picked !== null && picked !== i && i !== card.best && "opacity-50",
                )}
              >
                <span className="mr-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold" style={{ background: `${who.color}22`, color: who.color }}>
                  {move.who.toUpperCase()}
                </span>
                {move.text}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-4 rounded-lg border bg-secondary/50 p-3 text-sm">
            <b>Why:</b> {card.why}
          </div>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => { setIdx((i) => i + 1); setPicked(null); }} disabled={picked === null}>
            {idx + 1 < deck.length ? "Next scene" : "See results"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
