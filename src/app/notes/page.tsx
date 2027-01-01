import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { fieldNotes } from "@/content/notes";

export const metadata: Metadata = {
  title: "Field Notes",
  description: "Essays in the margins of the curriculum: why detections die, honest coverage math, the vishing decade, agent attack surface, and bootstrapping purple from nothing.",
};

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Badge variant="purple">Reading</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Field Notes</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        The arguments the lessons assume, the industry shifts they must absorb, and the practice
        that never fits a rubric. Opinions stated as testables — {fieldNotes.length} of them so far.
      </p>
      <div className="mt-10 space-y-5">
        {fieldNotes.map((n) => (
          <Link key={n.slug} href={`/notes/${n.slug}`} className="group block">
            <Card className="transition-colors group-hover:border-primary/50">
              <CardHeader>
                <div className="flex items-baseline justify-between gap-4">
                  <CardTitle className="text-xl">{n.title}</CardTitle>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{n.minutes} min</span>
                </div>
                <CardDescription>{n.dek}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {n.tags.map((t) => (
                    <span key={t} className="rounded bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground">{t}</span>
                  ))}
                </div>
                <blockquote className="mt-3 border-l-2 border-triad-purple/60 pl-3 text-sm italic text-muted-foreground">
                  “{n.pull}”
                </blockquote>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
