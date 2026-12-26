import type { CalculatorSlug } from "@/lib/calculators/catalog";

/** Words on a calculator page that a visitor may not know, in plain English. */
export const calculatorTerms: Partial<Record<CalculatorSlug, { term: string; meaning: string }[]>> = {
  mortgage: [
    { term: "Principal", meaning: "The part of your payment that pays off the loan." },
    { term: "Interest", meaning: "What the lender charges you for borrowing the money." },
    { term: "PMI", meaning: "Insurance lenders usually add when you put down less than 20%. It protects the lender." },
    { term: "HOA", meaning: "Monthly dues some neighborhoods and condo buildings charge." },
  ],
  "salary-hourly": [
    { term: "Take-home pay", meaning: "What’s left after federal income tax, Social Security and Medicare." },
    { term: "Pre-tax deductions", meaning: "Money taken from your pay before income tax, like a 401(k) or health insurance." },
    { term: "Head of household", meaning: "For people who aren’t married and pay most of the cost of a home for a child or relative." },
  ],
  "loan-payoff": [
    { term: "Principal", meaning: "The part of your payment that lowers what you owe." },
    { term: "Interest", meaning: "What the lender charges you each month on what you still owe." },
  ],
  "credit-card-payoff": [
    { term: "APR", meaning: "Your card’s yearly interest rate. It’s on your statement." },
    { term: "Minimum payment", meaning: "The least you can pay each month without a late fee." },
  ],
  retirement: [
    { term: "4% rule", meaning: "A rule of thumb: take out 4% of your savings in the first year, then raise it with inflation." },
  ],
  "debt-snowball": [
    { term: "Snowball", meaning: "Pay off the smallest balance first." },
    { term: "Avalanche", meaning: "Pay off the highest interest rate first." },
    { term: "APR", meaning: "The yearly interest rate on a debt." },
  ],
  "rent-vs-buy": [
    { term: "Closing costs", meaning: "Fees you pay once when you buy, often 2% to 5% of the price." },
    { term: "Selling costs", meaning: "Agent fees and taxes when you sell, often 5% to 7% of the price." },
  ],
};
