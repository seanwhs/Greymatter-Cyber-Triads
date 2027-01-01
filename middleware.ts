import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import type { NextMiddleware } from "next/server";

/**
 * Clerk middleware, applied only when Clerk is configured. Without keys the
 * site runs in guest mode (localStorage progress) and middleware is a no-op,
 * so the app builds and serves with zero external services.
 */
const clerk = clerkMiddleware(() => NextResponse.next());

type MiddlewareArgs = Parameters<NextMiddleware>;

export default function middleware(...args: MiddlewareArgs) {
  const configured = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && !!process.env.CLERK_SECRET_KEY;
  if (!configured) return NextResponse.next();
  return clerk(args[0], args[1]);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
