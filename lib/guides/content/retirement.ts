import type { GuideContent } from '../types';
import { about as a, money as m } from '../numbers';

export const retirementGuides: GuideContent[] = [
{
  slug: 'four-percent-rule',
  title: 'The 4% Rule for Retirement',
  seoTitle: 'The 4% Rule: How Much Can You Take Out in Retirement?',
  description: 'The 4% rule says to take out 4% of your savings in the first year of retirement, then raise it with inflation. See an example and where the rule falls short.',
  summary: 'Take out 4% in the first year, then raise it with inflation.',
  intro: 'You’ve saved for years. The 4% rule is a rough guide to how much you can spend each year without running out.',
  answer: 'In your first year of retirement, take out 4% of your savings. Each year after that, take out the same amount plus inflation. In past US markets, that made money last about 30 years. It’s a rule of thumb, not a promise.',
  category: 'Retirement', relatedCalculator: 'retirement', otherCalculators: ['compound-interest'], reviewedAt: '2026-12-26',
  relatedGuides: ['how-much-do-i-need-to-retire', 'nominal-vs-real-return', 'compound-interest'],
  ogHeadline: 'How much can you take out?', ogSubheadline: 'The 4% rule in plain English.', fixtureIds: ['retirement'],
  sections: [
    { id: 'example', heading: 'Example: $750,000 saved', body: `4% of $750,000 is $30,000. That’s your first year, or $2,500 a month.

If prices rise 3%, you take out $30,900 in year two. In year three it’s about $31,800. You don’t work out 4% again each year. You just give yourself a raise for inflation.`, exhibit: 'retirement-rates' },
    { id: 'where-from', heading: 'Where the 4% comes from', body: `In 1994, a financial planner named William Bengen tested past US stock and bond returns. He found that starting at 4% lasted about 30 years even through some of the worst times. A 1998 study by three professors at Trinity University found much the same.

Both looked at the past. The future can be better or worse.`, sources: ['bengenText', 'trinity'] },
    { id: 'limits', heading: 'Where it falls short', body: `**A long retirement.** If you stop working at 50, your money may need to last 40 years or more. Many people start lower, at 3% or 3.5%.

**A bad start.** If the market drops in your first few years, you’re selling at low prices, and there’s less left to recover.

**Taxes and fees.** They come out of the 4%. $30,000 from a regular 401(k) isn’t $30,000 to spend.`, sources: ['fees'] },
    { id: 'flexible', heading: 'You can bend it', body: `Few people spend exactly the same amount every year. If the market has a bad year, skip your raise or cut back a little. That helps your money last.

Social Security is separate. The 4% only has to cover what Social Security and any pension don’t.`, sources: ['socialSecurityPlanning'] },
  ],
  tryIt: { currentAge: 65, retirementAge: 65, currentSavings: 750000, monthlyContribution: 0, annualReturnPercent: 5, monthlyNeed: 2500, monthlyOtherIncome: 0, inflationPercent: 3, contributionIncreasePercent: 0, withdrawalRatePercent: 4, lifeExpectancy: 90 },
},
{
  slug: 'how-much-do-i-need-to-retire',
  title: 'How Much Do I Need to Retire?',
  seoTitle: 'How Much Do I Need to Retire? A Simple Way to Find Out',
  description: 'Take your yearly spending, subtract Social Security, and multiply by 25. See an example for $5,000 a month and how to check if you’re on track.',
  summary: 'Your yearly spending, minus Social Security, times 25.',
  intro: 'You don’t need a perfect number. You need a good first guess and a way to see if you’re heading there.',
  answer: 'Work out what you’ll spend in a year. Subtract Social Security and any pension. Multiply what’s left by 25. If you need $36,000 a year from savings, aim for about $900,000 at today’s prices.',
  category: 'Retirement', relatedCalculator: 'retirement', otherCalculators: ['compound-interest', 'savings-goal'], reviewedAt: '2026-12-26',
  relatedGuides: ['four-percent-rule', 'compound-interest', 'nominal-vs-real-return'],
  ogHeadline: 'How much is enough?', ogSubheadline: 'A simple way to find your retirement number.', fixtureIds: ['retire-need'],
  sections: [
    { id: 'steps', heading: 'Work it out in three steps', body: `**1. What will you spend?** Start with what you spend now. Take off costs that will be gone, like commuting or a paid-off mortgage. Add ones that may grow, like health care and travel.

**2. What will come in anyway?** Most people get Social Security. You can see your own estimate at ssa.gov. Add any pension or rent you collect.

**3. Multiply the gap by 25.** That’s the 4% rule turned around. If you take out 4% a year, you need 25 times that amount.`, sources: ['socialSecurityPlanning', 'retirement'] },
    { id: 'target', heading: 'Example: $5,000 a month', body: `You plan to spend $5,000 a month and expect $2,000 from Social Security. Your savings need to cover $3,000 a month, or $36,000 a year.

Take out less each year and you need more saved. Take out more and you need less, but there’s a bigger chance of running out.`, exhibit: 'retire-target' },
    { id: 'example', heading: 'Are you on track?', body: `Say you’re 35 with $50,000 saved, and you add $1,000 a month until you’re 65. At 7% a year you’d have about ${a('retireNeed.nest')}.

That sounds like plenty. But prices go up for 30 years too. At 3% inflation, it would buy what about ${a('retireNeed.nestToday')} buys today. You needed $900,000, so you’re short.`, figures: [
      { label: 'You’d have, at today’s prices', value: a('retireNeed.nestToday') },
      { label: 'You’d need', value: m('retireNeed.target4') },
    ] },
    { id: 'closing-gap', heading: 'How to close the gap', body: `**Save a bit more.** Start with any match your job gives you. In 2027 you can put up to $25,500 in a 401(k), and more if you’re 50 or older.

**Work a little longer.** You add more, your money grows longer, and it has fewer years to cover.

**Wait for Social Security.** Your monthly check gets bigger for each year you wait, up to age 70.

**Plan to spend less.** Cutting $300 a month lowers the amount you need by $90,000.`, sources: ['limits401k', 'socialSecurityPlanning'] },
    { id: 'limits', heading: 'It’s a rough number', body: `Real returns go up and down, and nobody knows future prices. Taxes will take some of what you withdraw from a regular 401(k) or IRA. Check your number once a year and adjust.` },
  ],
  tryIt: { currentAge: 35, retirementAge: 65, currentSavings: 50000, monthlyContribution: 1000, annualReturnPercent: 7, monthlyNeed: 5000, monthlyOtherIncome: 2000, inflationPercent: 3, contributionIncreasePercent: 0, withdrawalRatePercent: 4, lifeExpectancy: 90 },
},
];
