import { expect, it } from 'vitest';
import { calculateRetirement } from '@/lib/calculators/retirement';
import { matchesSharedInput } from '@/lib/use-shared-inputs';

const plan = { currentAge: 35, retirementAge: 65, currentSavings: 50000, monthlyContribution: 1000, annualReturnPercent: 7, monthlyNeed: 5000, inflationPercent: 3, withdrawalRatePercent: 4, lifeExpectancy: 90 };

it('takes Social Security and other income off what savings must cover', () => {
  const withIncome = calculateRetirement({ ...plan, monthlyOtherIncome: 2000 });
  const lowerSpending = calculateRetirement({ ...plan, monthlyNeed: 3000 });
  expect(withIncome.monthlyNeedAtRetirement).toBeCloseTo(3000 * 1.03 ** 30, 8);
  expect(withIncome.series).toEqual(lowerSpending.series);
});
it('needs nothing from savings when other income covers all spending', () => {
  const r = calculateRetirement({ ...plan, monthlyOtherIncome: 6000 });
  expect(r.monthlyNeedAtRetirement).toBe(0);
  expect(r.drawdownStatus).toBe('funded-through-horizon');
});
it('gives old links and plans without the new box the same answer as before', () => {
  expect(calculateRetirement(plan)).toEqual(calculateRetirement({ ...plan, monthlyOtherIncome: 0 }));
  expect(matchesSharedInput({ monthlyNeed: 4000 }, { monthlyNeed: 4000, monthlyOtherIncome: 0 })).toBe(true);
});
