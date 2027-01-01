import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LeaderboardView } from "@/components/site/leaderboard-view";

export const metadata: Metadata = { title: "Leaderboard", description: "Server-derived XP standings for the triad." };

export default function LeaderboardPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Badge variant="purple">Community</Badge>
      <h1 className="mt-2 flex items-center gap-2 text-3xl font-extrabold">
        <Trophy className="size-7 text-warning" /> Leaderboard
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Guest progress merges on first sign-in — the leaderboard is honest by construction because
        XP is computed server-side from idempotent events.
      </p>
      <LeaderboardView />
    </div>
  );
}
