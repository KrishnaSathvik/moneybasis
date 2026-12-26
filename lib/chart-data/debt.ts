import type { DebtSnowballResult } from "@/lib/calculators/debt-snowball";
import type { ChartModel } from "./types";

export function debtChart(result: DebtSnowballResult): ChartModel {
  const grouped = result.ordered.length > 6;
  const names = grouped ? [...result.ordered.slice(0, 5).map((debt) => debt.name), "Other debts"] : result.ordered.map((debt) => debt.name);
  return {
    title: "Your debt going down",
    summary: "Each color is one debt.",
    note: "Each color is one debt.",
    views: [{
      id: "debts",
      label: "What you owe",
      kind: "area",
      stacked: true,
      columns: [...names.map((label) => ({ label })), { label: "Total", plot: false }],
      points: result.series.map((point) => ({
        x: point.month,
        label: `Month ${point.month}`,
        values: [
          ...(grouped ? [...point.balances.slice(0, 5), point.balances.slice(5).reduce((sum, amount) => sum + amount, 0)] : point.balances),
          point.total,
        ],
      })),
      markers: [
        { index: 0, label: "Start", chip: "Start", emphasis: true, style: "solid" },
        ...result.payoffOrder.map((step, order) => ({
          index: result.series.findIndex((row) => row.month === step.months),
          label: `${step.name} paid off · Month ${step.months}`,
          ...(order < result.payoffOrder.length - 1 ? { chip: `${step.name} paid off` } : {}),
          style: "dashed" as const,
        })),
        ...(result.status === "paid-off" ? [{ index: result.series.length - 1, label: "Debt-free", chip: "Debt-free", emphasis: true, style: "solid" as const }] : []),
      ],
    }],
  };
}
