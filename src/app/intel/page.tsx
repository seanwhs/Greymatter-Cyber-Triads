import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { intelProfiles, intelMotives, intelSurfaceLabels } from "@/content/intel";
import { detectionRecipes } from "@/content/detections";

export const metadata: Metadata = {
  title: "Threat Intel Library",
  description:
    "Twelve documented threat profiles — who they target, the chain they run, what catches them, and how the triad rehearses their play. Built from public reporting.",
};

export default function IntelPage() {
  const byMotive = intelMotives.map((m) => ({
    ...m,
    profiles: intelProfiles.filter((p) => p.motive === m.id),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="purple">Library</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Threat Intel Library</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Documented intrusion sets retold as training profiles: motive, the chain they actually
        run, the telemetry that catches them, and a safe way to rehearse it. Every fact points at
        public reporting; the emulation advice is ours. Start by picking the profile that hunts
        <i> your </i> sector — that list is your detection backlog.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {Object.entries(intelSurfaceLabels).map(([k, v]) => (
          <Badge key={k} variant="outline" className="text-[11px]">
            {v}: {intelProfiles.filter((p) => p.surfaces.includes(k as never)).length}
          </Badge>
        ))}
      </div>

      {byMotive.map((group) =>
        group.profiles.length === 0 ? null : (
          <section key={group.id} className="mt-12">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-bold capitalize">{group.label}</h2>
              <p className="text-sm text-muted-foreground">{group.blurb}</p>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {group.profiles.map((p) => {
                const recipeCount = detectionRecipes.filter((r) => r.profiles.includes(p.id)).length;
                return (
                  <Link key={p.id} href={`/intel/${p.id}`} className="group">
                    <Card className="h-full transition-colors group-hover:border-primary/50">
                      <CardHeader>
                        <CardTitle className="text-lg">{p.name}</CardTitle>
                        <CardDescription>{p.origin} · {p.active}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="line-clamp-2 text-sm text-muted-foreground">{p.drillValue}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {p.surfaces.map((s) => (
                            <span key={s} className="rounded bg-secondary px-1.5 py-0.5 text-[11px] text-muted-foreground">
                              {intelSurfaceLabels[s] ?? s}
                            </span>
                          ))}
                          {recipeCount > 0 && (
                            <span className="rounded bg-triad-purple/15 px-1.5 py-0.5 text-[11px] text-triad-purple">
                              {recipeCount} detection {recipeCount === 1 ? "recipe" : "recipes"}
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </section>
        )
      )}

      <p className="mt-12 text-center text-sm text-muted-foreground">
        Profiles are training material, not targeting data. Pair them with the{" "}
        <Link href="/ethics" className="underline underline-offset-4">ethics charter</Link> before
        any emulation work — and the{" "}
        <Link href="/reference/attack" className="underline underline-offset-4">ATT&amp;CK reference</Link>{" "}
        to read their technique lists.
      </p>
    </div>
  );
}
