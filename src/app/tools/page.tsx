import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { SocCalculators } from "@/components/tools/soc-calculators";

export const metadata: Metadata = {
  title: "Tools",
  description: "Five SOC calculators: log volume, triage queueing, chain-detection probability, hunt cost, and blind-window latency.",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Badge variant="purple">Tools</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">SOC calculators</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        The math that backs the lessons: what telemetry costs, how queues behave, whether your
        chain detection is probable or lucky. Every calculator states its assumptions — adjust
        them to your estate.
      </p>
      <div className="mt-8">
        <SocCalculators />
      </div>
    </div>
  );
}
