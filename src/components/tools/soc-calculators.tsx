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

function AgentBlastRadiusCalc() {
  const [agents, setAgents] = useState(8);
  const [avgTools, setAvgTools] = useState(6);
  const [sensitiveTools, setSensitiveTools] = useState(2);
  const [untrustedPct, setUntrustedPct] = useState(40);
  const [egressPct, setEgressPct] = useState(25);
  const m = useMemo(() => {
    // Sessions per week per agent where all three trifecta legs could meet.
    const sessionsWeek = agents * 200;
    const trifectaExposure = agents * (untrustedPct / 100) * (sensitiveTools > 0 ? 1 : 0) * (egressPct / 100);
    const exposedSessions = sessionsWeek * (untrustedPct / 100) * (egressPct / 100);
    const monitoredTools = agents * avgTools;
    const unmonitoredSensitive = Math.max(0, sensitiveTools * agents - monitoredTools * 0.8);
    return { sessionsWeek, trifectaExposure, exposedSessions, unmonitoredSensitive };
  }, [agents, avgTools, sensitiveTools, untrustedPct, egressPct]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Agents in the estate" value={agents} onChange={setAgents} />
        <Num label="Average tools per agent" value={avgTools} onChange={setAvgTools} />
        <Num label="Sensitive tools per agent (payments, mail, secrets)" value={sensitiveTools} onChange={setSensitiveTools} />
        <Num label="Sessions that read untrusted content" value={untrustedPct} onChange={setUntrustedPct} unit="%" />
        <Num label="Sessions with external egress capability" value={egressPct} onChange={setEgressPct} unit="%" />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["Estimated agent sessions / week", m.sessionsWeek.toLocaleString()],
          ["Agents meeting the trifecta shape", m.trifectaExposure.toFixed(1)],
          ["Trifecta-exposed sessions / week", m.exposedSessions.toFixed(0)],
          ["Verdict", m.trifectaExposure > 3 ? "urgent — inject exercises and the trifecta rule are this quarter's work" : m.trifectaExposure > 0 ? "elevated — score the AI quadrant before expanding tool scopes" : "contained — keep the surface map current"],
        ]} />
        <p className="text-xs text-muted-foreground">
          Rough exposure model from the authority triangle (r-ai-surface): untrusted input × sensitive
          access × external reach. The honest zero is a fleet where no agent holds both sensitive tools
          and egress while reading untrusted content — not a fleet you haven't mapped.
        </p>
      </div>
    </div>
  );
}

function PqcCountdownCalc() {
  const [services, setServices] = useState(120);
  const [legacyPct, setLegacyPct] = useState(60);
  const [wavesPerQuarter, setWavesPerQuarter] = useState(3);
  const [certDays, setCertDays] = useState(100);
  const m = useMemo(() => {
    const legacyServices = services * legacyPct / 100;
    const wavesNeeded = Math.ceil(legacyServices / Math.max(1, services * 0.2)); // ~20% of estate per wave
    const quarters = Math.ceil(wavesNeeded / Math.max(0.25, wavesPerQuarter));
    const renewalsPerYear = services * (365 / Math.max(1, certDays));
    const renewalsPerWeek = renewalsPerYear / 52;
    const automationVerdict = renewalsPerWeek > 20 ? "automation mandatory — manual renewal is an outage calendar" : renewalsPerWeek > 5 ? "automation strongly advised" : "manageable — start automating anyway";
    return { legacyServices, wavesNeeded, quarters, renewalsPerWeek, automationVerdict };
  }, [services, legacyPct, wavesPerQuarter, certDays]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Services in the crypto inventory" value={services} onChange={setServices} />
        <Num label="Still on legacy key exchange" value={legacyPct} onChange={setLegacyPct} unit="%" />
        <Num label="Waves per quarter (each ~20% of estate)" value={wavesPerQuarter} onChange={setWavesPerQuarter} step={0.5} />
        <Num label="Current certificate lifetime" value={certDays} onChange={setCertDays} unit="days" />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["Services still legacy", m.legacyServices.toFixed(0)],
          ["Waves to complete", String(m.wavesNeeded)],
          ["Quarters at this cadence", String(m.quarters)],
          ["Certificate renewals / week", m.renewalsPerWeek.toFixed(1)],
          ["Automation verdict", m.automationVerdict],
        ]} />
        <p className="text-xs text-muted-foreground">
          The CA/Browser schedule (200 days Mar 2026 → 100 Mar 2027 → 47 by 2029) makes renewal
          automation a deadline, not an aspiration; HNDL makes every legacy quarter a capture
          opportunity for the adversary. Waves are retest units — score them.
        </p>
      </div>
    </div>
  );
}

function DetectionDebtCalc() {
  const [rules, setRules] = useState(450);
  const [ownerlessPct, setOwnerlessPct] = useState(30);
  const [retestPct, setRetestPct] = useState(40);
  const [platformUpdates, setPlatformUpdates] = useState(4);
  const m = useMemo(() => {
    const ownerless = rules * ownerlessPct / 100;
    const untested = rules * (1 - retestPct / 100);
    // Decay: each platform update silently degrades rules touching that platform.
    const decayPerYear = rules * (1 - Math.pow(0.97, platformUpdates)) * 3;
    const debt = ownerless + untested * 0.5 + decayPerYear;
    const verdict = debt / rules > 0.6 ? "critical — the rule set is folklore, not detection" : debt / rules > 0.35 ? "degrading — schedule a retest sprint before expanding" : "healthy — keep the debt list current";
    return { ownerless, untested, decayPerYear, debt, verdict };
  }, [rules, ownerlessPct, retestPct, platformUpdates]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <Num label="Rules in the detection inventory" value={rules} onChange={setRules} step={10} />
        <Num label="Rules without a named owner" value={ownerlessPct} onChange={setOwnerlessPct} unit="%" />
        <Num label="Rules retested in the last two quarters" value={retestPct} onChange={setRetestPct} unit="%" />
        <Num label="Platform updates per year touching the estate" value={platformUpdates} onChange={setPlatformUpdates} />
      </div>
      <div className="space-y-3">
        <Out rows={[
          ["Ownerless rules", m.ownerless.toFixed(0)],
          ["Untested rules (2 quarters)", m.untested.toFixed(0)],
          ["Estimated silent decay / year", m.decayPerYear.toFixed(0)],
          ["Debt ratio", `${((m.debt / rules) * 100).toFixed(0)}%`],
          ["Verdict", m.verdict],
        ]} />
        <p className="text-xs text-muted-foreground">
          Detection debt compounds silently: estate and platform changes degrade rules that were
          honest when written. The debt list (owner, last retest, FP family, next review) is the
          counter-practice — unscored rules are loans against the incident that finds them.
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
        <TabsTrigger value="agent">Agent blast radius</TabsTrigger>
        <TabsTrigger value="pqc">PQC countdown</TabsTrigger>
        <TabsTrigger value="debt">Detection debt</TabsTrigger>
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
      <TabsContent value="agent">
        <Card><CardHeader><CardTitle>Agent blast radius</CardTitle><CardDescription>Authority-triangle exposure across the AI estate.</CardDescription></CardHeader><CardContent><AgentBlastRadiusCalc /></CardContent></Card>
      </TabsContent>
      <TabsContent value="pqc">
        <Card><CardHeader><CardTitle>PQC countdown</CardTitle><CardDescription>Waves to done, quarters at this cadence, renewal load.</CardDescription></CardHeader><CardContent><PqcCountdownCalc /></CardContent></Card>
      </TabsContent>
      <TabsContent value="debt">
        <Card><CardHeader><CardTitle>Detection debt</CardTitle><CardDescription>Ownerless, untested, and silently decayed — the rule set's real state.</CardDescription></CardHeader><CardContent><DetectionDebtCalc /></CardContent></Card>
      </TabsContent>
    </Tabs>
  );
}
