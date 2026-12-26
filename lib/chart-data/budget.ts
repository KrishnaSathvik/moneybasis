import type { BudgetResult } from "@/lib/calculators/budget";
import type { ChartModel, ChartView } from "./types";
import { composition, money, percent } from "./helpers";

export function budgetChart(result: BudgetResult): ChartModel {
  const income = result.expenses + result.surplus;
  const view = composition(result.chartItems, result.expenses, "spending");
  view.label = "Chart";
  view.centerLabel = "Expenses";
  view.columns.push({ label: "Share of income", format: "percent", plot: false });
  view.points.forEach((point) => point.values.push(percent(point.values[0]!, income)));
  const categories: ChartView = {
    ...view,
    id: "categories",
    label: "List",
    kind: "horizontal",
    centerLabel: undefined,
    points: result.chartItems.map((item) => ({
      label: item.name,
      values: [item.amount, percent(item.amount, result.expenses), percent(item.amount, income)],
    })),
  };
  return {
    title: "Where your money goes",
    summary: `You spend ${money(result.expenses)} a month. ${result.surplus < 0 ? `That’s ${money(-result.surplus)} more than you bring in.` : `${money(result.surplus)} is left over.`}`,
    views: [view, categories],
  };
}
