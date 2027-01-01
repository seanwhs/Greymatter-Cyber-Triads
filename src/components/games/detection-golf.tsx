"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { golfHoles } from "@/content/games";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function DetectionGolf() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [strokes, setStrokes] = useState(0); // picks that weren't the best
  const hole = golfHoles[idx];
  const finished = idx >= golfHoles.length;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i !== hole.best) setStrokes((s) => s + 1);
  };

  if (finished) {
    const score = strokes === 0 ? "Perfect round — eagle eyes" : strokes <= 2 ? "Great round" : strokes <= 4 ? "Decent round" : "The rough needs work";
    return (
      <Card>
        <CardHeader>
          <CardTitle>Round complete — {golfHoles.length - strokes}/{golfHoles.length} holes under par</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{score}. The winning rule is always the join: multiple independent signals (baseline, context, sequence) — never a single field.</p>
          <Button className="mt-4" onClick={() => { setIdx(0); setPicked(null); setStrokes(0); }}>
            <RotateCcw className="mr-1" /> New round
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Hole {idx + 1} of {golfHoles.length}</CardTitle>
          <Badge variant="blue">{strokes} extra strokes</Badge>
        </div>
        <Progress value={(idx / golfHoles.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="rounded-lg border bg-secondary/40 p-4 text-sm font-medium">{hole.scene}</p>
        <div className="mt-4 space-y-2">
          {hole.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={cn(
                "w-full rounded-lg border p-3 text-left font-mono text-[13px] transition-colors",
                picked === null && "hover:border-primary/60 hover:bg-accent",
                picked !== null && i === hole.best && "border-success bg-success/10",
                picked !== null && picked === i && i !== hole.best && "border-destructive bg-destructive/10",
                picked !== null && picked !== i && i !== hole.best && "opacity-50",
              )}
            >
              {opt.code}
            </button>
          ))}
        </div>
        {picked !== null && (
          <div className="mt-4 space-y-2">
            {hole.options.map((opt, i) => (
              <div key={i} className={cn("rounded-lg border p-3 text-xs", i === hole.best ? "border-success bg-success/5" : "border-border")}>
                <b className={i === hole.best ? "text-success" : ""}>{i === hole.best ? "Best shot" : picked === i ? "Your shot" : ""}</b>{" "}
                {opt.why}
              </div>
            ))}
          </div>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => { setIdx((i) => i + 1); setPicked(null); }} disabled={picked === null}>
            {idx + 1 < golfHoles.length ? "Next hole" : "Score card"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
