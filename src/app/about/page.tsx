import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TriadLoop } from "@/components/site/triad-loop";

export const metadata: Metadata = {
  title: "About",
  description: "Why Greymatter Cyber Triads teaches three tracks around one loop.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Badge variant="purple">About</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Why the triad?</h1>
      <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
        <p>
          Cyber defense is usually taught in silos. Offense courses teach attacks without telemetry;
          defense courses teach alerts without adversaries; purple-team material is either marketing
          or a checklist. The result is professionals who are strong in one room of the house and
          lost in the others — and programs where the three sides speak past each other.
        </p>
        <p>
          Greymatter Cyber Triads teaches the three sides as one discipline. Red learns to log like
          an instrument, because coverage scoring consumes evidence. Blue learns to read ATT&CK like
          a shopping list, because detections need hypotheses. Purple learns to run the loop —
          hypothesize, simulate, inspect, engineer, retest — because improvements without retests
          are folklore.
        </p>
        <div className="rounded-2xl border bg-card p-4">
          <TriadLoop compact />
        </div>
        <h2 className="pt-2 text-xl font-bold text-foreground">Safety framing, in writing</h2>
        <p>
          This is a conceptual school, not a hacking course. Offense content is engagement-process
          tradecraft: planning, scoping, logging, reporting, and the reasoning behind technique
          families. There is no working bypass code against named products, no payload engineering,
          no credential-theft tooling. Phishing is taught at campaign-design level with authorization
          and measurement first. Impairment is taught as design-and-consequences: predict what
          breaking a sensor does to telemetry, never how to break it. Every offensive lesson carries
          a "what the blue team sees" view, and the RoE/ethics lesson is mandatory reading before
          stage 2.
        </p>
        <h2 className="pt-2 text-xl font-bold text-foreground">How the site works</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>54 lessons across three tracks, each with objectives, sections, key points, an ATT&CK mapping, cross-triad views, and a lab.</li>
          <li>300 quiz questions; 80% is the pass line; the arena weights your unbanked topics.</li>
          <li>12 katas graded on artifacts — checklists you complete honestly.</li>
          <li>Progress: +15 XP per lesson, +10 per quiz pass, +25 per kata; levels from Trace to Triad Master.</li>
          <li>Guest mode works with zero accounts; signing in syncs progress to Neon Postgres and merges your guest history.</li>
        </ul>
        <p>
          The stack is deliberately boring-modern: Next.js 16, React 19, Tailwind, shadcn/ui,
          Clerk for auth, Neon Postgres for state — deployable to Vercel's free tier from a GitHub
          push. The docs directory carries the full build story if you want to fork it into a
          school of your own.
        </p>
        <p className="text-sm">
          Start where your gaps are: <Link className="underline" href="/tracks/red">Red</Link> ·{" "}
          <Link className="underline" href="/tracks/blue">Blue</Link> ·{" "}
          <Link className="underline" href="/tracks/purple">Purple</Link> — or take a{" "}
          <Link className="underline" href="/paths">role path</Link>.
        </p>
      </div>
    </div>
  );
}
