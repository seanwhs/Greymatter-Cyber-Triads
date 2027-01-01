"use client";

import { useState } from "react";
import { RotateCcw, Wallet } from "lucide-react";
import { budgetScenarios } from "@/content/games";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function BreachBudget() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wins, setWins] = useState(0);
  const sc = budgetScenarios[idx];
  const finished = idx >= budgetScenarios.length;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === sc.best) setWins((w) => w + 1);
  };

  if (finished) {
    const verdict =
      wins >= 9 ? "CFO of the year: you buy risk out, not cover stories" :
      wins >= 7 ? "Strong instinct for consequence-shaped spending" :
      wins >= 4 ? "The shiny-object tax got you a few times — reread the tooling notes" :
      "Every defensible budget line starts from the documented incident, not the demo. Start with the casebook.";
    return (
      <Card>
        <CardHeader>
          <CardTitle>Quarter closed — {wins}/{budgetScenarios.length} defensible calls</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{verdict}. Note what every right answer shared: it changed what the organization can know or recover, not what it can show on a slide.</p>
          <Button className="mt-4" onClick={() => { setIdx(0); setPicked(null); setWins(0); }}>
            <RotateCcw className="mr-1" /> New fiscal year
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg"><Wallet className="size-4 text-warning" /> Board item {idx + 1} / {budgetScenarios.length}</CardTitle>
          <Badge variant="secondary">{sc.budget} — one allocation</Badge>
        </div>
        <Progress value={(idx / budgetScenarios.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="rounded-lg border bg-secondary/40 p-4 text-sm font-medium leading-relaxed">{sc.scene}</p>
        <div className="mt-4 space-y-2">
          {sc.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={cn(
                "w-full rounded-lg border p-3 text-left text-sm transition-colors",
                picked === null && "hover:border-primary/60 hover:bg-accent",
                picked !== null && i === sc.best && "border-success bg-success/10",
                picked !== null && picked === i && i !== sc.best && "border-destructive bg-destructive/10",
                picked !== null && picked !== i && i !== sc.best && "opacity-50",
              )}
            >
              {opt.plan}
              {picked !== null && (
                <span className="mt-1 block text-xs text-muted-foreground">
                  {i === sc.best ? "Why it wins: " : "The hidden cost: "}{opt.why}
                </span>
              )}
            </button>
          ))}
        </div>
        {picked !== null && picked !== sc.best && (
          <p className="mt-3 rounded-lg border border-success/40 bg-success/5 p-3 text-xs text-muted-foreground">
            <b className="text-success">The defensible call was:</b> {sc.options[sc.best].plan}. {sc.why}
          </p>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => { setIdx((i) => i + 1); setPicked(null); }} disabled={picked === null}>
            {idx + 1 < budgetScenarios.length ? "Next agenda item" : "Board results"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
