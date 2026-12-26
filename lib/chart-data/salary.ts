import type { SalaryResult } from "@/lib/calculators/salary";
import type { ChartColumn, ChartModel } from "./types";
import { money, percent } from "./helpers";

export function salaryChart(result: SalaryResult): ChartModel {
  const medicareBase = result.medicare - result.additionalMedicare;
  const parts: { label: string; tone: ChartColumn["tone"]; amount: number }[] = [
    { label: "Take-home pay", tone: "primary", amount: result.netAnnual },
    { label: "Federal income tax", tone: "cost", amount: result.federalTax },
    { label: "Social Security", tone: "retirement", amount: result.socialSecurity },
    { label: "Medicare", tone: "neutral", amount: medicareBase },
  ];
  if (result.additionalMedicare > 0) parts.push({ label: "Extra Medicare for high pay", tone: "savings", amount: result.additionalMedicare });
  if (result.pretax > 0) parts.push({ label: "401(k), health insurance and similar", tone: "growth", amount: result.pretax });
  return {
    title: "Where your pay goes",
    summary: `You keep about ${money(result.netAnnual)} of ${money(result.annualSalary)}.`,
    views: [
      {
        id: "pay",
        label: "Where your pay goes",
        kind: "horizontal",
        stacked: true,
        columns: [
          ...parts.map((part) => ({ label: part.label, tone: part.tone })),
          { label: "Pay before tax", plot: false },
          ...parts.map((part) => ({ label: `${part.label}, share of pay`, format: "percent" as const, plot: false })),
        ],
        points: [{
          label: "A year of pay",
          values: [...parts.map((part) => part.amount), result.annualSalary, ...parts.map((part) => percent(part.amount, result.annualSalary))],
        }],
      },
    ],
  };
}
