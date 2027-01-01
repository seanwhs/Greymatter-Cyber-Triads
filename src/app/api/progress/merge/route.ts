import { NextResponse } from "next/server";
import { z } from "zod";
import { getIdentity } from "@/lib/auth";
import { mergeGuestProgress } from "@/lib/repo";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  completedLessons: z.array(z.string().max(100)).max(200).optional(),
  passedQuizTopics: z.array(z.string().max(100)).max(200).optional(),
  approvedKatas: z.array(z.string().max(100)).max(100).optional(),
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
  const result = await mergeGuestProgress(userId, parsed);
  return NextResponse.json({ ok: true, ...result });
}
