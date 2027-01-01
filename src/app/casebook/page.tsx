import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { casebook } from "@/content/casebook";
import { trackById } from "@/content/tracks";

export const metadata: Metadata = {
  title: "Casebook",
  description: "Documented intrusions and detection failures from public reporting, retold as triad lessons.",
};

const sideColors = { red: "#ef4444", blue: "#3b82f6", purple: "#a855f7" };

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function CasebookPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Badge variant="purple">Library</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">The Casebook</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {casebook.length} documented incidents and failures, drawn from public reporting and
        government advisories, each retold as three lessons: what red should emulate, what blue
        should have caught, and what purple should test. Facts belong to the public record; the
        triad readings are ours.
      </p>
      <div className="mt-10 space-y-6">
        {casebook.map((entry) => (
          <Card key={entry.name} id={anchor(entry.name)} className="scroll-mt-24">
            <CardHeader>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-sm text-muted-foreground">{entry.year}</span>
                <CardTitle className="text-xl">{entry.name}</CardTitle>
                {entry.actor && <Badge variant="secondary" className="text-[11px]">{entry.actor}</Badge>}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>
              {entry.attack.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {entry.attack.map((a) => (
                    <span key={a} className="rounded bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{a}</span>
                  ))}
                </div>
              )}
              <div className="grid gap-3 md:grid-cols-3">
                {(["red", "blue", "purple"] as const).map((side) => (
                  <div key={side} className="rounded-lg border-t-2 p-3" style={{ borderTopColor: sideColors[side] }}>
                    <div className="text-xs font-bold" style={{ color: sideColors[side] }}>{side.toUpperCase()}</div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{entry.triad[side]}</p>
                  </div>
                ))}
              </div>
              <div className="text-xs text-muted-foreground">
                <b>Public reporting:</b> {entry.reporting.join(" · ")}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Study a theme next:{" "}
        <Link href="/learn/p-themes" className="text-triad-purple underline-offset-4 hover:underline">High-value attack themes</Link>{" "}
        ·{" "}
        <Link href="/learn/b-loop" className="text-triad-blue underline-offset-4 hover:underline">The defender's loop</Link>{" "}
        ·{" "}
        <Link href="/learn/r-lifecycle" className="text-triad-red underline-offset-4 hover:underline">The emulation lifecycle</Link>
      </p>
    </div>
  );
}
