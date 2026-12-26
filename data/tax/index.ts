import { tax2025 } from "./2025";
import { tax2026 } from "./2026";
import { tax2027 } from "./2027";
import type { TaxYearData } from "./types";

export type { FilingStatus, TaxBracket, TaxYearData } from "./types";

/** The year the salary calculator opens on. Add a year file and its entry below to support a new one. */
export const CURRENT_TAX_YEAR = 2027;

export const taxYears: Record<number, TaxYearData> = {
  2025: tax2025,
  2026: tax2026,
  2027: tax2027,
};

/** Newest first, for menus. */
export const supportedTaxYears = Object.keys(taxYears).map(Number).sort((a, b) => b - a);

export function getTaxYearData(year = CURRENT_TAX_YEAR): TaxYearData {
  const data = taxYears[year];
  if (!data) {
    throw new Error(`No tax data available for ${year}`);
  }
  return data;
}
