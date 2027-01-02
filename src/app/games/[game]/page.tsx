import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TriadDuel } from "@/components/games/triad-duel";
import { SignalOrNoise } from "@/components/games/signal-or-noise";
import { ChainBuilder } from "@/components/games/chain-builder";
import { DetectionGolf } from "@/components/games/detection-golf";
import { AttributionLab } from "@/components/games/attribution-lab";
import { BreachBudget } from "@/components/games/breach-budget";
import { AgentLockdown } from "@/components/games/agent-lockdown";
import { MigrationBoard } from "@/components/games/migration-board";

const games: Record<string, { title: string; desc: string; el: () => React.ReactNode }> = {
  duel: { title: "Triad Duel", desc: "Pick the move that best serves the loop.", el: () => <TriadDuel /> },
  signal: { title: "Signal or Noise", desc: "Call the line: suspicious or benign.", el: () => <SignalOrNoise /> },
  chains: { title: "Chain Builder", desc: "Order the attack chain.", el: () => <ChainBuilder /> },
  golf: { title: "Detection Golf", desc: "Choose the rule that catches the behavior cleanly.", el: () => <DetectionGolf /> },
  attributor: { title: "Attribution Lab", desc: "Which documented profile runs this behavior cluster?", el: () => <AttributionLab /> },
  budget: { title: "Breach Budget", desc: "One budget line per scene — buy the risk down, not the story up.", el: () => <BreachBudget /> },
  lockdown: { title: "Agent Lockdown", desc: "Agent session lines — call allow, flag, or block on the trifecta shape.", el: () => <AgentLockdown /> },
  migration: { title: "Migration Board", desc: "Post-quantum program decisions — pick the plan that moves the negotiated-group view.", el: () => <MigrationBoard /> },
};

export function generateStaticParams() {
  return Object.keys(games).map((game) => ({ game }));
}

export async function generateMetadata({ params }: { params: Promise<{ game: string }> }): Promise<Metadata> {
  const { game } = await params;
  const g = games[game];
  return g ? { title: g.title, description: g.desc } : {};
}

export default async function GamePage({ params }: { params: Promise<{ game: string }> }) {
  const { game } = await params;
  const g = games[game];
  if (!g) notFound();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold">{g.title}</h1>
      <p className="mt-2 text-muted-foreground">{g.desc}</p>
      <div className="mt-8">{g.el()}</div>
    </div>
  );
}
