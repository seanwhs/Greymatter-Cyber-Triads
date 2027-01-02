import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Games", description: "Judgment drills for the triad: duel, triage, chains, rule-writing, attribution, budget, agent lockdown, and the migration board." };

const games = [
  { slug: "duel", name: "Triad Duel", desc: "24 scenarios, three candidate moves — pick the one that best serves the loop. The judgment game of the whole site.", tag: "judgment" },
  { slug: "signal", name: "Signal or Noise", desc: "Read synthetic telemetry lines and call them: suspicious or benign? Streak scoring, explanations on every call.", tag: "triage" },
  { slug: "chains", name: "Chain Builder", desc: "Shuffled ATT&CK steps — order them into the coherent chain before the clock in your head runs out.", tag: "tradecraft" },
  { slug: "golf", name: "Detection Golf", desc: "12 holes: given a behavior, choose the rule that catches it with the fewest false positives. Par is precision.", tag: "rules" },
  { slug: "attributor", name: "Attribution Lab", desc: "18 behavior fragments from the Intel Library — match the TTP cluster to the documented profile. Pattern literacy, not naming games.", tag: "intel" },
  { slug: "budget", name: "Breach Budget", desc: "Ten boardroom agenda items, $120k each, one allocation per scene. Spend for consequence, not for slides.", tag: "decisions" },
  { slug: "lockdown", name: "Agent Lockdown", desc: "16 agent-session lines from the AI runtime — call allow, flag, or block. The trifecta shape scores you: untrusted input, sensitive access, external reach.", tag: "ai-triage" },
  { slug: "migration", name: "Migration Board", desc: "Ten post-quantum program decisions across a year — pick the plan that actually moves the negotiated-group view. Marketing answers are always on the table.", tag: "planning" },
];

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Badge variant="purple">Practice</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Games — judgment drills</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Not trivia: every game makes you decide the way the job actually demands. All data is
        synthetic; all patterns are real.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {games.map((g) => (
          <Card key={g.slug}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{g.name}</CardTitle>
                <Badge variant="secondary">{g.tag}</Badge>
              </div>
              <CardDescription>{g.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild><Link href={`/games/${g.slug}`}>Play {g.name} →</Link></Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
