import Link from "next/link";
import type { ReactNode } from "react";
import { GitBranch, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="future-grid pointer-events-none fixed inset-0 opacity-70" />
      <div className="noise-overlay pointer-events-none fixed inset-0" />
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary shadow-glow">
            <GitBranch className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Parallel-Self: Identity Lab
            </span>
            <span className="block text-xs text-muted-foreground">Decision intelligence for future selves</span>
          </span>
        </Link>
        <Button asChild variant="outline" size="sm">
          <Link href="/simulate">
            <Sparkles className="h-4 w-4" />
            Start
          </Link>
        </Button>
      </header>
      <div className="relative z-10">{children}</div>
    </main>
  );
}
