import { describe, expect, it } from 'vitest';
import { calculateMortgage } from '@/lib/calculators/mortgage';
import { calculateInvestment } from '@/lib/calculators/investment';
import { calculateSalary } from '@/lib/calculators/salary';
import { simulateLoan } from '@/lib/calculators/loan-payoff';
import { calculateNetWorth } from '@/lib/calculators/net-worth';
import { calculateBudget } from '@/lib/calculators/budget';
import { calculateRetirement } from '@/lib/calculators/retirement';
import { calculateSavingsGoal } from '@/lib/calculators/savings-goal';
import { calculateDebtSnowball } from '@/lib/calculators/debt-snowball';
import { calculateRentVsBuy } from '@/lib/calculators/rent-vs-buy';
import { calculateCreditCardPayoff } from '@/lib/calculators/credit-card-payoff';
import fixtures from '@/lib/guides/fixtures.json';
const engines = { calculateMortgage, calculateInvestment, calculateSalary, simulateLoan, calculateNetWorth, calculateBudget, calculateRetirement, calculateSavingsGoal, calculateDebtSnowball, calculateRentVsBuy, calculateCreditCardPayoff };
describe('independently derived guide examples against frozen engines', () => {
  for (const fixture of fixtures.cases) it(fixture.id, () => {
    const engine = engines[fixture.function as keyof typeof engines] as (...args: unknown[]) => unknown;
    const actual = engine(...fixture.args);
    for (const [path, expected] of Object.entries(fixture.expected)) {
      const value = path.split('.').reduce<unknown>((v, key) => Array.isArray(v) && key === 'last' ? v.at(-1) : (v as Record<string, unknown>)[key], actual);
      if (typeof expected === 'number') {
        expect(typeof value, path).toBe('number');
        expect(Math.abs(Number(value) - expected), `${fixture.id}: ${path}`).toBeLessThanOrEqual(path.endsWith('months') ? 0 : fixture.tolerance);
      } else expect(value, path).toBe(expected);
    }
  });
});
const run = (id: string) => {
  const fixture = fixtures.cases.find((item) => item.id === id)!;
  return (engines[fixture.function as keyof typeof engines] as (...args: unknown[]) => unknown)(...fixture.args);
};
it('adds up every pay and budget breakdown', () => {
  const { exhibits: e } = fixtures;
  const total = (rows: (string | number)[][]) => rows.reduce((sum, row) => sum + Number(row[1]), 0);
  expect(total(e.salary.rows)).toBeCloseTo(75000, 8);
  expect(total(e.gross.rows)).toBeCloseTo(75000, 8);
  expect(total(e.budget.rows)).toBe(5000);
  expect(total(e['net-worth'].rows.slice(0, -1))).toBe(Number(e['net-worth'].rows.at(-1)![1]));
  for (const column of [1, 2]) expect(e['rule-plan'].rows.reduce((sum, row) => sum + Number(row[column]), 0)).toBe(5000);
});
it('matches every charted point with the calculators', () => {
  const e = fixtures.exhibits;
  const mortgage = run('mortgage') as ReturnType<typeof calculateMortgage>;
  for (const row of e.mortgage.rows) { const point = mortgage.years[row[0] - 1]; expect(point.principal).toBeCloseTo(row[1], 2); expect(point.interest).toBeCloseTo(row[2], 2); }
  const investment = run('compound-monthly') as ReturnType<typeof calculateInvestment>;
  for (const row of e.compound.rows) { const point = investment.series.find((item) => item.year === row[0])!; expect(point.contributed).toBeCloseTo(row[1], 2); expect(point.portfolio).toBeCloseTo(row[2], 2); }
  for (const payment of [300, 400] as const) {
    const loan = run(`loan-${payment}`) as ReturnType<typeof simulateLoan>;
    for (const row of e.loan.rows) expect(row[0] === 0 ? 10000 : loan.schedule[Math.min(row[0], loan.schedule.length) - 1].remaining).toBeCloseTo(row[payment === 300 ? 1 : 2], 2);
  }
  const real = run('nominal-real') as ReturnType<typeof calculateInvestment>;
  for (const row of e.real.rows) { const point = real.series.find((item) => item.year === row[0])!; expect(point.portfolio).toBeCloseTo(row[1], 2); expect(point.realPortfolio).toBeCloseTo(row[2], 2); }
  const rent = run('rent-real-30') as ReturnType<typeof calculateRentVsBuy>;
  for (const row of e['rent-buy'].rows) { const point = rent.series.find((item) => item.year === row[0])!; expect(point.buyNetWorth).toBeCloseTo(row[1], 2); expect(point.rentNetWorth).toBeCloseTo(row[2], 2); }
  const [snowball, avalanche] = ['debt-snowball', 'debt-avalanche'].map((id) => run(id) as ReturnType<typeof calculateDebtSnowball>);
  expect(e.debt.rows[0].slice(1)).toEqual([snowball, avalanche].map((plan) => `${Math.min(...plan.payoffOrder.map((debt) => debt.months))} months`));
});
