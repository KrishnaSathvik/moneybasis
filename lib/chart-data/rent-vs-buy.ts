import type { RentVsBuyResult } from "@/lib/calculators/rent-vs-buy";
import type { ChartModel } from "./types";

export function rentBuyChart(result: RentVsBuyResult): ChartModel {
  return {
    title: "What you’d have each year",
    summary: "If you sold the home that year, or cashed in the renter’s investments.",
    note: "If you sold the home that year, or cashed in the renter’s investments.",
    views: [
      {
        id: "position",
        label: "What you’d have",
        kind: "line",
        columns: [
          { label: "If you buy", tone: "primary" },
          { label: "If you rent", tone: "growth" },
          { label: "Difference", plot: false },
        ],
        points: result.series.map((point) => ({
          x: point.year,
          label: `Year ${point.year}`,
          values: [point.buyNetWorth, point.rentNetWorth, point.buyNetWorth - point.rentNetWorth],
        })),
        markers: [
          { index: result.series.findIndex((point) => point.year === result.yearsToStay), label: "When you plan to leave", chip: `Your stay: ${result.yearsToStay} years`, style: "solid" },
          ...(result.breakevenYear === null
            ? []
            : [{ index: result.series.findIndex((point) => point.year === result.breakevenYear), label: `Buying gets ahead · Year ${result.breakevenYear}`, chip: `Buying gets ahead: year ${result.breakevenYear}`, style: "dashed" as const }]),
        ],
      },
      {
        id: "costs",
        label: "What you’d pay",
        kind: "horizontal",
        columns: [
          { label: "Buying", tone: "primary" },
          { label: "Renting", tone: "growth" },
        ],
        points: result.costRows
          .filter((row) => !/down payment|invested/i.test(row.label))
          .map((row) => ({ label: row.label, values: [row.buy, row.rent] })),
      },
    ],
  };
}
