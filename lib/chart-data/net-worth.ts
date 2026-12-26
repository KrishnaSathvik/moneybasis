import type { NetWorthResult } from "@/lib/calculators/net-worth";
import type { ChartModel } from "./types";
import { composition } from "./helpers";

export function netWorthChart(assets: number, debts: number, items: { name: string; amount: number }[]): ChartModel {
  return {
    title: "What you own and what you owe",
    summary: "Your net worth is the gap between the two bars.",
    note: "Your net worth is the gap between the two bars.",
    views: [
      {
        id: "snapshot",
        label: "Own vs owe",
        kind: "horizontal",
        stacked: true,
        columns: [{ label: "You own", tone: "primary" }, { label: "You owe", tone: "cost" }],
        points: [
          { label: "You own", values: [assets, null] },
          { label: "You owe", values: [null, debts] },
        ],
      },
      composition(items, assets, "what you own"),
    ],
  };
}

export function netWorthProjection(result: NetWorthResult): ChartModel {
  return {
    title: "Your net worth over the years",
    summary: "If you keep saving and paying at this pace.",
    note: "If you keep saving and paying at this pace.",
    views: [{
      id: "projection",
      label: "Net worth",
      kind: "area",
      columns: [
        { label: "Net worth", tone: "net-worth" },
        { label: "You own", plot: false },
        { label: "You owe", plot: false },
      ],
      points: result.series.map((point) => ({
        x: point.year,
        label: `Year ${point.year}`,
        values: [point.netWorth, point.assets, point.liabilities],
      })),
    }],
  };
}
