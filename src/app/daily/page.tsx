import type { Metadata } from "next";
import { DailyDrill } from "@/components/drill/daily-drill";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Daily Drill",
  description: "Five questions a day, seeded by the date, with a streak counter. The habit engine of the triad.",
};

export default function DailyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Badge variant="purple">Habit</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">The Daily Drill</h1>
      <p className="mt-2 text-muted-foreground">
        Five questions a day, drawn from everything on the site — lessons, arena, frontier. Everyone
        gets the same five on a given day (seeded by the date). Miss a day, lose the streak. The
        streak is a habit metric: it never pays XP and it never syncs anywhere — it just keeps you
        coming back.
      </p>
      <div className="mt-8">
        <DailyDrill />
      </div>
    </div>
  );
}
