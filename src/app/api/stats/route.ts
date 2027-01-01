import { NextResponse } from "next/server";
import { siteStats } from "@/lib/repo";

export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await siteStats();
  return NextResponse.json(stats);
}
