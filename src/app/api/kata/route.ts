import { NextResponse } from "next/server";
import { z } from "zod";
import { getIdentity } from "@/lib/auth";
import { submitKata } from "@/lib/repo";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  slug: z.string().min(1).max(100),
  artifacts: z
    .array(z.object({ id: z.string().max(60), label: z.string().max(300).optional(), done: z.boolean() }))
    .max(20),
  note: z.string().max(2000).optional(),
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
  const { approved, xpAwarded } = await submitKata(userId, parsed.slug, parsed.artifacts, parsed.note);
  return NextResponse.json({ ok: true, approved, xpAwarded });
}
