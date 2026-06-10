"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FileSearch, Gauge, Gavel, Upload } from "lucide-react";
import { checkHealth } from "@/lib/api";

const navItems = [
  { href: "/upload", label: "Upload", icon: Upload, emoji: "📤" },
  { href: "/ask", label: "Ask", icon: FileSearch, emoji: "💬" },
  { href: "/reviews", label: "Reviews", icon: Gavel, emoji: "⚖️" },
  { href: "/evals", label: "Evals", icon: Gauge, emoji: "📊" }
];

export function AppNav() {
  const pathname = usePathname();
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    async function pollHealth() {
      const healthy = await checkHealth();
      if (active) setIsOnline(healthy);
    }

    pollHealth();
    const interval = window.setInterval(pollHealth, 30000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="hidden items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink/65 md:flex">
        <span
          className={`h-2 w-2 rounded-full ${isOnline === null ? "bg-amber" : isOnline ? "bg-moss" : "bg-terracotta"}`}
          aria-hidden="true"
        />
        {isOnline === null ? "Checking API" : isOnline ? "🟢 API online" : "🔴 API offline"}
      </div>
      <nav className="flex items-center gap-1" aria-label="Primary">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`focus-ring flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition ${
                isActive
                  ? "bg-gradient-to-br from-peach/30 to-sage/20 text-ink shadow-card ring-1 ring-line"
                  : "text-ink/75 hover:bg-paper hover:text-ink"
              }`}
            >
              <Icon className="h-4 w-4 sm:hidden" aria-hidden="true" />
              <span className="hidden md:inline" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="hidden sm:inline">{item.label}</span>
              <span className="sr-only sm:hidden">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
