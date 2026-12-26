import { sourceLinks } from "@/lib/sources";
import type { TaxYearData } from "./types";

/**
 * Tax year 2027 federal income tax data.
 * Brackets and standard deductions: IRS Revenue Procedure 2026-35.
 * Social Security wage base: SSA contribution and benefit base for 2027.
 * 401(k) limit: IRS Notice 2026-66.
 */
export const tax2027: TaxYearData = {
  year: 2027,
  sources: sourceLinks("irs2027", "ssa", "medicare"),
  source:
    "IRS Revenue Procedure 2026-35; SSA contribution and benefit base for 2027",
  standardDeduction: {
    single: 16_600,
    mfj: 33_200,
    hoh: 24_925,
  },
  brackets: {
    single: [
      { rate: 0.1, cap: 12_800 },
      { rate: 0.12, cap: 52_025 },
      { rate: 0.22, cap: 109_125 },
      { rate: 0.24, cap: 208_325 },
      { rate: 0.32, cap: 264_550 },
      { rate: 0.35, cap: 661_375 },
      { rate: 0.37, cap: Number.POSITIVE_INFINITY },
    ],
    mfj: [
      { rate: 0.1, cap: 25_600 },
      { rate: 0.12, cap: 104_050 },
      { rate: 0.22, cap: 218_250 },
      { rate: 0.24, cap: 416_650 },
      { rate: 0.32, cap: 529_100 },
      { rate: 0.35, cap: 793_650 },
      { rate: 0.37, cap: Number.POSITIVE_INFINITY },
    ],
    hoh: [
      { rate: 0.1, cap: 18_250 },
      { rate: 0.12, cap: 69_650 },
      { rate: 0.22, cap: 109_100 },
      { rate: 0.24, cap: 208_300 },
      { rate: 0.32, cap: 264_550 },
      { rate: 0.35, cap: 661_350 },
      { rate: 0.37, cap: Number.POSITIVE_INFINITY },
    ],
  },
  socialSecurityWageBase: 192_300,
  socialSecurityRate: 0.062,
  medicareRate: 0.0145,
  retirement401kLimit: 25_500,
};
