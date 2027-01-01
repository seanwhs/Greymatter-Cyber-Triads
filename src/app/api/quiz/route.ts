import { NextResponse } from "next/server";
import { z } from "zod";
import { getIdentity } from "@/lib/auth";
import { recordQuiz } from "@/lib/repo";
import { allQuiz } from "@/content/quiz";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  topic: z.string().min(1).max(100),
  mode: z.enum(["lesson", "arena"]).default("lesson"),
  score: z.number().int().min(0).max(50),
  total: z.number().int().min(1).max(50),
});

export async function POST(req: Request) {
  const { userId } = await getIdentity();
  if (!userId) return NextResponse.json({ error: "not signed in" }, { status: 401 });
  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }
  const validTopic = parsed.mode === "lesson" ? !!allQuiz.some((q) => q.topic === parsed.topic) : parsed.topic === "arena";
  if (!validTopic) return NextResponse.json({ error: "unknown topic" }, { status: 404 });
  if (parsed.score > parsed.total) return NextResponse.json({ error: "score > total" }, { status: 400 });
  const { xpAwarded } = await recordQuiz(userId, parsed.topic, parsed.mode, parsed.score, parsed.total);
  return NextResponse.json({ ok: true, xpAwarded, passing: parsed.total > 0 && parsed.score / parsed.total >= 0.8 });
}
