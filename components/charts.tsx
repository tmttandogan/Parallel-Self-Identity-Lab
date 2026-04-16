"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis
} from "recharts";
import { IdentitySummary, Timeline } from "@/lib/simulation";

const tooltipStyle = {
  background: "rgba(7, 13, 24, 0.96)",
  border: "1px solid rgba(34, 211, 238, 0.22)",
  borderRadius: 8,
  boxShadow: "0 18px 60px rgba(0, 0, 0, 0.35)",
  color: "#f8fafc"
};

const axisTick = { fill: "#a8b3c7", fontSize: 12 };
const gridStroke = "rgba(148, 163, 184, 0.14)";

function truncateLabel(value: string) {
  return value.length > 24 ? `${value.slice(0, 22)}...` : value;
}

function identityLabel(value: IdentitySummary["identity"]) {
  if (value === "High Discipline Self") return "Disciplined";
  if (value === "High Confidence Self") return "Confident";
  if (value === "High Risk Self") return "Risk-taking";
  return "Current";
}

export function RiskRewardChart({ timelines }: { timelines: Timeline[] }) {
  const data = timelines.map((timeline) => ({
    x: timeline.downsideRisk,
    y: timeline.upsidePotential,
    z: timeline.fulfillmentScore,
    name: timeline.option,
    identity: timeline.identity
  }));

  return (
    <ResponsiveContainer width="100%" height={360}>
      <ScatterChart margin={{ top: 18, right: 22, bottom: 30, left: 2 }}>
        <CartesianGrid stroke={gridStroke} strokeDasharray="3 8" />
        <XAxis
          dataKey="x"
          domain={[0, 100]}
          label={{ value: "Risk", position: "insideBottom", offset: -18, fill: "#cbd5e1", fontSize: 12 }}
          name="Risk"
          stroke="#62708a"
          tick={axisTick}
          tickLine={false}
        />
        <YAxis
          dataKey="y"
          domain={[0, 100]}
          label={{ value: "Reward", angle: -90, position: "insideLeft", fill: "#cbd5e1", fontSize: 12 }}
          name="Reward"
          stroke="#62708a"
          tick={axisTick}
          tickLine={false}
        />
        <ZAxis dataKey="z" range={[40, 260]} />
        <Tooltip cursor={{ strokeDasharray: "3 6", stroke: "rgba(34,211,238,0.35)" }} contentStyle={tooltipStyle} />
        <Scatter name="Timelines" data={data} fill="#22d3ee" fillOpacity={0.68} stroke="#a5f3fc" strokeWidth={0.8} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export function IdentityRadar({ summaries }: { summaries: IdentitySummary[] }) {
  const data = summaries.map((summary) => ({
    identity: identityLabel(summary.identity),
    fulfillment: summary.fulfillment,
    alignment: summary.alignment,
    upside: summary.upside,
    stability: 100 - summary.downside
  }));

  return (
    <ResponsiveContainer width="100%" height={360}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="rgba(148, 163, 184, 0.2)" />
        <PolarAngleAxis dataKey="identity" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
        <Radar name="Fulfillment" dataKey="fulfillment" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.22} />
        <Radar name="Alignment" dataKey="alignment" stroke="#34d399" fill="#34d399" fillOpacity={0.12} />
        <Radar name="Upside" dataKey="upside" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.12} />
        <Legend iconType="circle" wrapperStyle={{ color: "#cbd5e1", paddingTop: 12 }} />
        <Tooltip contentStyle={tooltipStyle} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function RegretBarChart({ timelines }: { timelines: Timeline[] }) {
  const grouped = Object.values(
    timelines.reduce<Record<string, { option: string; regret: number; count: number }>>((acc, timeline) => {
      if (!acc[timeline.option]) {
        acc[timeline.option] = { option: timeline.option, regret: 0, count: 0 };
      }
      acc[timeline.option].regret += timeline.regretScore;
      acc[timeline.option].count += 1;
      return acc;
    }, {})
  ).map((item) => ({ option: item.option, regret: Math.round(item.regret / item.count) }));

  return (
    <ResponsiveContainer width="100%" height={310}>
      <BarChart data={grouped} margin={{ top: 14, right: 18, bottom: 34, left: 0 }}>
        <CartesianGrid stroke={gridStroke} strokeDasharray="3 8" vertical={false} />
        <XAxis
          dataKey="option"
          interval={0}
          stroke="#62708a"
          tick={{ fill: "#a8b3c7", fontSize: 11 }}
          tickFormatter={truncateLabel}
          tickLine={false}
          tickMargin={10}
        />
        <YAxis domain={[0, 100]} stroke="#62708a" tick={axisTick} tickLine={false} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="regret" fill="#fb7185" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
