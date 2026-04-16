"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BriefcaseBusiness,
  Clock3,
  Eye,
  GitCompare,
  Layers3,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  UserRoundCog
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { IdentityRadar, RegretBarChart, RiskRewardChart } from "@/components/charts";
import { MetricCard } from "@/components/metric-card";
import { TimelineCard } from "@/components/timeline-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  defaultInput,
  demoScenario,
  getStoredInput,
  hasStoredInput,
  runSimulation,
  SimulationInput,
  storeInput
} from "@/lib/simulation";

const shadowIcons = {
  "job + side project": BriefcaseBusiness,
  "delay decision": Clock3,
  "hybrid path": Layers3
};

const identityLabels = {
  "Current Self": "Current self",
  "High Discipline Self": "Disciplined self",
  "High Confidence Self": "Confident self",
  "High Risk Self": "Risk-taking self"
};

export default function ResultsPage() {
  const [input, setInput] = useState<SimulationInput>(defaultInput);
  const [hasInput, setHasInput] = useState<boolean | null>(null);

  useEffect(() => {
    const stored = hasStoredInput();
    setHasInput(stored);
    if (stored) {
      setInput(getStoredInput());
    }
  }, []);

  const result = useMemo(() => runSimulation(input), [input]);
  const best = result.bestPaths[0];
  const shadow = result.shadowPaths[0] ?? result.bestPaths[2];
  const averageRegret = Math.round(
    result.timelines.reduce((sum, timeline) => sum + timeline.regretScore, 0) / result.timelines.length
  );

  function runDemo() {
    storeInput(demoScenario);
    setInput(demoScenario);
    setHasInput(true);
  }

  if (hasInput === null) {
    return (
      <AppShell>
        <section className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-3xl place-items-center px-4 pb-20 pt-8 sm:px-6 lg:px-8">
          <Card className="w-full">
            <CardHeader className="text-center">
              <CardTitle>Preparing dashboard</CardTitle>
              <CardDescription>Checking for a saved future map.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {["Loading scenario", "Preparing charts", "Checking timeline state"].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-background/45 p-4 text-sm text-slate-300">
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </AppShell>
    );
  }

  if (hasInput === false) {
    return (
      <AppShell>
        <section className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-4xl place-items-center px-4 pb-20 pt-8 sm:px-6 lg:px-8">
          <Card className="w-full overflow-hidden">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
                <Sparkles className="h-6 w-6" />
              </div>
              <CardTitle className="text-3xl sm:text-4xl">No future map loaded yet</CardTitle>
              <CardDescription className="mx-auto max-w-2xl text-base">
                For a live demo, start with the preloaded founder scenario. It fills the lab with
                realistic tradeoffs, shadow paths, and identity comparisons in one click.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button onClick={runDemo} size="lg">
                <PlayDemoIcon />
                Run demo simulation
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/simulate">
                  Build custom scenario
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-card/50 p-6 shadow-panel backdrop-blur-2xl sm:p-8 lg:p-10">
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  Parallel-Self: Identity Lab
                </p>
                <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold tracking-normal sm:text-5xl lg:text-6xl">
                  {input.question}
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                  {result.timelines.length} futures modeled across choice, risk, regret, and
                  identity. Not prediction. Decision clarity.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link href="/simulate">
                  <RefreshCw className="h-4 w-4" />
                  Tune the model
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Best fulfillment" value={best.fulfillmentScore} detail={`${best.identity} creates the strongest quality-of-life signal.`} tone="good" />
            <MetricCard label="Upside potential" value={best.upsidePotential} detail="Highest reachable upside after regret pressure is priced in." tone="neutral" />
            <MetricCard label="Regret climate" value={averageRegret} detail="Average regret pressure across the modeled futures." tone="warn" />
            <MetricCard label="Identity fit" value={best.identityFitScore} detail="How cleanly the best path matches the self it requires." tone="good" />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
            <Card className="overflow-hidden border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Regret Oracle
                </CardTitle>
                <CardDescription>The warning you want before momentum starts making choices for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-primary/30 bg-background/55 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Primary signal</p>
                  <h2 className="mt-3 text-2xl font-semibold">{result.regretOracle.headline}</h2>
                  <p className="mt-4 leading-7 text-slate-300">{result.regretOracle.insight}</p>
                </div>
                <div className="flex gap-3 rounded-lg border border-destructive/25 bg-destructive/10 p-5 text-sm leading-6 text-rose-100">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                  <p>{result.regretOracle.avoid}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/20 bg-accent/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-accent" />
                  Shadow Path
                </CardTitle>
                <CardDescription>The non-obvious path that changes the risk profile.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border border-accent/30 bg-background/55 p-6">
                  <p className="text-sm uppercase tracking-[0.18em] text-accent">{shadow.identity}</p>
                  <h2 className="mt-3 text-2xl font-semibold">{shadow.option}</h2>
                  <p className="mt-4 leading-7 text-slate-300">{shadow.narrative}</p>
                  <Button asChild className="mt-5" variant="secondary">
                    <Link href={`/timeline/${shadow.id}`}>
                      Explore shadow path
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
            <Card>
              <CardHeader>
                <CardTitle>Regret by Option</CardTitle>
                <CardDescription>Each option carries a different shape of future discomfort.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {result.optionSummaries.map((summary) => (
                  <div key={summary.option} className="rounded-lg border border-white/10 bg-background/40 p-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="font-semibold leading-6">{summary.option}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">Regret score {summary.regret}/100</p>
                      </div>
                      <div className="text-3xl font-semibold tracking-tight text-rose-200">{summary.regret}</div>
                    </div>
                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      {[
                        ["Inaction", summary.regretDrivers.inaction],
                        ["Risk", summary.regretDrivers.risk],
                        ["Misalignment", summary.regretDrivers.misalignment]
                      ].map(([label, value]) => (
                        <div key={label as string}>
                          <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-muted-foreground">
                            <span>{label}</span>
                            <span>{value}</span>
                          </div>
                          <Progress value={value as number} />
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-300">{summary.regretExplanation}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserRoundCog className="h-5 w-5 text-secondary" />
                  Identity Tradeoffs
                </CardTitle>
                <CardDescription>Same decision. Different self. Different cost curve.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {result.identitySummaries.map((summary) => (
                  <div key={summary.identity} className="rounded-lg border border-white/10 bg-background/40 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-semibold">{identityLabels[summary.identity]}</h3>
                      <span className="rounded-md border border-white/10 bg-background/70 px-2 py-1 text-xs text-muted-foreground">
                        Fit {summary.alignment}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                      <span className="text-muted-foreground">Ful {summary.fulfillment}</span>
                      <span className="text-muted-foreground">Upside {summary.upside}</span>
                      <span className="text-muted-foreground">Regret {summary.regret}</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{summary.outcomeShift}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{summary.tradeoff}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Risk vs Reward</CardTitle>
                <CardDescription>Each point is a timeline. Larger points carry stronger fulfillment.</CardDescription>
              </CardHeader>
              <CardContent>
                <RiskRewardChart timelines={result.timelines} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Identity Comparison</CardTitle>
                <CardDescription>How changing the self changes the outcome space.</CardDescription>
              </CardHeader>
              <CardContent>
                <IdentityRadar summaries={result.identitySummaries} />
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-accent" />
                Shadow Paths
              </CardTitle>
              <CardDescription>Unexpected strategies that lower regret without shrinking ambition.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-3">
              {result.shadowStrategies.map((strategy) => {
                const Icon = shadowIcons[strategy.type];

                return (
                  <div key={strategy.name} className="rounded-lg border border-accent/20 bg-accent/10 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-md border border-accent/25 bg-background/50 text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-2xl font-semibold text-accent">{strategy.score}</span>
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                      {strategy.type}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">{strategy.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{strategy.description}</p>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{strategy.whyItWorks}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Regret Chart</CardTitle>
                <CardDescription>Total regret pressure, option by option.</CardDescription>
              </CardHeader>
              <CardContent>
                <RegretBarChart timelines={result.timelines} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitCompare className="h-5 w-5 text-secondary" />
                  Option Signals
                </CardTitle>
                <CardDescription>Average outcome signal across selves and variants.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {result.optionSummaries.map((summary) => (
                  <div key={summary.option} className="grid gap-3 rounded-lg border border-white/10 bg-background/40 p-4 sm:grid-cols-[1fr_repeat(4,76px)] sm:items-center">
                    <div className="font-medium leading-6">{summary.option}</div>
                    <div className="text-sm text-muted-foreground">Fit {summary.fulfillment}</div>
                    <div className="text-sm text-muted-foreground">Gain {summary.opportunity}</div>
                    <div className="text-sm text-muted-foreground">Risk {summary.risk}</div>
                    <div className="text-sm text-muted-foreground">Debt {summary.regret}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold">Best Paths</h2>
                <p className="mt-2 text-sm text-muted-foreground">Highest fulfillment after regret, downside, and identity pressure are priced in.</p>
              </div>
              <AlertTriangle className="hidden h-6 w-6 text-accent sm:block" />
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {result.bestPaths.map((timeline, index) => (
                <TimelineCard key={timeline.id} timeline={timeline} rank={index + 1} />
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-3xl font-semibold">Fragile Paths</h2>
            <p className="mt-2 text-sm text-muted-foreground">Not predictions. These are branches where the path asks for more than the self can reliably supply.</p>
            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {result.worstPaths.map((timeline) => (
                <TimelineCard key={timeline.id} timeline={timeline} />
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </AppShell>
  );
}

function PlayDemoIcon() {
  return <Sparkles className="h-5 w-5" />;
}
