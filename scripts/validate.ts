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
import { duelCards, signalCases, chainCases, golfHoles } from "../src/content/games";
import { attackTactics, attackById } from "../src/content/attack";
import { glossary } from "../src/content/glossary";
import { casebook } from "../src/content/casebook";
import { badges } from "../src/content/badges";
import { tracks, levels } from "../src/content/tracks";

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
  if (redLessons.length === 18 && blueLessons.length === 18 && purpleLessons.length === 18) {
    ok("18 lessons per track");
  } else bad(`track counts red=${redLessons.length} blue=${blueLessons.length} purple=${purpleLessons.length} (want 18/18/18)`);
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
  if (triadQuiz.length === 30) ok("30 cross-triad arena questions");
  else bad(`triad quiz count ${triadQuiz.length} ≠ 30`);
}

// 3. XP identity
{
  // Max XP: 54 lessons × 15 + 54 quiz passes × 10 + 12 katas × 25
  const maxXP = 54 * 15 + 54 * 10 + 12 * 25;
  const top = levels[levels.length - 1].min;
  top === maxXP ? ok(`XP identity holds: Triad Master at ${top} = 54×15 + 54×10 + 12×25`) : bad(`XP mismatch: top level ${top} ≠ max ${maxXP}`);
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
  perTrack.every((n) => n === 4) ? ok("4 katas per track") : bad(`kata track distribution ${perTrack}`);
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
  attackTactics.length === 14 ? ok("14 ATT&CK tactics") : bad(`tactics ${attackTactics.length} ≠ 14`);
  for (const t of attackTactics) {
    for (const [id] of t.techniques) if (!/^T\d{4}(\.\d{3})?$/.test(id)) bad(`suspicious technique id: ${id}`);
  }
  glossary.length >= 100 ? ok(`${glossary.length} glossary terms`) : bad(`glossary ${glossary.length} < 100`);
  casebook.length === 14 ? ok("14 casebook entries") : bad(`casebook ${casebook.length} ≠ 14`);
  casebook.every((c) => c.triad.red && c.triad.blue && c.triad.purple && c.reporting.length > 0) ? ok("casebook triad views complete") : bad("casebook entries missing triad views");
  badges.length === 12 ? ok(`${badges.length} badges`) : bad(`badges ${badges.length} ≠ 12`);
}

// 8. Track/stage consistency
{
  for (const t of tracks) {
    const lessons = allLessons.filter((l) => l.track === t.id);
    for (const stage of t.stages) {
      const n = lessons.filter((l) => l.stage === stage.id).length;
      if (n !== 3) bad(`track ${t.id} stage ${stage.id} has ${n} lessons (want 3)`);
    }
    if (t.stages.length !== 6) bad(`track ${t.id} stages ${t.stages.length} ≠ 6`);
  }
  ok("track/stage grid consistent (6 stages × 3 lessons per track)");
}

console.log(failures === 0 ? "\n✅ All content checks passed." : `\n❌ ${failures} content check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
