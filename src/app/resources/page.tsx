import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { certifications, ranges, reading, levelLabels } from "@/content/resources";

export const metadata: Metadata = {
  title: "Career Compass",
  description: "Certifications that map to the triad, free and paid ranges to practice on, and the canonical reading — the ecosystem beyond these lessons.",
};

const sideColors = { red: "#ef4444", blue: "#3b82f6", purple: "#a855f7", general: "#64748b" };
const order = ["entry", "intermediate", "advanced", "expert", "leadership"] as const;
const sideLabels = { red: "Red / offense", blue: "Blue / defense", purple: "Purple / loop", general: "General" };

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="secondary">Career</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Career Compass</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        What this site replaces and what it doesn&apos;t: credentials that map to triad work,
        ranges where the katas&apos; skills transfer for real, and the reading that shaped the
        curriculum. Costs and formats move yearly — this is a map to plan with, not a contract.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-bold">Certification ladder</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Pair with the <Link href="/paths" className="text-triad-purple underline underline-offset-4">role paths</Link>:
          the certs that matter are the ones that force a portfolio your chosen role submits anyway.
        </p>
        {order.filter((lvl) => certifications.some((c) => c.level === lvl)).map((lvl) => (
          <div key={lvl} className="mt-6">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{levelLabels[lvl]}</div>
            <div className="mt-2 grid gap-3 md:grid-cols-2">
              {certifications.filter((c) => c.level === lvl).map((c) => (
                <Card key={c.name}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base">{c.name}</CardTitle>
                      <span className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold" style={{ background: `${sideColors[c.side]}18`, color: sideColors[c.side] }}>
                        {sideLabels[c.side]}
                      </span>
                    </div>
                    <CardDescription className="text-xs">{c.format}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-xs leading-relaxed text-muted-foreground">
                    <p><b className="text-foreground">Proves:</b> {c.proves}</p>
                    <p className="mt-1"><b className="text-foreground">Leads to:</b> {c.next}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-4 rounded-lg border border-warning/40 bg-warning/5 p-3 text-xs text-muted-foreground">
          <b className="text-foreground">Honest footnote:</b> credentials open doors; portfolios walk you through
          them. A public hunt journal, a Sigma repo with tests, an engagement writeup with retest dates — these beat
          any single badge for the roles on this site. The katas are portfolio pieces if you polish and publish them.
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold">Ranges & practice grounds</h2>
        <p className="mt-1 text-sm text-muted-foreground">Where the lesson labs and katas gain live ammunition. Run simulations only on machines you own or are authorized to touch.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ranges.map((r) => (
            <Card key={r.name}>
              <CardHeader className="pb-2">
                <div className="flex items-baseline justify-between gap-2">
                  <CardTitle className="text-sm">{r.name}</CardTitle>
                  <Badge variant="secondary" className="shrink-0 text-[10px]">{r.cost}</Badge>
                </div>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                <p>{r.blurb}</p>
                <p className="mt-1.5 text-[11px]"><b className="text-foreground">Best for:</b> {r.best}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold">The bookshelf & the source layer</h2>
        <div className="mt-4 space-y-2">
          {reading.map((b) => (
            <div key={b.title} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border bg-card px-4 py-3">
              <span className="text-sm font-semibold">{b.title}</span>
              <span className="text-xs text-muted-foreground">{b.author}</span>
              <Badge variant="outline" className="text-[10px]">{b.kind}</Badge>
              <span className="w-full text-xs text-muted-foreground md:w-auto md:flex-1">{b.why}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">If you&apos;re switching in</CardTitle></CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            IT admin → <b className="text-triad-blue">SOC analyst path</b> + BTL1-class hands-on cert.
            Help desk → <b className="text-triad-blue">SOC path</b>, your process instincts are an asset, learn queue math in <Link href="/tools" className="underline">tools</Link>.
            Dev → <b className="text-triad-purple">detection engineer</b>: rules are software and you already know it; run the <Link href="/playbooks/detection-regression-night" className="underline">regression night</Link> at your job as your first artifact.
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">If you're going deeper</CardTitle></CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            Blue T2 → pick the loop: <b className="text-triad-purple">purple lead path</b> (run a battery somewhere, any size) or the specialist fork: forensics (b-memory/b-disk + GCIA-class).
            Red → the ceiling is reporting: <Link href="/learn/r-reporting" className="underline">r-reporting</Link> + <Link href="/learn/r-bridge" className="underline">r-bridge</Link> decide whether you run engagements or just win them.
          </CardContent>
        </Card>
      </section>

      <div className="mt-12 text-xs text-muted-foreground">
        No affiliate links, no sponsorships on this page — it&apos;s a study map, not a storefront.
        Prices/tiers reflect public information as of late 2026; check before you commit, and treat
        every vendor claim like an untested coverage number.
      </div>
    </div>
  );
}
