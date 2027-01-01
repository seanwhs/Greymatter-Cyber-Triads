"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, RotateCcw } from "lucide-react";
import { chainCases } from "@/content/games";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ChainBuilder() {
  const [caseIdx, setCaseIdx] = useState(0);
  const c = chainCases[caseIdx];
  const shuffled = useMemo(() => [...c.steps].sort(() => Math.random() - 0.5), [c]);
  const [placed, setPlaced] = useState<number[]>([]); // indices into shuffled
  const [checked, setChecked] = useState(false);

  const remaining = shuffled.map((_, i) => i).filter((i) => !placed.includes(i));

  const place = (i: number) => {
    if (checked) return;
    setPlaced((p) => [...p, i]);
  };

  const move = (pos: number, dir: -1 | 1) => {
    const target = pos + dir;
    if (target < 0 || target >= placed.length) return;
    setPlaced((p) => {
      const np = [...p];
      [np[pos], np[target]] = [np[target], np[pos]];
      return np;
    });
  };

  const check = () => {
    const correct = placed.every((shufIdx, pos) => shuffled[shufIdx][0] === c.steps[pos][0]);
    setChecked(true);
    return correct;
  };

  const resetCase = () => {
    setPlaced([]);
    setChecked(false);
  };

  const isCorrect = checked && placed.every((shufIdx, pos) => shuffled[shufIdx][0] === c.steps[pos][0]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{c.name}</CardTitle>
          <Badge variant="secondary">{caseIdx + 1}/{chainCases.length}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">Tap steps in order; arrows to adjust before checking.</p>

        <div className="mt-4 space-y-2">
          {placed.map((shufIdx, pos) => (
            <div key={shufIdx} className={cn("flex items-center gap-2 rounded-lg border p-2.5 text-sm", checked && (shuffled[shufIdx][0] === c.steps[pos][0] ? "border-success bg-success/10" : "border-destructive bg-destructive/10"))}>
              <span className="font-mono text-xs text-muted-foreground">{pos + 1}.</span>
              <span className="font-mono text-xs text-triad-blue">{shuffled[shufIdx][0]}</span>
              <span className="flex-1">{shuffled[shufIdx][1]}</span>
              {!checked && (
                <span className="flex gap-1">
                  <Button variant="ghost" size="icon" className="size-7" onClick={() => move(pos, -1)}><ArrowUp className="size-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="size-7" onClick={() => move(pos, 1)}><ArrowDown className="size-3.5" /></Button>
                </span>
              )}
            </div>
          ))}
        </div>

        {remaining.length > 0 && (
          <div className="mt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Remaining steps</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {remaining.map((i) => (
                <button key={i} onClick={() => place(i)} className="rounded-lg border px-3 py-2 text-sm hover:bg-accent">
                  <span className="mr-2 font-mono text-xs text-triad-blue">{shuffled[i][0]}</span>
                  {shuffled[i][1]}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {remaining.length === 0 && !checked && <Button onClick={check}>Check chain</Button>}
          {checked && (
            <div className={cn("w-full rounded-lg border p-3 text-sm", isCorrect ? "border-success bg-success/10" : "border-destructive bg-destructive/10")}>
              <b>{isCorrect ? "Correct chain!" : "Order's off — compare:"}</b>{" "}
              <span className="text-muted-foreground">{c.note}</span>
              <div className="mt-2 font-mono text-xs text-muted-foreground">{c.steps.map(([id]) => id).join(" → ")}</div>
            </div>
          )}
          <div className="flex w-full gap-2 pt-2">
            <Button variant="outline" onClick={resetCase}><RotateCcw className="mr-1" /> Replay</Button>
            {checked && caseIdx + 1 < chainCases.length && (
              <Button onClick={() => { setCaseIdx((i) => i + 1); resetCase(); }}>Next chain →</Button>
            )}
            {checked && caseIdx + 1 >= chainCases.length && (
              <Button variant="secondary" onClick={() => { setCaseIdx(0); resetCase(); }}>Start over</Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
