import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { playbooks, playbookKindLabels } from "@/content/playbooks";

export const metadata: Metadata = {
  title: "Drill Playbooks",
  description: "Eight runnable exercise designs: timings, roles, success criteria, artifacts, and the failure modes that make drills ritual instead of measurement.",
};

export default function PlaybooksPage() {
  const kinds = Object.keys(playbookKindLabels) as (keyof typeof playbookKindLabels)[];
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="purple">Practice</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Drill Playbooks</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        The program library: exercises you can run Monday with what you already have. Each one
        produces artifacts and carries its own anti-patterns — because a drill that can&apos;t fail
        isn&apos;t measuring anything.
      </p>
      {kinds.map((k) => {
        const items = playbooks.filter((p) => p.kind === k);
        if (!items.length) return null;
        return (
          <section key={k} className="mt-10">
            <div className="flex items-baseline gap-3">
              <h2 className="text-lg font-bold">{playbookKindLabels[k].label}</h2>
              <p className="text-sm text-muted-foreground">{playbookKindLabels[k].blurb}</p>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {items.map((p) => (
                <Link key={p.slug} href={`/playbooks/${p.slug}`} className="group">
                  <Card className="h-full transition-colors group-hover:border-primary/50">
                    <CardHeader>
                      <CardTitle className="text-base">{p.name}</CardTitle>
                      <CardDescription>{p.duration} · {p.participants}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="line-clamp-3 text-sm text-muted-foreground">{p.brief}</p>
                      <div className="mt-3 text-xs font-medium text-triad-purple">{p.artifacts.length} artifacts · see agenda →</div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
      <p className="mt-12 text-center text-sm text-muted-foreground">
        All playbooks follow the <Link href="/ethics" className="underline underline-offset-4">RoE charter</Link> and the
        purple loop&apos;s artifact discipline (<Link href="/learn/p-loop" className="underline underline-offset-4">p-loop</Link>).
      </p>
    </div>
  );
}
