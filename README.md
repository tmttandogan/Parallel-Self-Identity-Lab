# Parallel-Self: Identity Lab

Parallel-Self: Identity Lab is an AI-powered decision lab for exploring hard life and career choices. It answers two questions at the same time:

- What should I do?
- Who should I become?

The app simulates possible futures across decision options, personality variants, and controlled uncertainty. Instead of returning a single recommendation, it reveals the tradeoffs: regret, risk, reward, identity fit, shadow paths, and the version of self most likely to succeed.

## Why It Is Unique

Most decision tools compare options as if the person making the decision is fixed. Parallel-Self treats identity as part of the simulation.

The same choice can look very different for:

- Current self
- Disciplined self
- Confident self
- Risk-taking self

That lets the product answer a more useful question: not only "which path is best?" but "which version of me makes this path viable?"

## Why AI Is Necessary

This product is designed for AI because the useful output is not just numeric scoring. A good future simulator needs to:

- Interpret ambiguous human goals.
- Generate plausible alternate selves.
- Explain why regret happens.
- Identify non-obvious hybrid strategies.
- Turn a messy decision into human-readable narratives.
- Compare emotional, practical, and identity-level tradeoffs.

The current MVP uses deterministic local mock logic, but it is structured around the kind of reasoning an AI model would provide in production.

## Features

- Preloaded demo scenario for live presentations.
- One-click "Run demo simulation" flow.
- Cinematic loading state.
- 120 deterministic future timelines.
- Regret Oracle with option-level regret scores.
- Regret categories: inaction, risk, misalignment.
- Shadow Paths: job + side project, delay decision, hybrid path.
- Identity Comparison across four alternate selves.
- Risk vs reward chart, regret chart, identity radar, best paths, fragile paths, and timeline explorer.
- Local-only logic. No backend or database.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style local primitives
- Framer Motion
- Recharts
- Local deterministic simulation engine

## Demo Instructions

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

For the fastest live demo:

1. Open the landing page.
2. Click **Run demo simulation**.
3. Wait for the loading state.
4. Walk through the dashboard from top to bottom:
   - Executive metrics
   - Regret Oracle
   - Shadow Path highlight
   - Regret by Option
   - Identity Tradeoffs
   - Risk vs Reward
   - Shadow Paths
   - Best Paths and Fragile Paths
5. Open an individual timeline to show the narrative detail view.

To show customization:

1. Go to `/simulate`.
2. Edit the preloaded scenario or replace it with a new decision.
3. Click **Generate future map**.

If `/results` is opened directly before a scenario is loaded, the app shows a polished empty state with a one-click demo launch.

## Simulation Notes

The simulation engine lives in `lib/simulation.ts`.

It creates:

- 3 decision options
- 4 alternate selves
- 10 variants per option/self pair
- 120 timelines total

Each timeline includes:

- Career score
- Financial score
- Wellbeing score
- Relationship score
- Growth score
- Alignment score
- Regret score
- Opportunity score
- Fulfillment score
- Downside risk
- Upside potential
- Identity fit
- Narrative summary
- Inflection points

Randomness is deterministic. The same inputs always produce the same future map, which keeps the app stable for live demos.
