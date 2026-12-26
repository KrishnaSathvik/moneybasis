import type { InvestmentResult } from "@/lib/calculators/investment";
import type { ChartModel } from "./types";
import { money } from "./helpers";

export function investmentChart(result: InvestmentResult): ChartModel {
  const losses = result.series.some((point) => point.growth < 0);
  const nominal = {
    id: result.inflationPercent > 0 ? "nominal" : "growth",
    label: result.inflationPercent > 0 ? "Future dollars" : "Growth over time",
    kind: "area" as const,
    stacked: !losses,
    columns: [
      { label: "Money you put in", tone: "primary" as const },
      { label: "Growth", tone: "growth" as const },
      { label: "Total", plot: losses },
    ],
    points: result.series.map((point) => ({
      x: point.year,
      label: `Year ${point.year}`,
      values: [point.contributed, point.growth, point.portfolio],
    })),
  };
  return {
    title: "How it grows",
    summary: `You put in ${money(result.totalContributed)}, and ${losses && result.interestEarned < 0 ? `lose ${money(-result.interestEarned)}` : `growth adds ${money(result.interestEarned)}`}.`,
    views: result.inflationPercent > 0
      ? [
          nominal,
          {
            id: "real",
            label: "At today’s prices",
            kind: "area",
            columns: [{ label: "What it would buy today", tone: "growth" }],
            points: result.series.map((point) => ({
              x: point.year,
              label: `Year ${point.year}`,
              values: [point.realPortfolio],
            })),
          },
        ]
      : [nominal],
  };
}
