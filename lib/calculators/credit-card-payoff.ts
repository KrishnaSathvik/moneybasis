import { simulateLoan } from "@/lib/calculators/loan-payoff";
import { assertValid } from "@/lib/validation/index";

/** A common way cards set the minimum: 1% of the balance plus the month's interest, never less than a set dollar amount. */
export const MINIMUM_BALANCE_PERCENT = 1;
export const MINIMUM_DOLLARS = 35;
const MAX_MONTHS = 1200;

export type CreditCardPlan = {
  status: "paid-off" | "never" | "too-long";
  /** Whole months until the balance is zero, or Infinity. */
  months: number;
  interest: number;
  totalPaid: number;
  firstPayment: number;
  /** Balance at the start (index 0) and after each month. */
  balances: number[];
};

export type CreditCardInput = {
  mode: "minimum" | "fixed";
  balance: number;
  aprPercent: number;
  monthlyPayment?: number;
};

export type CreditCardOption = { payment: number | null; plan: CreditCardPlan };

export type CreditCardResult = {
  firstMinimum: number;
  firstInterest: number;
  minimum: CreditCardPlan;
  /** The plan the person picked. */
  chosen: CreditCardPlan;
  /** Rows to compare: the minimum (payment null), then set amounts from smallest to largest. */
  options: CreditCardOption[];
};

export function minimumPayment(balance: number, aprPercent: number) {
  const interest = (balance * aprPercent) / 1200;
  return Math.min(balance + interest, Math.max(MINIMUM_DOLLARS, (balance * MINIMUM_BALANCE_PERCENT) / 100 + interest));
}

export function simulateMinimumPayments(balance: number, aprPercent: number): CreditCardPlan {
  let owed = balance;
  let interest = 0;
  let totalPaid = 0;
  const balances = [balance];
  while (owed > 0 && balances.length <= MAX_MONTHS) {
    const monthInterest = (owed * aprPercent) / 1200;
    const payment = minimumPayment(owed, aprPercent);
    owed = payment >= owed + monthInterest ? 0 : owed + monthInterest - payment;
    interest += monthInterest;
    totalPaid += payment;
    balances.push(owed);
  }
  return {
    status: owed === 0 ? "paid-off" : "too-long",
    months: owed === 0 ? balances.length - 1 : Infinity,
    interest,
    totalPaid,
    firstPayment: minimumPayment(balance, aprPercent),
    balances,
  };
}

export function simulateSetPayment(balance: number, aprPercent: number, payment: number): CreditCardPlan {
  const loan = simulateLoan(balance, aprPercent, payment);
  return {
    status: loan.status === "non-amortizing" ? "never" : loan.status === "horizon-exceeded" ? "too-long" : "paid-off",
    months: loan.months,
    interest: loan.interest,
    totalPaid: loan.totalPaid,
    firstPayment: loan.schedule[0]?.payment ?? 0,
    balances: [balance, ...loan.schedule.map((row) => row.remaining)],
  };
}

/** Two rounder, larger payments to compare with the one entered. */
function largerPayments(payment: number) {
  const step = payment < 500 ? 50 : payment < 2000 ? 100 : 10 ** Math.floor(Math.log10(payment)) / 2;
  const first = Math.ceil((payment + step / 2) / step) * step;
  return [first, first + step];
}

export function calculateCreditCardPayoff(input: CreditCardInput): CreditCardResult {
  assertValid("credit-card", input);
  const { balance, aprPercent } = input;
  const minimum = simulateMinimumPayments(balance, aprPercent);
  const firstMinimum = minimumPayment(balance, aprPercent);
  const base = input.mode === "minimum" ? Math.ceil(firstMinimum) : (input.monthlyPayment ?? 0);
  // Skip larger payments that would clear the card in the first month anyway.
  const payoffNow = balance + (balance * aprPercent) / 1200;
  const payments = [base, ...largerPayments(base).filter((payment) => payment < payoffNow)];
  const options: CreditCardOption[] = [
    { payment: null, plan: minimum },
    ...payments.map((payment) => ({ payment, plan: simulateSetPayment(balance, aprPercent, payment) })),
  ];
  return {
    firstMinimum,
    firstInterest: (balance * aprPercent) / 1200,
    minimum,
    chosen: input.mode === "minimum" ? minimum : options[1].plan,
    options,
  };
}
