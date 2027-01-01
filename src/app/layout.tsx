import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ProgressProvider } from "@/hooks/use-progress";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

export const metadata: Metadata = {
  title: {
    default: "Greymatter Cyber Triads — one school for red, blue & purple teams",
    template: "%s · Greymatter Cyber Triads",
  },
  description:
    "A full-stack school for the three sides of cyber defense: adversary emulation (red), defense engineering (blue), and the hunting loop that connects them (purple).",
  keywords: ["cybersecurity training", "red team", "blue team", "purple team", "threat hunting", "detection engineering", "ATT&CK"],
};

/**
 * ClerkProvider renders only when keys exist; importing it without keys is
 * safe, rendering it without them is not — this gate is the whole trick
 * behind "runs with zero external services".
 */
function ClerkShell({ children }: { children: React.ReactNode }) {
  const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (clerkEnabled) return <ClerkProvider>{children}</ClerkProvider>;
  return <>{children}</>;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <ClerkShell>
          <ProgressProvider>
            <SiteHeader />
            <main className="min-h-[70vh]">{children}</main>
            <SiteFooter />
          </ProgressProvider>
        </ClerkShell>
      </body>
    </html>
  );
}
