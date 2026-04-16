"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Brain, Briefcase, Coins, Heart, LineChart, Shield, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { defaultInput, getStoredInput, runSimulation, SimulationInput, TraitKey } from "@/lib/simulation";

const scoreIcons = [
  ["Career", "careerScore", Briefcase],
  ["Financial", "financialScore", Coins],
  ["Wellbeing", "wellbeingScore", Heart],
  ["Relationships", "relationshipsScore", Users],
  ["Growth", "growthScore", LineChart],
  ["Alignment", "alignmentScore", Shield]
] as const;

const traitLabels: Record<TraitKey, string> = {
  confidence: "Confidence",
  discipline: "Discipline",
  focus: "Focus",
  riskTolerance: "Risk",
  socialEnergy: "Social",
  resilience: "Resilience"
};

export default function TimelinePage() {
  const params = useParams<{ id: string }>();
  const [input, setInput] = useState<SimulationInput>(defaultInput);

  useEffect(() => {
    setInput(getStoredInput());
  }, []);

  const result = useMemo(() => runSimulation(input), [input]);
  const timeline = result.timelines.find((item) => item.id === params.id) ?? result.bestPaths[0];

  return (
    <AppShell>
      <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/results">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </Button>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="overflow-hidden">
              <CardHeader>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  Timeline {timeline.id}
                </p>
                <CardTitle className="mt-3 text-3xl leading-tight sm:text-5xl">{timeline.option}</CardTitle>
                <CardDescription className="text-base">{timeline.identity}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-8 text-slate-300">{timeline.narrative}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-white/10 bg-background/40 p-4">
                    <div className="text-3xl font-semibold">{timeline.fulfillmentScore}</div>
                    <div className="text-sm text-muted-foreground">Fulfillment</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-background/40 p-4">
                    <div className="text-3xl font-semibold">{timeline.regretIndex}</div>
                    <div className="text-sm text-muted-foreground">Regret index</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-background/40 p-4">
                    <div className="text-3xl font-semibold">{timeline.identityFitScore}</div>
                    <div className="text-sm text-muted-foreground">Identity fit</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Alternate Self Profile
                </CardTitle>
                <CardDescription>Trait settings for this branch.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {(Object.keys(traitLabels) as TraitKey[]).map((key) => (
                  <div key={key}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>{traitLabels[key]}</span>
                      <span className="text-muted-foreground">{timeline.traits[key]}</span>
                    </div>
                    <Progress value={timeline.traits[key]} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {scoreIcons.map(([label, key, Icon]) => (
              <Card key={key}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between text-base">
                    {label}
                    <Icon className="h-5 w-5 text-primary" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-semibold">{timeline[key]}</div>
                  <Progress value={timeline[key]} className="mt-4" />
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Derived Metrics</CardTitle>
                <CardDescription>How the simulator interprets this future.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  ["Downside risk", timeline.downsideRisk],
                  ["Upside potential", timeline.upsidePotential],
                  ["Opportunity score", timeline.opportunityScore],
                  ["Volatility", timeline.volatility]
                ].map(([label, value]) => (
                  <div key={label as string}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>{label}</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                    <Progress value={value as number} />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inflection Points</CardTitle>
                <CardDescription>Moments where the path is most likely to branch again.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {timeline.inflectionPoints.map((point, index) => (
                  <div key={point} className="flex gap-4 rounded-lg border border-white/10 bg-background/40 p-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                        {index + 1}
                      </div>
                      <p className="leading-7 text-muted-foreground">{point}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </section>
    </AppShell>
  );
}
