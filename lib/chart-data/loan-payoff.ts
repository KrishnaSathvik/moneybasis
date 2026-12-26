import type { LoanPayoffResult } from "@/lib/calculators/loan-payoff";
import { formatDurationLong } from "@/lib/format";
import type { ChartModel } from "./types";

const describe = (plan: LoanPayoffResult["standard"]) =>
  plan.status === "paid-off" ? `paid off in ${formatDurationLong(plan.months)}` : plan.status === "non-amortizing" ? "never paid off" : "not paid off within 100 years";

export function loanChart(result: LoanPayoffResult): ChartModel {
  // A payment below the monthly interest makes the balance grow without limit, and
  // 100 years of that swamps the chart. Then stop at the last payoff, or show the
  // first 10 years if neither plan pays off.
  const plans = [result.standard, result.accelerated];
  const paidMonths = plans.filter((plan) => plan.status === "paid-off").map((plan) => plan.months);
  const runaway = plans.some((plan) => plan.status === "non-amortizing");
  const lastMonth = !runaway ? Infinity : paidMonths.length ? Math.max(...paidMonths) : 120;
  const series = result.series.filter((point) => point.month <= lastMonth);
  const same = result.series.every((point) => point.standardBalance === point.extraBalance);
  const payoff = (plan: LoanPayoffResult["standard"], label: string, chip: string) =>
    plan.status === "paid-off"
      ? [{ index: result.series.findIndex((row) => row.month === plan.months), label: `${label} · Month ${plan.months}`, chip, emphasis: true as const, style: "dashed" as const }]
      : [];
  return {
    title: "What you still owe",
    summary: same ? `The loan is ${describe(result.standard)}.` : `Without extra: ${describe(result.standard)}. With extra: ${describe(result.accelerated)}.`,
    ...(runaway && !paidMonths.length ? { note: "This shows the first 10 years." } : {}),
    views: [{
      id: "balances",
      label: "What you still owe",
      kind: "line",
      columns: same
        ? [{ label: "Still owed", tone: "primary" }]
        : [
            { label: "Without extra", tone: "neutral" },
            { label: "With extra", tone: "primary" },
            { label: "Difference", plot: false },
          ],
      points: series.map((point) => ({
        x: point.month,
        label: `Month ${point.month}`,
        values: same ? [point.standardBalance] : [point.standardBalance, point.extraBalance, point.standardBalance - point.extraBalance],
      })),
      markers: [
        { index: 0, label: "Start", chip: "Start", emphasis: true, style: "solid" },
        ...(same ? payoff(result.standard, "Paid off", `Paid off: month ${result.standard.months}`) : payoff(result.standard, "Paid off without extra", `Without extra: month ${result.standard.months}`)),
        ...(same ? [] : payoff(result.accelerated, "Paid off with extra", `With extra: month ${result.accelerated.months}`)),
      ],
    }],
  };
}
