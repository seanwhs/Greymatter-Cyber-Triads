import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { telemetrySources, surfaceLabels } from "@/content/telemetry";
import { detectionRecipes } from "@/content/detections";

export const metadata: Metadata = {
  title: "Telemetry Atlas",
  description: "The sensor map behind the detections: what to collect, which events matter, what it costs, and how each source dies quietly.",
};

const tierStyle: Record<string, { label: string; cls: string }> = {
  core: { label: "Core — collect first, defend with your life", cls: "border-triad-blue/40" },
  extended: { label: "Extended — high value, more setup", cls: "border-triad-purple/40" },
  specialized: { label: "Specialized — earn it with a use case", cls: "border-border" },
};

export default function TelemetryPage() {
  const surfaces = Object.keys(surfaceLabels);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="blue">Reference</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Telemetry Atlas</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {telemetrySources.length} sources the triad actually collects, grouped by surface. Each card
        states what the sensor sees, the events worth paying for, the fields joins live on, the
        honest cost, and — most importantly — how this source goes silently blind. Detection
        coverage claims mean nothing before the sources here say "arriving".
      </p>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {surfaces.map((s) => {
          const n = telemetrySources.filter((t) => t.surface === s).length;
          return n ? (
            <a key={s} href={`#s-${s}`} className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground hover:border-foreground hover:text-foreground">
              {surfaceLabels[s].label} ({n})
            </a>
          ) : null;
        })}
      </div>

      {surfaces.map((s) => {
        const sources = telemetrySources.filter((t) => t.surface === s);
        if (sources.length === 0) return null;
        return (
          <section key={s} id={`s-${s}`} className="mt-10 scroll-mt-24">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-bold text-triad-blue">{surfaceLabels[s].label}</h2>
              <p className="text-sm text-muted-foreground">{surfaceLabels[s].blurb}</p>
            </div>
            <div className="mt-4 grid gap-5 lg:grid-cols-2">
              {sources.map((t) => {
                const recipes = detectionRecipes.filter((r) => r.sources.includes(t.id));
                return (
                  <Card key={t.id} id={t.id} className={`scroll-mt-24 ${tierStyle[t.tier].cls}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-base">{t.name}</CardTitle>
                        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{t.tier}</span>
                      </div>
                      <CardDescription>{t.what}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Events worth collecting</div>
                        <ul className="mt-1 grid gap-1 text-[13px] md:grid-cols-2">
                          {t.keyEvents.map((e) => (
                            <li key={e} className="rounded bg-secondary/60 px-2 py-1 font-mono text-[11px] leading-snug">{e}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Join fields</div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {t.keyFields.map((f) => (
                            <span key={f} className="rounded border px-1.5 py-0.5 font-mono text-[11px]">{f}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground"><b className="text-foreground">Volume/cost:</b> {t.volume}</div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-destructive">Dies silently by…</div>
                        <ul className="mt-1 space-y-1 text-xs text-muted-foreground">
                          {t.gotchas.map((g) => (
                            <li key={g}>— {g}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-t pt-3">
                        <div className="text-xs text-muted-foreground"><b className="text-foreground">Feeds:</b>{" "}
                          {recipes.length > 0
                            ? recipes.map((r, i) => (
                                <span key={r.id}>
                                  {i > 0 && " · "}
                                  <Link href={`/detections#${r.id}`} className="text-triad-purple hover:underline">{r.name}</Link>
                                </span>
                              ))
                            : t.enables.map((e, i) => (
                                <span key={e}>{i > 0 && " · "}{e}</span>
                              ))}
                        </div>
                        <div className="mt-2 rounded-lg bg-triad-blue/5 px-3 py-2 text-xs border border-triad-blue/30">
                          <b className="text-foreground">Minimum viable step:</b> {t.minEffort}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}

      <Card className="mt-12">
        <CardHeader>
          <CardTitle>Buy nothing yet — order of operations</CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-relaxed text-muted-foreground">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Core surfaces first: endpoint lineage (Sysmon/auditd/EDR export), identity events (IdP + DCs), egress witnesses (DNS + flow). These carry the majority of documented detections in public rule commons — and in the incident reports that this site&apos;s casebook retells.</li>
            <li>Assert liveness before richness: every enabled source gets a canary + heartbeat before you collect one more field from it.</li>
            <li>Extended sources earn their cost with use cases: SaaS audit when the profile says identity-plane extortion; OT when the register says the plant is reachable; agent runtime when the org already runs agents with privileges.</li>
            <li>Measure per-profile coverage — an intel profile from the <Link href="/intel" className="text-triad-blue hover:underline">Intel Library</Link>, or a theme from <Link href="/learn/p-themes" className="text-triad-purple hover:underline">p-themes</Link> — and let gaps in this atlas, not vendor wishlists, write the next budget argument.</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
