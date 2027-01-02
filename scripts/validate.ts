#!/usr/bin/env node
/**
 * Content integrity gate — runs in CI before build.
 * Checks: unique slugs, XP identity, quiz coverage, related-links resolution,
 * kata/path/game data shape, and cross-triad view completeness.
 */
import { allLessons, lessonBySlug } from "../src/content/lessons";
import { redLessons } from "../src/content/lessons/red";
import { blueLessons } from "../src/content/lessons/blue";
import { purpleLessons } from "../src/content/lessons/purple";
import { allQuiz, triadQuiz } from "../src/content/quiz";
import { katas, kataBySlug } from "../src/content/katas";
import { paths } from "../src/content/paths";
import { duelCards, signalCases, chainCases, golfHoles, trifectaCases, migrationScenarios } from "../src/content/games";
import { attackTactics, attackById } from "../src/content/attack";
import { glossary } from "../src/content/glossary";
import { casebook } from "../src/content/casebook";
import { badges } from "../src/content/badges";
import { tracks, levels } from "../src/content/tracks";
import { intelProfiles, profileById } from "../src/content/intel";
import { detectionRecipes, recipeById } from "../src/content/detections";
import { telemetrySources, telemetryById } from "../src/content/telemetry";
import { playbooks, playbookBySlug } from "../src/content/playbooks";
import { fieldNotes } from "../src/content/notes";
import { attributorCards, budgetScenarios } from "../src/content/games";

let failures = 0;
const ok = (msg: string) => console.log(`  ✓ ${msg}`);
const bad = (msg: string) => {
  console.error(`  ✗ ${msg}`);
  failures++;
};

console.log("Greymatter Cyber Triads — content validation");

// 1. Lesson integrity
{
  const slugs = allLessons.map((l) => l.slug);
  const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  dupes.length === 0 ? ok(`${slugs.length} lessons, all slugs unique`) : bad(`duplicate lesson slugs: ${dupes.join(", ")}`);

  for (const l of allLessons) {
    if (!l.sections?.length || !l.keyPoints?.length || !l.lab?.steps?.length) bad(`lesson ${l.slug} missing sections/keyPoints/lab`);
    if (!l.objectives?.length) bad(`lesson ${l.slug} missing objectives`);
    const crossKeys = Object.keys(l.cross ?? {});
    if (crossKeys.length < 2) bad(`lesson ${l.slug} needs ≥2 cross-triad views (has ${crossKeys.length})`);
    for (const r of l.related ?? []) if (!lessonBySlug[r]) bad(`lesson ${l.slug} related link broken: ${r}`);
    for (const [id] of l.attack?.techniques ?? []) if (!attackById[id]) bad(`lesson ${l.slug} cites unknown ATT&CK id: ${id}`);
    if (l.track !== "red" && l.track !== "blue" && l.track !== "purple") bad(`lesson ${l.slug} bad track`);
    if (!Number.isInteger(l.stage) || l.stage < 0 || l.stage > 5) bad(`lesson ${l.slug} bad stage`);
  }
  const extra = allLessons.length - (redLessons.length + blueLessons.length + purpleLessons.length);
  ok(`${redLessons.length} red + ${blueLessons.length} blue + ${purpleLessons.length} purple core lessons, plus ${extra} extension lessons`);
}

// 2. Quiz coverage
{
  const perLesson = new Map();
  for (const q of allQuiz) perLesson.set(q.topic, (perLesson.get(q.topic) || 0) + 1);
  const missing = allLessons.filter((l) => (perLesson.get(l.slug) || 0) < 5);
  missing.length === 0 ? ok(`quiz coverage ≥5 for every lesson (${allQuiz.length} total)`) : bad(`lessons with <5 questions: ${missing.map((m) => m.slug).join(", ")}`);
  for (const q of allQuiz) {
    if (!Array.isArray(q.o) || q.o.length < 3 || q.o.length > 5) bad(`quiz topic ${q.topic}: bad option count`);
    if (q.a < 0 || q.a >= q.o.length) bad(`quiz topic ${q.topic}: answer index out of range`);
    if (!q.w) bad(`quiz topic ${q.topic}: missing explanation`);
  }
  if (triadQuiz.length === 60) ok("60 cross-triad arena questions");
  else bad(`triad quiz count ${triadQuiz.length} ≠ 60`);
}

// 3. XP identity
{
  // Max XP: every lesson × 15 + every lesson quiz pass × 10 + every kata × 25
  const n = allLessons.length;
  const k = katas.length;
  const maxXP = n * 15 + n * 10 + k * 25;
  const top = levels[levels.length - 1].min;
  top === maxXP ? ok(`XP identity holds: Triad Master at ${top} = ${n}×15 + ${n}×10 + ${k}×25`) : bad(`XP mismatch: top level ${top} ≠ max ${maxXP}`);
}

// 4. Katas
{
  const ids = katas.map((k) => k.slug);
  const dupes = ids.filter((s, i) => ids.indexOf(s) !== i);
  dupes.length === 0 ? ok(`${ids.length} katas, unique`) : bad(`duplicate kata slugs: ${dupes}`);
  for (const k of katas) {
    const uniqueIds = new Set(k.deliverables.map((d) => d.id));
    if (uniqueIds.size !== k.deliverables.length) bad(`kata ${k.slug} has duplicate deliverable ids`);
    if (k.deliverables.length < 5) bad(`kata ${k.slug} needs ≥5 deliverables`);
  }
  const perTrack = ["red", "blue", "purple"].map((t) => katas.filter((k) => k.track === t).length);
  perTrack.every((n) => n === 6) ? ok("6 katas per track") : bad(`kata track distribution ${perTrack}`);
}

// 5. Paths
{
  for (const p of paths) {
    for (const step of p.steps) if (!lessonBySlug[step.ref]) bad(`path ${p.slug} references unknown lesson: ${step.ref}`);
  }
  ok(`${paths.length} role paths, all step refs resolve`);
}

// 6. Games
{
  duelCards.every((c) => c.moves.length === 3 && c.best >= 0 && c.best < 3 && c.why) ? ok(`${duelCards.length} duel cards valid`) : bad("duel cards malformed");
  signalCases.every((s) => (s.verdict === "suspicious" || s.verdict === "benign") && s.why) ? ok(`${signalCases.length} signal cases valid`) : bad("signal cases malformed");
  chainCases.every((c) => c.steps.length >= 4 && c.note) ? ok(`${chainCases.length} chain cases valid`) : bad("chain cases malformed");
  golfHoles.every((h) => h.options.length === 3 && h.best >= 0 && h.best < 3) ? ok(`${golfHoles.length} golf holes valid`) : bad("golf holes malformed");
}

// 7. Reference data
{
  attackTactics.length === 15 ? ok("15 ATT&CK tactics (v19 split: Stealth + Defense Impairment)") : bad(`tactics ${attackTactics.length} ≠ 15`);
  attackTactics.some((t) => t.id === "TA0112" && t.name === "Defense Impairment") ? ok("TA0112 Defense Impairment present") : bad("Defense Impairment tactic missing");
  for (const t of attackTactics) {
    for (const [id] of t.techniques) if (!/^T\d{4}(\.\d{3})?$/.test(id)) bad(`suspicious technique id: ${id}`);
  }
  glossary.length >= 100 ? ok(`${glossary.length} glossary terms`) : bad(`glossary ${glossary.length} < 100`);
  casebook.length === 36 ? ok("36 casebook entries") : bad(`casebook ${casebook.length} ≠ 36`);
  casebook.every((c) => c.triad.red && c.triad.blue && c.triad.purple && c.reporting.length > 0) ? ok("casebook triad views complete") : bad("casebook entries missing triad views");
  badges.length === 17 ? ok("17 badges") : bad(`badges ${badges.length} ≠ 17`);
}

// 8. Track/stage consistency
{
  for (const t of tracks) {
    const lessons = allLessons.filter((l) => l.track === t.id);
    for (const stage of t.stages) {
      const n = lessons.filter((l) => l.stage === stage.id).length;
      if (n < 3) bad(`track ${t.id} stage ${stage.id} has ${n} lessons (want at least 3)`);
    }
    if (t.stages.length !== 6) bad(`track ${t.id} stages ${t.stages.length} ≠ 6`);
  }
  ok("track/stage grid consistent (every stage has at least 3 lessons)");
}

// 9. Library modules (intel / detections / telemetry / playbooks / notes)
{
  const ids = intelProfiles.map((p) => p.id);
  ids.filter((x, i) => ids.indexOf(x) !== i).length === 0 ? ok(`${ids.length} intel profiles, unique ids`) : bad("duplicate intel ids");
  for (const p of intelProfiles) {
    if (!p.tradecraft.length || !p.detectionNotes.length || !p.emulationPlan.length || !p.sources.length) bad(`intel ${p.id}: empty sections`);
    for (const l of p.lessons) if (!lessonBySlug[l]) bad(`intel ${p.id} unknown lesson: ${l}`);
    for (const c of p.caseLinks) if (!casebook.some((x) => x.name === c)) bad(`intel ${p.id} unknown casebook link: ${c}`);
  }
  const rid = detectionRecipes.map((r) => r.id);
  rid.filter((x, i) => rid.indexOf(x) !== i).length === 0 && rid.length >= 20 ? ok(`${rid.length} detection recipes, unique`) : bad(`recipes ${rid.length}`);
  for (const r of detectionRecipes) {
    for (const t of r.techniques) if (!attackById[t]) bad(`recipe ${r.id} cites unknown ATT&CK id: ${t}`);
    for (const src of r.sources) if (!telemetryById[src]) bad(`recipe ${r.id} cites unknown telemetry: ${src}`);
    for (const pid of r.profiles) if (!profileById[pid]) bad(`recipe ${r.id} cites unknown profile: ${pid}`);
    if (r.lesson && !lessonBySlug[r.lesson]) bad(`recipe ${r.id} lesson ${r.lesson} missing`);
    if (!r.joins || !r.pitfalls || !r.fpNotes || !r.response) bad(`recipe ${r.id} missing fields`);
  }
  const tid = telemetrySources.map((t) => t.id);
  tid.filter((x, i) => tid.indexOf(x) !== i).length === 0 && tid.length >= 16 ? ok(`${tid.length} telemetry sources, unique`) : bad(`telemetry ${tid.length}`);
  for (const t of telemetrySources) {
    if (!t.keyEvents.length || !t.keyFields.length || !t.gotchas.length || !t.enables.length || !t.minEffort) bad(`telemetry ${t.id} thin`);
    for (const e of t.enables) if (e.startsWith("d-") && !recipeById[e]) bad(`telemetry ${t.id} enables unknown recipe ${e}`);
  }
  const pb = playbooks.map((x) => x.slug);
  pb.filter((x, i) => pb.indexOf(x) !== i).length === 0 && pb.length >= 8 ? ok(`${pb.length} drill playbooks`) : bad(`playbooks ${pb.length}`);
  for (const x of playbooks) {
    if (!playbookBySlug[x.slug]) bad(`playbook registry mismatch ${x.slug}`);
    if (!x.agenda.length || !x.successCriteria.length || !x.artifacts.length || !x.failureModes.length) bad(`playbook ${x.slug} thin`);
    for (const l of x.lessons) if (!lessonBySlug[l]) bad(`playbook ${x.slug} unknown lesson ${l}`);
  }
  const ns = fieldNotes.map((n) => n.slug);
  ns.filter((x, i) => ns.indexOf(x) !== i).length === 0 && ns.length >= 8 ? ok(`${ns.length} field notes`) : bad(`notes ${ns.length}`);
  for (const n of fieldNotes) if (!n.sections.length || !n.pull) bad(`note ${n.slug} thin`);
  glossary.length >= 240 ? ok(`${glossary.length} glossary terms (≥240)`) : bad(`glossary ${glossary.length} < 240`);
  intelProfiles.every((p) => ["espionage", "financial", "disruption", "mixed"].includes(p.motive)) ? ok("intel motives conform") : bad("bad intel motive");
}

// 10. New games
{
  attributorCards.length >= 12 ? ok(`${attributorCards.length} attribution cards`) : bad(`attribution cards ${attributorCards.length} < 12`);
  for (const c of attributorCards) {
    if (c.options.length !== 4 || c.best < 0 || c.best > 3) bad("attribution card shape");
    for (const o of c.options) if (!profileById[o.id]) bad(`attribution option references unknown profile ${o.id}`);
  }
  budgetScenarios.length >= 10 ? ok(`${budgetScenarios.length} budget scenarios`) : bad(`budget scenarios ${budgetScenarios.length} < 10`);
  for (const bsc of budgetScenarios) {
    if (bsc.options.length !== 3 || bsc.best < 0 || bsc.best > 2) bad(`budget scenario shape: ${bsc.scene.slice(0, 30)}`);
  }
  trifectaCases.length >= 16 ? ok(`${trifectaCases.length} agent-lockdown cases`) : bad(`trifecta cases ${trifectaCases.length} < 16`);
  for (const t of trifectaCases) {
    if (!["allow", "flag", "block"].includes(t.verdict) || !t.why) bad("trifecta case shape");
  }
  migrationScenarios.length >= 10 ? ok(`${migrationScenarios.length} migration-board scenarios`) : bad(`migration scenarios ${migrationScenarios.length} < 10`);
  for (const ms of migrationScenarios) {
    if (ms.options.length !== 3 || ms.best < 0 || ms.best > 2 || !ms.horizon) bad(`migration scenario shape: ${ms.scene.slice(0, 30)}`);
  }
}

console.log(failures === 0 ? "\n✅ All content checks passed." : `\n❌ ${failures} content check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
