import { describe, expect, it } from 'vitest';
import { calculateCreditCardPayoff, minimumPayment } from '@/lib/calculators/credit-card-payoff';
import { InputValidationError } from '@/lib/validation/index';

const card = { mode: 'fixed' as const, balance: 5000, aprPercent: 22, monthlyPayment: 200 };

describe('credit card payoff', () => {
  it('sets the minimum at 1% of the balance plus interest, at least $35, never more than what is owed', () => {
    expect(minimumPayment(5000, 22)).toBeCloseTo(50 + 91.6666667, 6);
    expect(minimumPayment(1000, 0)).toBe(35);
    expect(minimumPayment(20, 22)).toBeCloseTo(20.3666667, 6);
  });
  // Worked out separately in Python Decimal.
  it.each([[5000, 22, 197, 7673.11], [3000, 22, 146, 4006.41], [1000, 30, 51, 775.79], [10000, 29.99, 280, 23267.65], [5000, 0, 136, 0]])('pays off $%i at %f%% with the minimum in %i months', (balance, aprPercent, months, interest) => {
    const { chosen } = calculateCreditCardPayoff({ mode: 'minimum', balance, aprPercent });
    expect(chosen.months).toBe(months);
    expect(chosen.interest).toBeCloseTo(interest, 2);
    expect(chosen.totalPaid).toBeCloseTo(balance + interest, 2);
    expect(chosen.balances.at(-1)).toBe(0);
  });
  it('pays off a set amount and shows larger payments that cost less', () => {
    const r = calculateCreditCardPayoff(card);
    expect(r.chosen.months).toBe(34);
    expect(r.chosen.interest).toBeCloseTo(1749.88, 2);
    expect(r.options.map((o) => o.payment)).toEqual([null, 200, 250, 300]);
    const interest = r.options.map((o) => o.plan.interest);
    expect([...interest].sort((a, b) => b - a)).toEqual(interest);
  });
  it('says when a payment never clears the card', () => {
    expect(calculateCreditCardPayoff({ ...card, monthlyPayment: 91 }).chosen.status).toBe('never');
    expect(calculateCreditCardPayoff({ ...card, monthlyPayment: 0 }).chosen.status).toBe('never');
    expect(calculateCreditCardPayoff({ ...card, monthlyPayment: 100 }).chosen).toMatchObject({ status: 'paid-off', months: 137 });
  });
  it('handles an empty balance, a tiny balance and a huge one', () => {
    expect(calculateCreditCardPayoff({ ...card, balance: 0 }).chosen).toMatchObject({ status: 'paid-off', months: 0 });
    expect(calculateCreditCardPayoff({ ...card, balance: 20 }).chosen.months).toBe(1);
    expect(calculateCreditCardPayoff({ ...card, mode: 'minimum', balance: 1e12 }).chosen.status).toBe('too-long');
  });
  it('rejects blank and negative numbers', () => {
    for (const patch of [{ balance: Number.NaN }, { balance: -1 }, { aprPercent: 101 }, { monthlyPayment: -5 }]) expect(() => calculateCreditCardPayoff({ ...card, ...patch })).toThrow(InputValidationError);
  });
});
