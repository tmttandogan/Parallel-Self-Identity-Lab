"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Compass, GitFork, Orbit, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { demoScenario, storeInput } from "@/lib/simulation";

const nodes = [
  { label: "Steady Build", x: "10%", y: "26%", color: "bg-primary", score: "74 fit" },
  { label: "Bold Leap", x: "68%", y: "18%", color: "bg-accent", score: "88 upside" },
  { label: "Strategic Shift", x: "43%", y: "60%", color: "bg-secondary", score: "42 regret" },
  { label: "Shadow Move", x: "68%", y: "70%", color: "bg-rose-400", score: "rare path" }
];

export default function LandingPage() {
  const router = useRouter();
  const [isLaunching, setIsLaunching] = useState(false);

  function runDemo() {
    setIsLaunching(true);
    storeInput(demoScenario);
    window.setTimeout(() => router.push("/results"), 850);
  }

  return (
    <AppShell>
      <section className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[1fr_1.04fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-md border border-primary/25 bg-primary/10 px-3 py-2 text-sm font-medium text-primary shadow-glow">
            <Sparkles className="h-4 w-4" />
            Decision intelligence for the selves you could become
          </div>
          <h1 className="max-w-4xl text-balance text-5xl font-semibold tracking-normal text-foreground sm:text-6xl lg:text-7xl">
            Parallel-Self: Identity Lab
          </h1>
          <p className="mt-5 max-w-3xl text-balance text-2xl font-medium leading-9 text-slate-100 sm:text-3xl sm:leading-10">
            See the future your next self is trying to build.
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Simulate a high-stakes choice across risk, regret, reward, and identity. The result is
            not a prediction. It is a sharper way to decide who you are becoming.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={runDemo} disabled={isLaunching}>
              <Play className="h-5 w-5" />
              {isLaunching ? "Loading demo" : "Run demo simulation"}
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/simulate">
                Build custom scenario
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ["120", "modeled timelines"],
              ["4", "identity variants"],
              ["9", "decision signals"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-background/45 p-4 text-center backdrop-blur-xl sm:text-left">
                <div className="text-3xl font-semibold tracking-tight">{value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="relative min-h-[430px] sm:min-h-[560px]"
        >
          <div className="absolute inset-0 rounded-lg border border-white/10 bg-card/55 shadow-panel backdrop-blur-xl" />
          <div className="absolute inset-x-10 top-8 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 640 540" fill="none">
            <path d="M96 160 C220 70 364 140 462 112" stroke="rgba(34,211,238,0.55)" strokeWidth="2.5" />
            <path d="M96 160 C220 250 285 360 310 334" stroke="rgba(52,211,153,0.5)" strokeWidth="2.5" />
            <path d="M310 334 C420 270 484 300 525 390" stroke="rgba(251,191,36,0.5)" strokeWidth="2.5" />
            <path d="M462 112 C560 190 558 286 525 390" stroke="rgba(251,113,133,0.42)" strokeWidth="2.5" strokeDasharray="7 8" />
          </svg>
          {nodes.map((node, index) => (
            <motion.div
              key={node.label}
              className="absolute"
              style={{ left: node.x, top: node.y }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="min-w-32 rounded-lg border border-white/10 bg-background/80 p-3 shadow-glow backdrop-blur sm:min-w-36 sm:p-4">
                <span className={`mb-3 block h-3 w-3 rounded-full ${node.color}`} />
                <div className="font-semibold">{node.label}</div>
                <div className="mt-1 text-xs text-muted-foreground">{node.score}</div>
              </div>
            </motion.div>
          ))}
          <Card className="absolute bottom-4 left-4 right-4 bg-background/72 sm:bottom-6 sm:left-6 sm:right-6">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                Future Map Online
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <Compass className="h-5 w-5 text-secondary" />
                <span className="text-sm text-muted-foreground">Best-fit paths</span>
              </div>
              <div className="flex items-center gap-3">
                <GitFork className="h-5 w-5 text-accent" />
                <span className="text-sm text-muted-foreground">Unusual advantages</span>
              </div>
              <div className="flex items-center gap-3">
                <Orbit className="h-5 w-5 text-rose-300" />
                <span className="text-sm text-muted-foreground">Regret forecast</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </AppShell>
  );
}
