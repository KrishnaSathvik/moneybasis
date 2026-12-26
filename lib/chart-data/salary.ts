import type { SalaryResult } from "@/lib/calculators/salary";

/** Every dollar of a year's pay, split into what you keep and what comes out. */
export function payBreakdown(result: SalaryResult): { label: string; amount: number }[] {
  return [
    { label: "Take-home pay", amount: result.netAnnual },
    { label: "Federal income tax", amount: result.federalTax },
    { label: "Social Security", amount: result.socialSecurity },
    { label: "Medicare", amount: result.medicare - result.additionalMedicare },
    { label: "Extra Medicare for high pay", amount: result.additionalMedicare },
    { label: "401(k), health insurance and similar", amount: result.pretax },
  ].filter((part) => part.amount > 0 || part.label === "Take-home pay");
}
