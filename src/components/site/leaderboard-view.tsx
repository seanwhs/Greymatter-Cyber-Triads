"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function LeaderboardView() {
  const [data, setData] = useState<{ rows: { handle: string; xp: number }[]; store: string } | null>(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    fetch("/api/leaderboard")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setErr(true));
  }, []);

  return (
    <Card className="mt-8">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Top operators</CardTitle>
        <CardDescription>
          {err
            ? "Leaderboard unavailable (API unreachable)."
            : data?.store === "demo"
              ? "Demo store — configure Neon to persist across restarts."
              : "XP = 15 × lessons + 10 × quiz passes + 25 × katas, derived server-side."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data && data.rows.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Nobody here yet — be the first: complete a lesson, pass a quiz, or finish a kata.
          </p>
        )}
        <ol className="space-y-2">
          {data?.rows.map((row, i) => (
            <li key={row.handle + i} className="flex items-center justify-between rounded-lg border p-3 text-sm">
              <span className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground">#{i + 1}</span>
                <span className="font-medium">{row.handle}</span>
              </span>
              <span className="font-mono font-semibold text-warning">{row.xp} XP</span>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
