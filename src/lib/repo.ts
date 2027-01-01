import { and, eq, desc } from "drizzle-orm";
import { tryDb, type Database } from "@db/index";
import { demoStore } from "./store";
import * as schema from "@db/schema";
import { lessonBySlug } from "@/content/lessons";
import { kataBySlug } from "@/content/katas";

/**
 * Repository: Drizzle + Neon when DATABASE_URL exists, in-memory demo store
 * otherwise. All award logic is idempotent — inserts use ON CONFLICT DO
 * NOTHING and XP is granted only on first insert / first approval (never
 * client-supplied).
 *
 * Runtime fallback: if a DB query fails (network blip, bad env), operations
 * degrade to the demo store instead of 500-ing the site.
 */

export type Artifacts = { id: string; label?: string; done: boolean }[];

const QUIZ_PASS = 0.8;

async function dbOr<T>(dbPath: (db: Database) => Promise<T>, demoPath: () => T): Promise<T> {
  const db = tryDb();
  if (!db) return demoPath();
  try {
    return await dbPath(db);
  } catch (err) {
    console.error("[repo] DB error — falling back to demo store:", err instanceof Error ? err.message : err);
    return demoPath();
  }
}

export async function upsertUser(clerkUserId: string, handle: string, email?: string | null) {
  return dbOr(
    async (db) => {
      const existing = await db.select().from(schema.users).where(eq(schema.users.clerkUserId, clerkUserId)).limit(1);
      if (existing.length) {
        await db
          .update(schema.users)
          .set({ lastSeenAt: new Date(), ...(handle ? { handle } : {}), ...(email ? { email } : {}) })
          .where(eq(schema.users.clerkUserId, clerkUserId));
        return existing[0];
      }
      const inserted = await db
        .insert(schema.users)
        .values({ clerkUserId, handle: handle || "Operator", email: email ?? null })
        .onConflictDoNothing({ target: schema.users.clerkUserId })
        .returning();
      if (inserted.length) return inserted[0];
      const again = await db.select().from(schema.users).where(eq(schema.users.clerkUserId, clerkUserId)).limit(1);
      return again[0];
    },
    () => demoStore.upsertUser(clerkUserId, handle || "Operator", email),
  );
}

export async function completeLesson(clerkUserId: string, slug: string) {
  const lesson = lessonBySlug[slug];
  if (!lesson) throw new Error("unknown lesson");
  const user = await upsertUser(clerkUserId, "", null);
  return dbOr(
    async (db) => {
      const inserted = await db
        .insert(schema.lessonProgress)
        .values({ userId: user.id, lessonSlug: slug, track: lesson.track, stage: lesson.stage })
        .onConflictDoNothing({ target: [schema.lessonProgress.userId, schema.lessonProgress.lessonSlug] })
        .returning();
      return { first: inserted.length > 0 };
    },
    () => ({ first: demoStore.insertLesson(user.id, slug, lesson.track, lesson.stage) }),
  );
}

export async function recordQuiz(clerkUserId: string, topic: string, mode: string, score: number, total: number) {
  const user = await upsertUser(clerkUserId, "", null);
  const ratio = total > 0 ? score / total : 0;
  const passing = ratio >= QUIZ_PASS && !!lessonBySlug[topic];
  return dbOr(
    async (db) => {
      let xpAwarded = 0;
      if (passing) {
        const prior = await db
          .select()
          .from(schema.quizAttempts)
          .where(and(eq(schema.quizAttempts.userId, user.id), eq(schema.quizAttempts.topic, topic)))
          .orderBy(desc(schema.quizAttempts.createdAt))
          .limit(50);
        const passedBefore = prior.some((r) => r.total > 0 && r.score / r.total >= QUIZ_PASS);
        if (!passedBefore) xpAwarded = 10;
      }
      await db.insert(schema.quizAttempts).values({ userId: user.id, topic, mode, score, total, xpAwarded });
      return { xpAwarded };
    },
    () => {
      let xpAwarded = 0;
      if (passing && !demoStore.firstPassingQuiz(user.id, topic, QUIZ_PASS)) xpAwarded = 10;
      demoStore.insertQuiz(user.id, topic, mode, score, total, xpAwarded);
      return { xpAwarded };
    },
  );
}

export async function submitKata(clerkUserId: string, slug: string, artifacts: Artifacts, note?: string) {
  const kata = kataBySlug[slug];
  if (!kata) throw new Error("unknown kata");
  const validIds = new Set(kata.deliverables.map((d) => d.id));
  const cleaned = artifacts
    .filter((a) => validIds.has(a.id) && typeof a.done === "boolean")
    .map((a) => ({ id: a.id, label: a.label ?? "", done: a.done }));
  const approved = cleaned.length === kata.deliverables.length && cleaned.every((a) => a.done);
  const user = await upsertUser(clerkUserId, "", null);
  return dbOr(
    async (db) => {
      const existing = await db
        .select()
        .from(schema.kataSubmissions)
        .where(and(eq(schema.kataSubmissions.userId, user.id), eq(schema.kataSubmissions.kataSlug, slug)))
        .limit(1);
      let xpAwarded = 0;
      if (existing.length) {
        const row = existing[0];
        const newlyApproved = approved && !row.approved;
        await db
          .update(schema.kataSubmissions)
          .set({
            artifacts: cleaned,
            approved: approved || row.approved ? 1 : 0,
            xpAwarded: newlyApproved ? 25 : row.xpAwarded,
            submittedAt: new Date(),
          })
          .where(eq(schema.kataSubmissions.id, row.id));
        if (newlyApproved) xpAwarded = 25;
      } else {
        await db
          .insert(schema.kataSubmissions)
          .values({ userId: user.id, kataSlug: slug, artifacts: cleaned, approved: approved ? 1 : 0, xpAwarded: approved ? 25 : 0 });
        if (approved) xpAwarded = 25;
      }
      if (note && note.length <= 2000) {
        await db.insert(schema.fieldNotes).values({ userId: user.id, kataSlug: slug, note });
      }
      return { approved, xpAwarded };
    },
    () => {
      const firstApproval = demoStore.insertKata(user.id, slug, cleaned, approved, 25);
      return { approved, xpAwarded: firstApproval ? 25 : 0 };
    },
  );
}

export async function getProgress(clerkUserId: string) {
  const user = await upsertUser(clerkUserId, "", null);
  return dbOr(
    async (db) => {
      const lessons = await db.select().from(schema.lessonProgress).where(eq(schema.lessonProgress.userId, user.id));
      const quizzes = await db.select().from(schema.quizAttempts).where(eq(schema.quizAttempts.userId, user.id)).orderBy(desc(schema.quizAttempts.createdAt)).limit(50);
      const katas = await db.select().from(schema.kataSubmissions).where(eq(schema.kataSubmissions.userId, user.id));
      return {
        handle: user.handle,
        completedLessons: lessons.map((l) => l.lessonSlug),
        passedQuizTopics: quizzes.filter((q) => q.total > 0 && q.score / q.total >= QUIZ_PASS).map((q) => q.topic),
        approvedKatas: katas.filter((k) => k.approved).map((k) => k.kataSlug),
        arenaCorrect: quizzes.filter((q) => q.mode === "arena").reduce((s, q) => s + q.score, 0),
        quizHistory: quizzes.slice(0, 20).map((q) => ({ topic: q.topic, score: q.score, total: q.total, at: q.createdAt.toISOString() })),
        store: "neon" as "neon" | "demo",
      };
    },
    () => {
      const lessons = demoStore.listLessons(user.id);
      const quizzes = demoStore.listQuizzes(user.id);
      const katas = demoStore.listKatas(user.id);
      return {
        handle: user.handle,
        completedLessons: lessons.map((l) => l.lessonSlug),
        passedQuizTopics: quizzes.filter((q) => q.total > 0 && q.score / q.total >= QUIZ_PASS).map((q) => q.topic),
        approvedKatas: katas.filter((k) => k.approved).map((k) => k.kataSlug),
        arenaCorrect: quizzes.filter((q) => q.mode === "arena").reduce((s, q) => s + q.score, 0),
        quizHistory: quizzes.slice(-20).map((q) => ({ topic: q.topic, score: q.score, total: q.total, at: q.createdAt.toISOString() })),
        store: "demo" as const,
      };
    },
  );
}

export async function leaderboard(limit = 25) {
  return dbOr(
    async (db) => {
      const users = await db.select().from(schema.users).limit(500);
      const lessons = await db.select().from(schema.lessonProgress);
      const quizzes = await db.select().from(schema.quizAttempts);
      const katas = await db.select().from(schema.kataSubmissions);
      const byUser = new Map<number, { handle: string; xp: number }>();
      for (const u of users) byUser.set(u.id, { handle: u.handle, xp: 0 });
      for (const l of lessons) {
        const row = byUser.get(l.userId);
        if (row) row.xp += 15;
      }
      for (const q of quizzes) {
        const row = byUser.get(q.userId);
        if (row) row.xp += q.xpAwarded;
      }
      for (const k of katas) {
        const row = byUser.get(k.userId);
        if (row) row.xp += k.xpAwarded;
      }
      return { rows: [...byUser.values()].sort((a, b) => b.xp - a.xp).slice(0, limit), store: "neon" as "neon" | "demo" };
    },
    () => ({ rows: demoStore.leaderboard(limit), store: "demo" as const }),
  );
}

export async function siteStats() {
  return dbOr(
    async (db) => {
      const users = await db.select({ id: schema.users.id }).from(schema.users);
      const lessons = await db.select({ id: schema.lessonProgress.id }).from(schema.lessonProgress);
      const quizzes = await db.select({ id: schema.quizAttempts.id }).from(schema.quizAttempts);
      const katas = await db.select({ id: schema.kataSubmissions.id }).from(schema.kataSubmissions);
      return { users: users.length, lessons: lessons.length, quizRuns: quizzes.length, katas: katas.length, store: "neon" as "neon" | "demo" };
    },
    () => ({ ...demoStore.stats(), store: "demo" as const }),
  );
}

export async function mergeGuestProgress(
  clerkUserId: string,
  guest: { completedLessons?: string[]; passedQuizTopics?: string[]; approvedKatas?: string[] },
) {
  let lessonsAwarded = 0;
  let quizzesAwarded = 0;
  let katasAwarded = 0;
  for (const slug of guest.completedLessons || []) {
    if (!lessonBySlug[slug]) continue;
    const r = await completeLesson(clerkUserId, slug);
    if (r.first) lessonsAwarded++;
  }
  for (const topic of guest.passedQuizTopics || []) {
    if (!lessonBySlug[topic]) continue;
    // Full-pass synthetic run: awards XP only when no prior passing run exists.
    const r = await recordQuiz(clerkUserId, topic, "lesson-merge", 1, 1);
    if (r.xpAwarded) quizzesAwarded++;
  }
  for (const slug of guest.approvedKatas || []) {
    if (!kataBySlug[slug]) continue;
    const kata = kataBySlug[slug];
    const allDone = kata.deliverables.map((d) => ({ id: d.id, label: d.label, done: true }));
    const r = await submitKata(clerkUserId, slug, allDone);
    if (r.xpAwarded) katasAwarded++;
  }
  return { mergedLessons: lessonsAwarded, mergedQuizzes: quizzesAwarded, mergedKatas: katasAwarded };
}
