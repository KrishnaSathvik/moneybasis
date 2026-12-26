import type { CreditCardPlan, CreditCardResult } from "@/lib/calculators/credit-card-payoff";
import { formatDurationLong, formatMoney } from "@/lib/format";
import type { ChartModel } from "./types";

/** The balance over time paying the minimum, next to a set amount every month. */
export function creditCardChart(result: CreditCardResult): ChartModel {
  const set = result.options[1];
  const name = `${formatMoney(set.payment ?? 0)} a month`;
  // A payment that never clears the card makes its line grow without limit, so stop where the minimum ends.
  const paid = [result.minimum, set.plan].filter((plan) => plan.status === "paid-off").map((plan) => plan.months);
  const last = paid.length ? Math.max(...paid) : 120;
  const at = (plan: CreditCardPlan, month: number) =>
    plan.balances[month] ?? (plan.status === "paid-off" ? 0 : null);
  return {
    title: "What you still owe",
    summary: `Paying the minimum: ${describe(result.minimum)}. Paying ${name}: ${describe(set.plan)}.`,
    views: [{
      id: "balances",
      label: "What you still owe",
      kind: "line",
      columns: [
        { label: "Minimum only", tone: "cost" },
        { label: name, tone: "primary" },
      ],
      points: Array.from({ length: last + 1 }, (_, month) => ({
        x: month,
        label: `Month ${month}`,
        values: [at(result.minimum, month), at(set.plan, month)],
      })),
      markers: [
        { index: 0, label: "Start", chip: "Start", emphasis: true, style: "solid" },
        ...(set.plan.status === "paid-off" && set.plan.months > 0 && set.plan.months < last
          ? [{ index: set.plan.months, label: `Paid off at ${name}`, chip: `Paid off: month ${set.plan.months}`, emphasis: true as const, style: "dashed" as const }]
          : []),
      ],
    }],
  };
}

function describe(plan: CreditCardPlan) {
  if (plan.status === "never") return "never paid off";
  return plan.status === "too-long" ? "over 100 years" : formatDurationLong(plan.months);
}
