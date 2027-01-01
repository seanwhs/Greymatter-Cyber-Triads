import { NextResponse } from "next/server";
import { leaderboard } from "@/lib/repo";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await leaderboard(25);
  return NextResponse.json(result);
}
