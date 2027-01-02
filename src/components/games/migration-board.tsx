"use client";

import { useState } from "react";
import { RotateCcw, Milestone } from "lucide-react";
import { migrationScenarios } from "@/content/games";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function MigrationBoard() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wins, setWins] = useState(0);
  const ms = migrationScenarios[idx];
  const finished = idx >= migrationScenarios.length;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === ms.best) setWins((w) => w + 1);
  };

  if (finished) {
    const verdict =
      wins >= 9 ? "Program chair material: your plans move the negotiated-group view" :
      wins >= 7 ? "Migration-literate — the wave discipline is mostly instinct now" :
      wins >= 4 ? "A few marketing traps got you — reread the seam-detection notes" :
      "Every defensible plan starts from the negotiated-group view. Take b-pqc-defense before the next board cycle.";
    return (
      <Card>
        <CardHeader>
          <CardTitle>Program review closed — {wins}/{migrationScenarios.length} defensible calls</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{verdict}. Every right answer produced a telemetry artifact the next decision could cite.</p>
          <Button className="mt-4" onClick={() => { setIdx(0); setPicked(null); setWins(0); }}>
            <RotateCcw className="mr-1" /> Next fiscal year
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg"><Milestone className="size-4 text-triad-purple" /> Decision {idx + 1} / {migrationScenarios.length}</CardTitle>
          <Badge variant="secondary">{ms.horizon} — one plan</Badge>
        </div>
        <Progress value={(idx / migrationScenarios.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="rounded-lg border bg-secondary/40 p-4 text-sm font-medium leading-relaxed">{ms.scene}</p>
        <div className="mt-4 space-y-2">
          {ms.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={cn(
                "w-full rounded-lg border p-3 text-left text-sm transition-colors",
                picked === null && "hover:border-primary/60 hover:bg-accent",
                picked !== null && i === ms.best && "border-success bg-success/10",
                picked !== null && picked === i && i !== ms.best && "border-destructive bg-destructive/10",
                picked !== null && picked !== i && i !== ms.best && "opacity-50",
              )}
            >
              {opt.plan}
              {picked !== null && (
                <span className="mt-1 block text-xs text-muted-foreground">
                  {i === ms.best ? "Why it wins: " : "The trap: "}{opt.why}
                </span>
              )}
            </button>
          ))}
        </div>
        {picked !== null && picked !== ms.best && (
          <p className="mt-3 rounded-lg border border-success/40 bg-success/5 p-3 text-xs text-muted-foreground">
            <b className="text-success">The defensible plan was:</b> {ms.options[ms.best].plan}. {ms.why}
          </p>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => { setIdx((i) => i + 1); setPicked(null); }} disabled={picked === null}>
            {idx + 1 < migrationScenarios.length ? "Next decision" : "Program review"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
