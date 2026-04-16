"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Play, WandSparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { demoScenario, SimulationInput, storeInput, TraitKey } from "@/lib/simulation";

const traitLabels: Record<TraitKey, string> = {
  confidence: "Confidence",
  discipline: "Discipline",
  focus: "Focus",
  riskTolerance: "Risk tolerance",
  socialEnergy: "Social energy",
  resilience: "Resilience"
};

export default function SimulatePage() {
  const router = useRouter();
  const [input, setInput] = useState<SimulationInput>(demoScenario);
  const [isSimulating, setIsSimulating] = useState(false);
  const [loadingLabel, setLoadingLabel] = useState("Generating future map");

  function updateTrait(key: TraitKey, value: number) {
    setInput((current) => ({
      ...current,
      traits: { ...current.traits, [key]: value }
    }));
  }

  function prepareInput(nextInput: SimulationInput): SimulationInput {
    return {
      ...nextInput,
      question: nextInput.question.trim() || demoScenario.question,
      options: nextInput.options.map((option, index) => option.trim() || demoScenario.options[index]) as SimulationInput["options"],
      goals: nextInput.goals.trim() || demoScenario.goals,
      timeHorizon: nextInput.timeHorizon.trim() || demoScenario.timeHorizon
    };
  }

  function runWithLoading(nextInput: SimulationInput, label: string) {
    const preparedInput = prepareInput(nextInput);
    setLoadingLabel(label);
    setIsSimulating(true);
    storeInput(preparedInput);
    window.setTimeout(() => {
      router.push("/results");
    }, 1150);
  }

  function runDemo() {
    setInput(demoScenario);
    runWithLoading(demoScenario, "Running demo simulation");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runWithLoading(input, "Generating future map");
  }

  return (
    <AppShell>
      <section className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        {isSimulating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 grid place-items-center bg-background/82 px-4 backdrop-blur-xl"
          >
            <Card className="w-full max-w-lg overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <WandSparkles className="h-5 w-5 text-primary" />
                  {loadingLabel}
                </CardTitle>
                <CardDescription>Branching decisions across alternate selves and regret profiles.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["Scoring identity fit", "Modeling shadow paths", "Assembling regret oracle"].map((step, index) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0.35, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.18, repeat: Infinity, repeatType: "reverse", duration: 0.8 }}
                      className="rounded-lg border border-white/10 bg-background/50 px-4 py-3 text-sm text-slate-300"
                    >
                      {step}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Simulation setup
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-normal sm:text-5xl">
              Give the lab a real choice. Then give it the person making it.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Better inputs create a sharper future map. Name the decision honestly, include the
              options you would actually consider, and tune the traits that shape how each path feels.
            </p>
            <div className="mt-6">
              <Button type="button" variant="secondary" onClick={runDemo} disabled={isSimulating}>
                <Play className="h-4 w-4" />
                Run demo simulation
              </Button>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Decision Frame</CardTitle>
                <CardDescription>Three paths is enough to reveal the tradeoffs without turning the model noisy.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="question">Decision question</Label>
                  <Textarea
                    id="question"
                    value={input.question}
                    placeholder="Should I leave my current path to build something of my own?"
                    onChange={(event) => setInput({ ...input, question: event.target.value })}
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {input.options.map((option, index) => (
                    <div className="space-y-2" key={index}>
                      <Label htmlFor={`option-${index}`}>Option {index + 1}</Label>
                      <Input
                        id={`option-${index}`}
                        value={option}
                        placeholder={["Safer path with proof", "Bold path with runway", "Hybrid path with leverage"][index]}
                        onChange={(event) => {
                          const options = [...input.options] as SimulationInput["options"];
                          options[index] = event.target.value;
                          setInput({ ...input, options });
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="grid gap-4 md:grid-cols-[1fr_220px]">
                  <div className="space-y-2">
                    <Label htmlFor="goals">Goals and values</Label>
                    <Textarea
                      id="goals"
                      value={input.goals}
                      placeholder="What are you optimizing for beyond money: autonomy, learning, relationships, health, reputation, creative agency?"
                      onChange={(event) => setInput({ ...input, goals: event.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="horizon">Time horizon</Label>
                    <Input
                      id="horizon"
                      value={input.timeHorizon}
                      placeholder="24 months"
                      onChange={(event) => setInput({ ...input, timeHorizon: event.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Personality Baseline</CardTitle>
                <CardDescription>These settings seed your current self, then generate three useful identity variants.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Global risk tolerance</Label>
                    <span className="text-sm text-muted-foreground">{input.riskTolerance}/100</span>
                  </div>
                  <Slider
                    value={[input.riskTolerance]}
                    max={100}
                    step={1}
                    onValueChange={([value]) => setInput({ ...input, riskTolerance: value })}
                  />
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {(Object.keys(traitLabels) as TraitKey[]).map((key) => (
                    <div key={key} className="space-y-3 rounded-lg border border-border/70 bg-background/35 p-4">
                      <div className="flex items-center justify-between">
                        <Label>{traitLabels[key]}</Label>
                        <span className="text-sm text-muted-foreground">{input.traits[key]}/100</span>
                      </div>
                      <Slider
                        value={[input.traits[key]]}
                        max={100}
                        step={1}
                        onValueChange={([value]) => updateTrait(key, value)}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button size="lg" type="submit" disabled={isSimulating}>
                Generate future map
                <WandSparkles className="h-5 w-5" />
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </form>
        </motion.div>
      </section>
    </AppShell>
  );
}
