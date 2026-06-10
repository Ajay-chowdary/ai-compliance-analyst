import type { Metadata } from "next";
import Link from "next/link";
import { AppNav } from "@/components/app-nav";
import { DecorativeBlobs } from "@/components/ui/illustrations";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Compliance Analyst",
  description: "Agentic RAG platform with citation verification and human review"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <DecorativeBlobs />
        <div className="relative min-h-screen">
          <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-5 sm:py-4">
              <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight text-ink sm:text-lg">
                <span className="text-xl" aria-hidden="true">
                  🛡️
                </span>
                AI Compliance Analyst
              </Link>
              <AppNav />
            </div>
          </header>
          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-5 sm:py-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
