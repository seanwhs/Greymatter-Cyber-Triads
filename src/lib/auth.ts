import { auth } from "@clerk/nextjs/server";

/**
 * Identity resolution for API routes.
 * - Clerk configured: return the session user id (null when signed out).
 * - Clerk not configured: return a stable demo identity so the site is
 *   fully functional locally and in preview without any keys (writes go
 *   to the in-memory demo store; restarts reset it).
 *
 * Security note: when Clerk IS configured but the session is missing,
 * userId is null and all write routes must 401 — demo identity is only
 * ever issued when Clerk is entirely unconfigured.
 */
export async function getIdentity(): Promise<{ userId: string | null; demo: boolean }> {
  const configured = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && !!process.env.CLERK_SECRET_KEY;
  if (!configured) return { userId: "demo-user", demo: true };
  const { userId } = await auth();
  return { userId, demo: false };
}

export function clerkConfigured() {
  return !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && !!process.env.CLERK_SECRET_KEY;
}
