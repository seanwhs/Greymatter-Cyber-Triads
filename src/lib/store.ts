/**
 * Demo store — an in-memory stand-in used when DATABASE_URL is not set.
 * Same operations as the Drizzle repository so API routes don't fork.
 * Data is lost on process restart; that is the documented trade-off of
 * running without a database (see docs/architecture/data-architecture.md).
 */

interface UserRow {
  id: number;
  clerkUserId: string;
  handle: string;
  email: string | null;
  createdAt: Date;
  lastSeenAt: Date;
}

interface LessonRow {
  userId: number;
  lessonSlug: string;
  track: string;
  stage: number;
  completedAt: Date;
}

interface QuizRow {
  userId: number;
  topic: string;
  mode: string;
  score: number;
  total: number;
  xpAwarded: number;
  createdAt: Date;
}

interface KataRow {
  userId: number;
  kataSlug: string;
  artifacts: { id: string; label: string; done: boolean }[];
  approved: number;
  xpAwarded: number;
  submittedAt: Date;
}

class DemoStore {
  private users = new Map<string, UserRow>();
  private lessons = new Map<string, LessonRow>(); // `${userId}:${slug}`
  private quizzes: QuizRow[] = [];
  private katas = new Map<string, KataRow>(); // `${userId}:${slug}`
  private nextId = 1;

  upsertUser(clerkUserId: string, handle: string, email?: string | null): UserRow {
    let u = this.users.get(clerkUserId);
    if (!u) {
      u = { id: this.nextId++, clerkUserId, handle, email: email ?? null, createdAt: new Date(), lastSeenAt: new Date() };
      this.users.set(clerkUserId, u);
    } else {
      u.lastSeenAt = new Date();
      if (handle) u.handle = handle;
      if (email) u.email = email;
    }
    return u;
  }

  getUser(clerkUserId: string) {
    return this.users.get(clerkUserId) ?? null;
  }

  insertLesson(userId: number, slug: string, track: string, stage: number): boolean {
    const key = `${userId}:${slug}`;
    if (this.lessons.has(key)) return false;
    this.lessons.set(key, { userId, lessonSlug: slug, track, stage, completedAt: new Date() });
    return true;
  }

  listLessons(userId: number): LessonRow[] {
    return [...this.lessons.values()].filter((r) => r.userId === userId);
  }

  insertQuiz(userId: number, topic: string, mode: string, score: number, total: number, xpAwarded: number) {
    const row: QuizRow = { userId, topic, mode, score, total, xpAwarded, createdAt: new Date() };
    this.quizzes.push(row);
    return row;
  }

  firstPassingQuiz(userId: number, topic: string, threshold: number): boolean {
    return this.quizzes.some(
      (r) => r.userId === userId && r.topic === topic && r.total > 0 && r.score / r.total >= threshold,
    );
  }

  listQuizzes(userId: number): QuizRow[] {
    return this.quizzes.filter((r) => r.userId === userId);
  }

  insertKata(userId: number, slug: string, artifacts: KataRow["artifacts"], approved: boolean, xpAwarded: number): boolean {
    const key = `${userId}:${slug}`;
    const existing = this.katas.get(key);
    if (existing) {
      existing.artifacts = artifacts;
      if (approved && !existing.approved) {
        existing.approved = 1;
        existing.xpAwarded = xpAwarded;
        existing.submittedAt = new Date();
        return true; // first approval awards XP
      }
      return false;
    }
    this.katas.set(key, { userId, kataSlug: slug, artifacts, approved: approved ? 1 : 0, xpAwarded: approved ? xpAwarded : 0, submittedAt: new Date() });
    return approved;
  }

  listKatas(userId: number): KataRow[] {
    return [...this.katas.values()].filter((r) => r.userId === userId);
  }

  leaderboard(limit: number) {
    const byUser = new Map<number, { handle: string; xp: number }>();
    for (const u of this.users.values()) byUser.set(u.id, { handle: u.handle, xp: 0 });
    for (const l of this.lessons.values()) {
      const row = byUser.get(l.userId);
      if (row) row.xp += 15;
    }
    for (const q of this.quizzes) {
      const row = byUser.get(q.userId);
      if (row) row.xp += q.xpAwarded;
    }
    for (const k of this.katas.values()) {
      const row = byUser.get(k.userId);
      if (row) row.xp += k.xpAwarded;
    }
    return [...byUser.values()].sort((a, b) => b.xp - a.xp).slice(0, limit);
  }

  stats() {
    const users = this.users.size;
    let lessons = 0;
    for (const _ of this.lessons.keys()) lessons++;
    return { users, lessons, quizRuns: this.quizzes.length, katas: this.katas.size };
  }
}

const g = globalThis as unknown as { __gmDemoStore?: DemoStore };
export const demoStore = (g.__gmDemoStore ||= new DemoStore());
