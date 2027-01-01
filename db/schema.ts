import {
  pgTable,
  text,
  integer,
  timestamp,
  jsonb,
  uniqueIndex,
  index,
  serial,
} from "drizzle-orm/pg-core";

/**
 * Greymatter Cyber Triads — application schema.
 *
 * Content (lessons, quizzes, katas, games) lives in typed TypeScript
 * modules under src/content and is NEVER read from the database.
 * The database stores only learner state: identity, progress, quiz
 * attempts, kata submissions and leaderboard aggregates.
 *
 * Users are provisioned from Clerk on first write (no webhook needed):
 * every API route derives the identity from the Clerk session, then
 * upserts a row here.
 */
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  clerkUserId: text("clerk_user_id").notNull().unique(),
  handle: text("handle").notNull(), // display name, editable
  email: text("email"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * Lesson completion. Idempotent: a (user, lesson) pair inserts once and
 * awards XP exactly once — enforced by the unique index below plus
 * ON CONFLICT DO NOTHING ... RETURNING in the API layer.
 */
export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonSlug: text("lesson_slug").notNull(),
    track: text("track").notNull(), // red | blue | purple
    stage: integer("stage").notNull().default(0),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("lesson_progress_user_slug_uq").on(t.userId, t.lessonSlug),
    index("lesson_progress_user_idx").on(t.userId),
  ],
);

/**
 * Quiz attempts. One row per completed quiz run (a set of answers over a
 * question set). `score`/`total` are stored for history; XP for a quiz is
 * awarded only on the FIRST passing run per lesson — enforced in code by
 * checking lessonProgress/quiz records before insert.
 */
export const quizAttempts = pgTable(
  "quiz_attempts",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    topic: text("topic").notNull(), // lesson slug or 'arena'
    mode: text("mode").notNull().default("lesson"), // lesson | arena | game
    score: integer("score").notNull(),
    total: integer("total").notNull(),
    xpAwarded: integer("xp_awarded").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("quiz_attempts_user_idx").on(t.userId)],
);

/**
 * Kata submissions: self-graded artifact checklists. The client posts the
 * artifact checklist state; the server recomputes validity (all required
 * artifacts checked) and awards XP once per kata.
 */
export const kataSubmissions = pgTable(
  "kata_submissions",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kataSlug: text("kata_slug").notNull(),
    artifacts: jsonb("artifacts").notNull(), // [{ id, label, done }]
    approved: integer("approved").notNull().default(0), // 0 | 1
    xpAwarded: integer("xp_awarded").notNull().default(0),
    submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("kata_submissions_user_slug_uq").on(t.userId, t.kataSlug)],
);

/**
 * Optional free-text field notes per kata (kept small, zod-validated).
 */
export const fieldNotes = pgTable("field_notes", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  kataSlug: text("kata_slug").notNull(),
  note: text("note").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type User = typeof users.$inferSelect;
export type LessonProgress = typeof lessonProgress.$inferSelect;
export type QuizAttempt = typeof quizAttempts.$inferSelect;
export type KataSubmission = typeof kataSubmissions.$inferSelect;
