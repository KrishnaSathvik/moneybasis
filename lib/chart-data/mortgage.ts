import type { MortgageResult } from "@/lib/calculators/mortgage";
import type { ChartModel } from "./types";
import { money } from "./helpers";

export function mortgageChart(result: MortgageResult): ChartModel {
  return {
    title: "What you still owe",
    summary: result.status === "no-loan"
      ? "You’re paying in full, so there’s no loan."
      : `Your ${money(result.loanAmount)} loan is paid off in ${result.years.length} years.`,
    views: [
      {
        id: "balance",
        label: "Still owed",
        kind: "area",
        columns: [
          { label: "Still owed", tone: "primary" },
          { label: "Paid off so far", plot: false },
          { label: "Interest paid this year", plot: false },
        ],
        points: [
          { x: 0, label: "Start", values: [result.loanAmount, 0, 0] },
          ...result.years.map((row) => ({
            x: row.year,
            label: `Year ${row.year}`,
            values: [row.balance, result.loanAmount - row.balance, row.interest],
          })),
        ],
        markers: [
          { index: 0, label: "Start", chip: "Start", emphasis: true, style: "solid" },
          { index: result.years.length, label: "Paid off", chip: "Paid off", emphasis: true, style: "solid" },
        ],
      },
      {
        id: "split",
        label: "Where payments go",
        kind: "bar",
        stacked: true,
        columns: [
          { label: "To the loan", tone: "primary" },
          { label: "To interest", tone: "cost" },
          { label: "You pay", plot: false },
        ],
        points: result.years.map((row) => ({
          x: row.year,
          label: `Year ${row.year}`,
          values: [row.principal, row.interest, row.payment],
        })),
      },
    ],
  };
}
