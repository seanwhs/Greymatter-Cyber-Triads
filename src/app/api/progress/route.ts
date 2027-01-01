import { NextResponse } from "next/server";
import { z } from "zod";
import { getIdentity } from "@/lib/auth";
import { getProgress, completeLesson } from "@/lib/repo";
import { lessonBySlug } from "@/content/lessons";

export const dynamic = "force-dynamic";

const bodySchema = z.object({ slug: z.string().min(1).max(100) });

export async function GET() {
  const { userId } = await getIdentity();
  if (!userId) return NextResponse.json({ authed: false }, { status: 200 });
  const progress = await getProgress(userId);
  return NextResponse.json({ authed: true, ...progress });
}

export async function POST(req: Request) {
  const { userId } = await getIdentity();
  if (!userId) return NextResponse.json({ error: "not signed in" }, { status: 401 });
  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }
  if (!lessonBySlug[parsed.slug]) {
    return NextResponse.json({ error: "unknown lesson" }, { status: 404 });
  }
  const { first } = await completeLesson(userId, parsed.slug);
  return NextResponse.json({ ok: true, first, xpAwarded: first ? 15 : 0 });
}
