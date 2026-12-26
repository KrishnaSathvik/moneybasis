import type { GuideContent } from '../types';
const row = (id: string, group: string, name: string, amount: number) => ({ id, group, name, amount });
export const netWorthGuide: GuideContent = {
  slug: 'net-worth',
  title: 'How to Work Out Your Net Worth',
  seoTitle: 'How to Calculate Your Net Worth',
  description: 'Your net worth is what you own minus what you owe. See what to count, how to handle your home and mortgage, and what a negative number means.',
  summary: 'What you own, minus what you owe.',
  intro: 'It’s one number that shows where you stand today. It takes ten minutes and your latest statements.',
  answer: 'Add up everything you own. Subtract everything you owe. What’s left is your net worth. It can be below zero, and that’s common when you’re young or have student loans.',
  category: 'Financial Basics', relatedCalculator: 'net-worth', otherCalculators: ['budget', 'rent-vs-buy'], reviewedAt: '2026-12-26',
  relatedGuides: ['monthly-budget', 'emergency-fund', 'compound-interest'],
  ogHeadline: 'What you own minus what you owe', ogSubheadline: 'One number that shows where you stand.', fixtureIds: ['net-worth'],
  sections: [
    { id: 'what-to-count', heading: 'What to count', body: `Use today’s numbers, not what you paid.`, compare: [
      { title: 'What you own', points: ['Checking and savings', 'Investments', 'Retirement accounts', 'Your home, at what it would sell for', 'Your car, at what it would sell for'] },
      { title: 'What you owe', points: ['Mortgage', 'Car loan', 'Student loans', 'Credit cards', 'Any other loans'] },
    ], sources: ['netWorth'] },
    { id: 'example', heading: 'Example: a home with a mortgage', body: `You have $12,000 in cash, $45,000 in investments and a home worth $300,000. You owe $240,000 on the mortgage. Your net worth is $117,000.

List the home at its full value and the mortgage as a debt. If you enter only the part you own and also subtract the mortgage, you count the loan twice.`, exhibit: 'net-worth' },
    { id: 'not-cash', heading: 'It isn’t money you can spend', body: `A lot of net worth is usually tied up in a home or a retirement account. You can’t pay for a car repair with it next week.

That’s why you also need some cash you can get to.` },
    { id: 'track-it', heading: 'How to use the number', body: `One number on its own doesn’t say much. Check it once or twice a year and see which way it’s going.

It goes up when you save, when you pay down debt, and when what you own gains value. Don’t worry about small drops. Home and stock prices move around.` },
  ],
  tryIt: {
    assets: [row('cash', 'Cash', 'Cash', 12000), row('investments', 'Investments', 'Investments', 45000), row('home', 'Home', 'Home', 300000)],
    liabilities: [row('mortgage', 'Mortgage', 'Mortgage', 240000)],
    monthlySavings: 0, monthlyDebtPaydown: 0, assetReturnPercent: 0, debtInterestPercent: 0,
  },
};
