import type { RetirementResult } from "@/lib/calculators/retirement";
import type { ChartModel } from "./types";
import { money } from "./helpers";

export function retirementChart(result: RetirementResult): ChartModel {
  const accumulation = result.series.filter((point) => point.phase === "accumulation");
  const last = accumulation.at(-1)!;
  const drawdown = [last, ...result.series.filter((point) => point.phase === "drawdown")];
  const depleted = result.drawdownStatus === "depleted";
  return {
    title: "Your savings over time",
    summary: `${money(result.nestEgg)} at ${last.age}. ${depleted ? `It runs out around age ${Math.floor(drawdown.at(-1)!.age)}.` : `It lasts past age ${drawdown.at(-1)!.age}.`}`,
    views: [
      {
        id: "growth",
        label: "While you save",
        kind: "area",
        columns: [
          { label: "Savings", tone: "retirement" },
          { label: "You put in", plot: false },
          { label: "Growth", plot: false },
        ],
        points: accumulation.map((point) => ({
          x: point.age,
          label: `Age ${Number(point.age.toFixed(2))}`,
          values: [point.value, point.contributed ?? null, point.growth ?? null],
        })),
        markers: [
          { index: 0, label: "Current age", chip: `Now: ${accumulation[0]?.age ?? ""}`, emphasis: true, style: "solid" },
          { index: accumulation.length - 1, label: "Retirement", chip: `Retire: ${last.age}`, emphasis: true, style: "solid" },
        ],
      },
      {
        id: "drawdown",
        label: "After you retire",
        kind: "area",
        columns: [
          { label: "Savings left", tone: "retirement" },
          { label: "Taken out that year", plot: false },
        ],
        points: drawdown.map((point) => ({
          x: point.age,
          label: `Age ${Number(point.age.toFixed(2))}`,
          values: [point.value, point.annualSpending ?? null],
        })),
        markers: [
          { index: 0, label: "Retirement", chip: `Retire: ${drawdown[0]?.age ?? ""}`, emphasis: true, style: "solid" },
          { index: drawdown.length - 1, label: depleted ? `Savings run out · age ${Math.floor(drawdown.at(-1)!.age)}` : `Age ${drawdown.at(-1)!.age}`, chip: depleted ? `Runs out: age ${Math.floor(drawdown.at(-1)!.age)}` : `Age ${drawdown.at(-1)!.age}`, emphasis: true, style: "dashed" },
        ],
      },
    ],
  };
}
