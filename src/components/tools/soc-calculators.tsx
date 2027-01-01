"use client";

import { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

function Num({ label, value, onChange, unit, step = 1 }: { label: string; value: number; onChange: (v: number) => void; unit?: string; step?: number }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}{unit ? ` (${unit})` : ""}</span>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-ring"
      />
    </label>
  );
}

function Out({ rows }: { rows: [string, string][] }) {
  return (
    <div className="rounded-lg border bg-secondary/40 p-4 text-sm">
      <dl className="space-y-1.5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="font-mono font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function LogVolumeCalc() {
  const [eventsPerDay, setEventsPerDay] = useState(50_000_000);
  const [avgBytes, setAvgBytes] = useState(450);
  const [hot, setHot] = useState(90);
  const [warm, setWarm] = useState(365);
  const [priceHot, setPriceHot] = useState(0.12);
  const [priceWarm, setPriceWarm] = useState(0.03);
  const m = useMemo(() => {
    const gbDay = (eventsPerDay * avgBytes) / 1e9;
    const gbMonth = gbDay * 30.4;
    const hotCost = gbMonth * priceHot;
    const warmCost = gbDay * (warm - hot) * priceWarm; // warm accrues daily volume × days beyond hot
    return { gbDay, gbMonth, hotCost, warmCost, total: hotCost + warmCost };
  }, [eventsPerDay, avgBytes, hot, warm, priceHot, priceWarm]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Events per day (all sources)" value={eventsPerDay} onChange={setEventsPerDay} step={1_000_000} />
        <Num label="Average event size" value={avgBytes} onChange={setAvgBytes} unit="bytes" />
        <Num label="Hot (searchable) retention" value={hot} onChange={setHot} unit="days" />
        <Num label="Warm (archive) retention total" value={warm} onChange={setWarm} unit="days" />
        <Num label="Hot price" value={priceHot} onChange={setPriceHot} unit="$/GB-month" step={0.01} />
        <Num label="Warm price" value={priceWarm} onChange={setPriceWarm} unit="$/GB-month" step={0.01} />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["Raw volume / day", `${m.gbDay.toFixed(1)} GB`],
          ["Raw volume / month", `${(m.gbDay * 30.4).toFixed(0)} GB`],
          ["Hot tier monthly cost", `$${m.hotCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
          ["Warm accrual monthly cost", `$${m.warmCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
          ["Estimated total monthly", `$${m.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
        ]} />
        <p className="text-xs text-muted-foreground">
          Assumptions: raw byte volume, no compression; warm accrues only days beyond hot retention.
          Real bills add index overhead (1.1–1.5×) — plan accordingly. Sources nothing consumes are
          your first cuts.
        </p>
      </div>
    </div>
  );
}

function TriageQueueCalc() {
  const [arrival, setArrival] = useState(60);
  const [aht, setAht] = useState(8);
  const [analysts, setAnalysts] = useState(12);
  const m = useMemo(() => {
    const serviceRatePerAnalyst = 60 / aht;
    const utilization = arrival / (analysts * serviceRatePerAnalyst);
    // Erlang-C style wait estimate (rough): Wq ≈ U/(1-U) / (s*μ - λ) when near stable
    const mu = analysts * serviceRatePerAnalyst;
    const stable = arrival < mu;
    const waitMin = stable ? (utilization / (1 - Math.min(0.95, utilization))) / (mu - arrival) * 60 : Infinity;
    return { utilization, waitMin, stable, mu };
  }, [arrival, aht, analysts]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Alert arrival rate" value={arrival} onChange={setArrival} unit="alerts/hour" />
        <Num label="Average handle time" value={aht} onChange={setAht} unit="min" />
        <Num label="Triage analysts" value={analysts} onChange={setAnalysts} />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["System capacity", `${m.mu.toFixed(0)} alerts/hour`],
          ["Utilization", m.stable ? `${(m.utilization * 100).toFixed(0)}%` : "unstable — alerts arrive faster than they're served"],
          ["Mean queue wait", m.stable ? `${m.waitMin.toFixed(1)} min` : "∞ (queue grows without bound)"],
          ["Headroom verdict", m.utilization < 0.7 ? "healthy" : m.utilization < 0.85 ? "fragile — P1 arrivals will blow through" : "saturated — wait explodes here"],
        ]} />
        <p className="text-xs text-muted-foreground">
          Erlang-C intuition: below ~70% utilization, adding one analyst cuts wait steeply; near 85%,
          wait explodes non-linearly. Capacity headroom is a control, not a luxury.
        </p>
      </div>
    </div>
  );
}

function ChainProbabilityCalc() {
  const [stages, setStages] = useState(9);
  const [pctScore3, setPctScore3] = useState(40);
  const [pctScore1, setPctScore1] = useState(30);
  const m = useMemo(() => {
    // Rough model: score 3-4 techniques detected with p=0.7 per stage,
    // score 1-2 with p=0.15, score 0 with p=0.03 (alert exists but routing broken).
    const covered = stages * pctScore3 / 100;
    const weak = stages * pctScore1 / 100;
    const blind = stages - covered - weak;
    const pCatchAll = Math.pow(0.7, covered) * Math.pow(0.15, weak) * Math.pow(0.03, Math.max(0, blind));
    // Probability adversary is noticed somewhere in chain:
    const pNoticed = 1 - Math.pow(0.9, weak + covered * 0.6) * Math.pow(0.997, blind);
    return { covered, weak, blind: Math.max(0, blind), pCatchAll, pNoticed };
  }, [stages, pctScore3, pctScore1]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Techniques in the threat chain" value={stages} onChange={setStages} />
        <Num label="Stage 3–4 coverage" value={pctScore3} onChange={setPctScore3} unit="%" />
        <Num label="Stage 1–2 coverage" value={pctScore1} onChange={setPctScore1} unit="%" />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["Stages tuned (3–4)", m.covered.toFixed(1)],
          ["Stages weak (1–2)", m.weak.toFixed(1)],
          ["Stages blind (0)", m.blind.toFixed(1)],
          ["P(chain caught end-to-end)", `${(m.pCatchAll * 100).toFixed(1)}%`],
          ["P(adversary noticed somewhere)", `${(m.pNoticed * 100).toFixed(1)}%`],
        ]} />
        <p className="text-xs text-muted-foreground">
          Rough model, real intuition: a single blind stage (score 0) collapses end-to-end catch
          probability, and 'noticed somewhere' is dominated by your weak stages. This is why boring
          coverage beats exciting coverage.
        </p>
      </div>
    </div>
  );
}

function HuntCostCalc() {
  const [hunters, setHunters] = useState(2);
  const [hoursWeek, setHoursWeek] = useState(8);
  const [rate, setRate] = useState(110);
  const [scenarios, setScenarios] = useState(12);
  const m = useMemo(() => {
    const monthly = hunters * hoursWeek * 4.3 * rate;
    const perScenario = monthly / Math.max(1, scenarios);
    const perTechnique = perScenario / 5;
    return { monthly, perScenario, perTechnique };
  }, [hunters, hoursWeek, rate, scenarios]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Hunters (FTE fraction combined)" value={hunters} onChange={setHunters} step={0.5} />
        <Num label="Hunt hours per hunter" value={hoursWeek} onChange={setHoursWeek} unit="h/week" />
        <Num label="Loaded hourly cost" value={rate} onChange={setRate} unit="$/h" />
        <Num label="Simulation scenarios per month" value={scenarios} onChange={setScenarios} />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["Monthly program cost", `$${m.monthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
          ["Cost per scenario", `$${m.perScenario.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
          ["Cost per technique tested (~5/scenario)", `$${m.perTechnique.toLocaleString(undefined, { maximumFractionDigits: 0 })}`],
        ]} />
        <p className="text-xs text-muted-foreground">
          Compare against one breach's dwell cost, not against zero. The cheapest coverage gap to
          close is always the one a hunt closes with existing telemetry.
        </p>
      </div>
    </div>
  );
}

function BlindWindowCalc() {
  const [heartbeats, setHeartbeats] = useState(12);
  const [alertDelay, setAlertDelay] = useState(5);
  const [hosts, setHosts] = useState(2000);
  const [fleetFlap, setFleetFlap] = useState(4);
  const m = useMemo(() => {
    const detectSensorDeath = 60 / heartbeats + alertDelay;
    // Expected unnoticed deaths per month with naive per-host alerting:
    const falseAlarmNoise = hosts * fleetFlap;
    const trustedDetect = detectSensorDeath;
    return { detectSensorDeath, falseAlarmNoise, trustedDetect };
  }, [heartbeats, alertDelay, hosts, fleetFlap]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Heartbeats per host" value={heartbeats} onChange={setHeartbeats} unit="per hour" />
        <Num label="Alert pipeline delay" value={alertDelay} onChange={setAlertDelay} unit="min" />
        <Num label="Fleet size" value={hosts} onChange={setHosts} />
        <Num label="Agent flap events per host per month" value={fleetFlap} onChange={setFleetFlap} step={0.5} />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["Blind window before death is noticed", `${m.trustedDetect.toFixed(0)} min (off-host heartbeat monitoring)`],
          ["Noise if hosts self-report", `${m.falseAlarmNoise.toLocaleString()} events/month — nobody reads that`],
        ]} />
        <p className="text-xs text-muted-foreground">
          The counter to impairment is silence detection from a place the endpoint cannot lie to:
          ship heartbeats off-host and alert on absence. Self-reported health is the adversary's
          report, not yours.
        </p>
      </div>
    </div>
  );
}

export function SocCalculators() {
  return (
    <Tabs defaultValue="logs">
      <TabsList className="flex-wrap">
        <TabsTrigger value="logs">Log volume</TabsTrigger>
        <TabsTrigger value="queue">Triage queue</TabsTrigger>
        <TabsTrigger value="chain">Chain probability</TabsTrigger>
        <TabsTrigger value="hunt">Hunt cost</TabsTrigger>
        <TabsTrigger value="blind">Blind window</TabsTrigger>
      </TabsList>
      <TabsContent value="logs">
        <Card><CardHeader><CardTitle>Log volume & retention planner</CardTitle><CardDescription>Events → GB → dollars, by tier.</CardDescription></CardHeader><CardContent><LogVolumeCalc /></CardContent></Card>
      </TabsContent>
      <TabsContent value="queue">
        <Card><CardHeader><CardTitle>Triage queue (Erlang-C intuition)</CardTitle><CardDescription>Staffing vs wait time, and where it explodes.</CardDescription></CardHeader><CardContent><TriageQueueCalc /></CardContent></Card>
      </TabsContent>
      <TabsContent value="chain">
        <Card><CardHeader><CardTitle>Chain-detection probability</CardTitle><CardDescription>Coverage scores → the odds the chain is noticed.</CardDescription></CardHeader><CardContent><ChainProbabilityCalc /></CardContent></Card>
      </TabsContent>
      <TabsContent value="hunt">
        <Card><CardHeader><CardTitle>Hunt & simulation cost</CardTitle><CardDescription>What a purple cadence costs per technique tested.</CardDescription></CardHeader><CardContent><HuntCostCalc /></CardContent></Card>
      </TabsContent>
      <TabsContent value="blind">
        <Card><CardHeader><CardTitle>Blind-window calculator</CardTitle><CardDescription>How long sensor death goes unnoticed.</CardDescription></CardHeader><CardContent><BlindWindowCalc /></CardContent></Card>
      </TabsContent>
    </Tabs>
  );
}
