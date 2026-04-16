export type TraitKey =
  | "confidence"
  | "discipline"
  | "focus"
  | "riskTolerance"
  | "socialEnergy"
  | "resilience";

export type Traits = Record<TraitKey, number>;

export type SimulationInput = {
  question: string;
  options: [string, string, string];
  goals: string;
  riskTolerance: number;
  timeHorizon: string;
  traits: Traits;
};

export type IdentityName =
  | "Current Self"
  | "High Discipline Self"
  | "High Confidence Self"
  | "High Risk Self";

export type Timeline = {
  id: string;
  option: string;
  optionIndex: number;
  identity: IdentityName;
  traits: Traits;
  careerScore: number;
  financialScore: number;
  wellbeingScore: number;
  relationshipsScore: number;
  growthScore: number;
  alignmentScore: number;
  regretScore: number;
  opportunityScore: number;
  fulfillmentScore: number;
  downsideRisk: number;
  upsidePotential: number;
  regretIndex: number;
  identityFitScore: number;
  volatility: number;
  narrative: string;
  inflectionPoints: string[];
  isShadowPath: boolean;
};

export type IdentitySummary = {
  identity: IdentityName;
  fulfillment: number;
  regret: number;
  upside: number;
  downside: number;
  alignment: number;
  outcomeShift: string;
  tradeoff: string;
};

export type OptionSummary = {
  option: string;
  fulfillment: number;
  regret: number;
  opportunity: number;
  risk: number;
  regretDrivers: {
    inaction: number;
    risk: number;
    misalignment: number;
  };
  regretExplanation: string;
  timelines: number;
};

export type ShadowStrategy = {
  name: string;
  type: "job + side project" | "delay decision" | "hybrid path";
  score: number;
  description: string;
  whyItWorks: string;
};

export type SimulationResult = {
  input: SimulationInput;
  timelines: Timeline[];
  bestPaths: Timeline[];
  worstPaths: Timeline[];
  shadowPaths: Timeline[];
  regretOracle: {
    headline: string;
    insight: string;
    avoid: string;
  };
  identitySummaries: IdentitySummary[];
  optionSummaries: OptionSummary[];
  shadowStrategies: ShadowStrategy[];
};

const traitKeys: TraitKey[] = [
  "confidence",
  "discipline",
  "focus",
  "riskTolerance",
  "socialEnergy",
  "resilience"
];

export const defaultInput: SimulationInput = {
  question: "Should I leave my stable role to build an independent AI product studio?",
  options: [
    "Stay and build on nights/weekends",
    "Go full-time on the studio",
    "Take a strategic role at a fast-growing AI company"
  ],
  goals: "Creative autonomy, financial resilience, meaningful work, strong relationships, and visible professional growth.",
  riskTolerance: 58,
  timeHorizon: "3 years",
  traits: {
    confidence: 62,
    discipline: 66,
    focus: 58,
    riskTolerance: 52,
    socialEnergy: 54,
    resilience: 68
  }
};

export const demoScenario: SimulationInput = {
  question: "Should I leave my senior product role to build an AI decision studio?",
  options: [
    "Keep the role and launch a paid pilot on weekends",
    "Take a 6-month sabbatical to build full-time",
    "Join a frontier AI startup and build credibility first"
  ],
  goals:
    "Build something original, protect financial runway, increase creative agency, stay close to important relationships, and become the kind of person who can act under uncertainty.",
  riskTolerance: 64,
  timeHorizon: "24 months",
  traits: {
    confidence: 68,
    discipline: 61,
    focus: 57,
    riskTolerance: 59,
    socialEnergy: 63,
    resilience: 72
  }
};

function hashString(value: string) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  return function random() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function average(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function perturbTraits(base: Traits, random: () => number, identity: IdentityName): Traits {
  const traits = { ...base };

  if (identity === "High Discipline Self") {
    traits.discipline = clamp(traits.discipline + 24);
    traits.focus = clamp(traits.focus + 13);
  }

  if (identity === "High Confidence Self") {
    traits.confidence = clamp(traits.confidence + 24);
    traits.socialEnergy = clamp(traits.socialEnergy + 10);
  }

  if (identity === "High Risk Self") {
    traits.riskTolerance = clamp(traits.riskTolerance + 30);
    traits.resilience = clamp(traits.resilience + 8);
  }

  for (const key of traitKeys) {
    traits[key] = clamp(traits[key] + (random() - 0.5) * 18);
  }

  return traits;
}

function optionProfile(option: string, optionIndex: number) {
  const lower = option.toLowerCase();
  const entrepreneurial =
    lower.includes("start") ||
    lower.includes("build") ||
    lower.includes("found") ||
    lower.includes("studio") ||
    lower.includes("full-time");
  const stable =
    lower.includes("stay") ||
    lower.includes("stable") ||
    lower.includes("role") ||
    lower.includes("company") ||
    lower.includes("job");
  const exploratory =
    lower.includes("learn") ||
    lower.includes("travel") ||
    lower.includes("switch") ||
    lower.includes("strategic") ||
    lower.includes("move");
  const hybrid =
    lower.includes("side") ||
    lower.includes("weekend") ||
    lower.includes("pilot") ||
    lower.includes("hybrid");
  const delayed =
    lower.includes("sabbatical") ||
    lower.includes("delay") ||
    lower.includes("first") ||
    lower.includes("credibility");

  return {
    ambition: clamp(46 + optionIndex * 11 + (entrepreneurial ? 18 : 0) + (exploratory ? 6 : 0) + (hybrid ? 7 : 0)),
    safety: clamp(68 - optionIndex * 12 + (stable ? 14 : 0) - (entrepreneurial ? 20 : 0) + (hybrid ? 12 : 0) + (delayed ? 7 : 0)),
    novelty: clamp(42 + optionIndex * 15 + (exploratory ? 16 : 0) + (entrepreneurial ? 10 : 0) + (hybrid ? 5 : 0)),
    social: clamp(48 + (lower.includes("team") || lower.includes("company") || lower.includes("startup") ? 16 : 0) + optionIndex * 3)
  };
}

function narrativeFor(timeline: Omit<Timeline, "narrative" | "inflectionPoints">, input: SimulationInput) {
  const optionTone = timeline.option.toLowerCase().includes("pilot")
    ? "The path starts small, but it quickly becomes a referendum on whether you can create proof without permission."
    : timeline.option.toLowerCase().includes("sabbatical")
      ? "The path buys focus with runway, which makes every month feel more honest and more expensive."
      : timeline.option.toLowerCase().includes("startup")
        ? "The path converts ambition into proximity: faster learning, louder signals, and less ownership at first."
        : "The path is not defined by the label of the choice, but by the cadence it forces into your week.";
  const pace =
    timeline.volatility > 68
      ? "a high-variance arc with real upside and little room for vague commitments"
      : timeline.volatility > 44
        ? "a demanding arc that becomes workable when habits replace improvisation"
        : "a quieter compounding arc where progress comes from repeatable moves";
  const identityEdge =
    timeline.identityFitScore > 74
      ? "the identity required by the path is already close to the one you are practicing"
      : timeline.identityFitScore < 48
        ? "the path asks for a version of you that is not fully built yet"
        : "your current strengths create a base, but the outcome depends on deliberate self-design";
  const regretFrame =
    timeline.regretScore > 64
      ? "The main regret risk is not failure itself, but drifting while pretending to have chosen."
      : timeline.regretScore < 34
        ? "Regret stays low because the path keeps values, effort, and feedback in close contact."
        : "Regret is manageable if you review the path before momentum turns into autopilot.";

  return `${optionTone} Across ${input.timeHorizon}, it becomes ${pace}. ${identityEdge}. ${regretFrame}`;
}

function inflectionPoints(timeline: Omit<Timeline, "narrative" | "inflectionPoints">) {
  const lowerOption = timeline.option.toLowerCase();
  const first = lowerOption.includes("pilot")
    ? "The first branch appears when the pilot gets its first real user and stops being a private idea."
    : lowerOption.includes("sabbatical")
      ? "The first branch appears when runway pressure starts competing with creative focus."
      : lowerOption.includes("startup")
        ? "The first branch appears when credibility grows faster than ownership."
        : timeline.downsideRisk > 62
          ? "The first phase tests whether you can keep moving before the evidence feels comforting."
          : "The first gains arrive through consistency, clean constraints, and smaller promises kept.";
  const second =
    timeline.opportunityScore > 72
      ? "A second-order opportunity appears once the path becomes legible to other people."
      : "The middle phase rewards pruning obligations and tightening your feedback loops.";
  const third =
    timeline.regretScore > 58
      ? "The final outcome depends on correcting course before sunk-cost thinking hardens."
      : "The end state feels earned because identity, behavior, and incentives converge.";

  return [first, second, third];
}

function regretExplanation(drivers: OptionSummary["regretDrivers"], option: string) {
  const entries = Object.entries(drivers).sort((a, b) => b[1] - a[1]);
  const [topDriver] = entries[0];

  if (topDriver === "inaction") {
    return `${option} creates regret when it preserves optionality for too long. The emotional cost comes from watching evidence accumulate without a clean commitment.`;
  }

  if (topDriver === "risk") {
    return `${option} creates regret when volatility outpaces preparation. The path can work, but only if risk is converted into small, testable bets.`;
  }

  return `${option} creates regret when the external win does not match the identity you actually want to practice every week.`;
}

function identityTradeoff(identity: IdentityName, summary: Omit<IdentitySummary, "outcomeShift" | "tradeoff">) {
  if (identity === "Current Self") {
    return {
      outcomeShift: "Most realistic baseline. Outcomes are steadier, but upside depends on protecting focus from drift.",
      tradeoff: "Comfort and realism improve, but old habits may quietly cap the range."
    };
  }

  if (identity === "High Discipline Self") {
    return {
      outcomeShift: `Fulfillment rises to ${summary.fulfillment} because consistency turns ambiguity into visible progress.`,
      tradeoff: "Less chaos, more compounding. The cost is rigidity if every signal becomes another task."
    };
  }

  if (identity === "High Confidence Self") {
    return {
      outcomeShift: `Upside reaches ${summary.upside} because this self asks sooner, ships louder, and attracts feedback faster.`,
      tradeoff: "More doors open, but conviction can outrun evidence unless paired with review loops."
    };
  }

  return {
    outcomeShift: `Opportunity expands to ${summary.upside}, but downside pressure also climbs to ${summary.downside}.`,
    tradeoff: "This self finds bigger rooms. It also needs explicit guardrails before momentum becomes exposure."
  };
}

function buildShadowStrategies(
  input: SimulationInput,
  bestPaths: Timeline[],
  optionSummaries: OptionSummary[]
): ShadowStrategy[] {
  const safest = [...optionSummaries].sort((a, b) => a.risk - b.risk)[0];
  const highestUpside = [...optionSummaries].sort((a, b) => b.opportunity - a.opportunity)[0];
  const best = bestPaths[0];

  return [
    {
      name: "Protected Launch",
      type: "job + side project",
      score: clamp((safest.fulfillment + highestUpside.opportunity + (100 - safest.risk)) / 3),
      description: `Keep the stability of "${safest.option}" while running a constrained version of "${highestUpside.option}" as a serious side project.`,
      whyItWorks: "This keeps fear from making the decision, but still forces real market evidence. Regret drops because you are no longer waiting passively."
    },
    {
      name: "Decision Window",
      type: "delay decision",
      score: clamp(100 - average(optionSummaries.map((summary) => summary.regret)) + best.identityFitScore * 0.25),
      description: `Delay the irreversible move for one defined review cycle, then choose using proof gathered against your goals: ${input.goals}`,
      whyItWorks: "Delay becomes useful when it has a deadline, evidence criteria, and a pre-commitment. Without those, it turns back into inaction."
    },
    {
      name: "Identity Bridge",
      type: "hybrid path",
      score: clamp((best.fulfillmentScore + best.identityFitScore + highestUpside.opportunity) / 3),
      description: `Blend the strongest identity signal from ${best.identity} with the highest-upside option instead of treating the choice as all-or-nothing.`,
      whyItWorks: "The surprising move is to change the self before changing the circumstance. That makes the ambitious path less brittle."
    }
  ];
}

export function runSimulation(input: SimulationInput = defaultInput): SimulationResult {
  const seed = hashString(JSON.stringify(input));
  const random = mulberry32(seed);
  const identities: IdentityName[] = [
    "Current Self",
    "High Discipline Self",
    "High Confidence Self",
    "High Risk Self"
  ];
  const timelines: Timeline[] = [];

  input.options.forEach((option, optionIndex) => {
    const profile = optionProfile(option, optionIndex);

    identities.forEach((identity) => {
      for (let i = 0; i < 10; i += 1) {
        const traits = perturbTraits(input.traits, random, identity);
        const luck = (random() - 0.5) * 28;
        const pattern = Math.sin((i + 1) * (optionIndex + 1) * 1.7) * 7;
        const identityPush =
          identity === "High Discipline Self"
            ? 6
            : identity === "High Confidence Self"
              ? 8
              : identity === "High Risk Self"
                ? 10
                : 0;
        const stress = profile.ambition * 0.34 + profile.novelty * 0.25 - traits.resilience * 0.22 - traits.discipline * 0.12;
        const identityFit = average([
          100 - Math.abs(profile.ambition - average([traits.confidence, traits.discipline, traits.focus])),
          100 - Math.abs(profile.novelty - traits.riskTolerance),
          100 - Math.abs(profile.social - traits.socialEnergy),
          traits.resilience
        ]);

        const career = clamp(profile.ambition * 0.5 + traits.confidence * 0.22 + traits.focus * 0.18 + luck + pattern * 0.6 + 10);
        const financial = clamp(profile.safety * 0.35 + profile.ambition * 0.28 + traits.discipline * 0.22 + luck * 0.7 - optionIndex * 2);
        const wellbeing = clamp(86 - stress * 0.55 + traits.resilience * 0.28 + traits.focus * 0.12 - Math.abs(input.riskTolerance - profile.novelty) * 0.12 + luck * 0.35);
        const relationships = clamp(profile.social * 0.36 + traits.socialEnergy * 0.31 + traits.discipline * 0.12 + traits.resilience * 0.11 - stress * 0.15 + 18);
        const growth = clamp(profile.novelty * 0.38 + profile.ambition * 0.28 + traits.confidence * 0.13 + traits.resilience * 0.15 + luck * 0.5 + pattern * 0.45);
        const alignment = clamp(identityFit * 0.52 + profile.ambition * 0.16 + traits.focus * 0.12 + traits.discipline * 0.1 + 8);
        const opportunity = clamp(profile.ambition * 0.4 + profile.novelty * 0.24 + traits.confidence * 0.16 + traits.socialEnergy * 0.08 + luck * 0.8 + identityPush * 0.45);
        const downsideRisk = clamp(stress * 0.72 + (100 - profile.safety) * 0.22 + Math.max(0, profile.novelty - input.riskTolerance) * 0.3 + 12 + (identity === "High Risk Self" ? 6 : 0) - (identity === "High Discipline Self" ? 4 : 0));
        const upsidePotential = clamp(opportunity * 0.72 + growth * 0.2 + Math.max(0, luck) * 0.4);
        const regret = clamp(
          78 -
            alignment * 0.32 -
            wellbeing * 0.2 -
            growth * 0.14 +
            downsideRisk * 0.2 +
            Math.abs(input.riskTolerance - profile.novelty) * 0.16 -
            traits.resilience * 0.08
        );
        const fulfillment = clamp(
          career * 0.18 +
            financial * 0.13 +
            wellbeing * 0.2 +
            relationships * 0.14 +
            growth * 0.16 +
            alignment * 0.19 -
            regret * 0.08 +
            8
        );

        const partial = {
          id: `${optionIndex + 1}-${identity.toLowerCase().replaceAll(" ", "-")}-${i + 1}`,
          option,
          optionIndex,
          identity,
          traits,
          careerScore: career,
          financialScore: financial,
          wellbeingScore: wellbeing,
          relationshipsScore: relationships,
          growthScore: growth,
          alignmentScore: alignment,
          regretScore: regret,
          opportunityScore: opportunity,
          fulfillmentScore: fulfillment,
          downsideRisk,
          upsidePotential,
          regretIndex: clamp(regret * 0.78 + downsideRisk * 0.22),
          identityFitScore: clamp(identityFit),
          volatility: clamp(downsideRisk * 0.62 + Math.abs(luck) * 1.1 + profile.novelty * 0.18),
          isShadowPath: opportunity > 68 && regret < 48 && identityFit < 68
        };

        timelines.push({
          ...partial,
          narrative: narrativeFor(partial, input),
          inflectionPoints: inflectionPoints(partial)
        });
      }
    });
  });

  const bestPaths = [...timelines]
    .sort((a, b) => b.fulfillmentScore + b.upsidePotential * 0.2 - b.regretScore * 0.25 - (a.fulfillmentScore + a.upsidePotential * 0.2 - a.regretScore * 0.25))
    .slice(0, 6);
  const worstPaths = [...timelines]
    .sort((a, b) => b.regretIndex + b.downsideRisk * 0.4 - (a.regretIndex + a.downsideRisk * 0.4))
    .slice(0, 4);
  const shadowPaths = [...timelines]
    .filter((timeline) => timeline.isShadowPath)
    .sort((a, b) => b.opportunityScore - a.opportunityScore)
    .slice(0, 5);

  const identitySummaries = identities.map((identity) => {
    const subset = timelines.filter((timeline) => timeline.identity === identity);
    const summary = {
      identity,
      fulfillment: clamp(average(subset.map((timeline) => timeline.fulfillmentScore))),
      regret: clamp(average(subset.map((timeline) => timeline.regretScore))),
      upside: clamp(average(subset.map((timeline) => timeline.upsidePotential))),
      downside: clamp(average(subset.map((timeline) => timeline.downsideRisk))),
      alignment: clamp(average(subset.map((timeline) => timeline.alignmentScore)))
    };

    return {
      ...summary,
      ...identityTradeoff(identity, summary)
    };
  });

  const optionSummaries = input.options.map((option) => {
    const subset = timelines.filter((timeline) => timeline.option === option);
    const profile = optionProfile(option, input.options.indexOf(option));
    const regretDrivers = {
      inaction: clamp((100 - profile.novelty) * 0.34 + (100 - average(subset.map((timeline) => timeline.growthScore))) * 0.42 + average(subset.map((timeline) => timeline.regretScore)) * 0.24),
      risk: clamp(average(subset.map((timeline) => timeline.downsideRisk)) * 0.66 + profile.novelty * 0.18 + Math.max(0, profile.novelty - input.riskTolerance) * 0.28),
      misalignment: clamp((100 - average(subset.map((timeline) => timeline.alignmentScore))) * 0.62 + average(subset.map((timeline) => timeline.regretScore)) * 0.34)
    };

    return {
      option,
      fulfillment: clamp(average(subset.map((timeline) => timeline.fulfillmentScore))),
      regret: clamp(average(subset.map((timeline) => timeline.regretScore))),
      opportunity: clamp(average(subset.map((timeline) => timeline.opportunityScore))),
      risk: clamp(average(subset.map((timeline) => timeline.downsideRisk))),
      regretDrivers,
      regretExplanation: regretExplanation(regretDrivers, option),
      timelines: subset.length
    };
  });

  const safestBest = [...timelines].sort(
    (a, b) => b.fulfillmentScore - b.regretIndex * 0.4 - (a.fulfillmentScore - a.regretIndex * 0.4)
  )[0];
  const regretTrap = worstPaths[0];

  return {
    input,
    timelines,
    bestPaths,
    worstPaths,
    shadowPaths,
    shadowStrategies: buildShadowStrategies(input, bestPaths, optionSummaries),
    identitySummaries,
    optionSummaries,
    regretOracle: {
      headline: `${safestBest.option} is the clearest regret-adjusted bet.`,
      insight: `${safestBest.identity} performs best because the path turns the decision into a practice: repeated proof, tighter feedback, and fewer identity contradictions.`,
      avoid: `The fragile branch is ${regretTrap.option}: low alignment plus high volatility pushes the regret index to ${regretTrap.regretIndex}/100. Do not let that version run on autopilot.`
    }
  };
}

export function getStoredInput() {
  if (typeof window === "undefined") return defaultInput;

  const stored = window.localStorage.getItem("parallel-self-input");
  if (!stored) return defaultInput;

  try {
    return JSON.parse(stored) as SimulationInput;
  } catch {
    return defaultInput;
  }
}

export function hasStoredInput() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem("parallel-self-input") !== null;
}

export function storeInput(input: SimulationInput) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem("parallel-self-input", JSON.stringify(input));
}
