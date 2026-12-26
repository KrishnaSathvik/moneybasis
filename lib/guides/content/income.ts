import type { GuideContent } from '../types';
import { money as m } from '../numbers';

const pay = { mode: 'salary', annualSalary: 75000, hourlyRate: 30, hoursPerWeek: 40, weeksPerYear: 52, filingStatus: 'single', taxYear: 2027, traditional401k: 0, healthInsurance: 0, otherPretax: 0 };
const month = (savings: boolean) => ({ monthlyIncome: 5000, categories: [{ name: 'Housing', amount: 1500 }, { name: 'Everything else', amount: 2200 }, ...(savings ? [{ name: 'Savings', amount: 500 }] : [])] });

export const incomeGuides: GuideContent[] = [
{
  slug: 'salary-vs-hourly',
  title: 'Salary to Hourly: How to Convert Your Pay',
  seoTitle: 'Salary to Hourly: How to Convert Your Pay',
  description: 'Divide your salary by 2,080 to get your hourly pay, or multiply your hourly pay by 2,080 to get a salary. With examples and what you take home after tax in 2027.',
  summary: 'Divide a salary by 2,080 hours, or multiply an hourly rate by it.',
  intro: 'Comparing a salaried job with an hourly one is easier when both are in the same terms.',
  answer: 'Divide your salary by 2,080 to get an hourly rate. That’s 40 hours a week for 52 weeks. So $75,000 a year is about $36 an hour. To go the other way, multiply your hourly pay by 2,080.',
  category: 'Income & Budgeting', relatedCalculator: 'salary-hourly', otherCalculators: ['budget'], reviewedAt: '2026-12-26',
  relatedGuides: ['gross-vs-net-pay', 'monthly-budget', '50-30-20-budget'],
  ogHeadline: 'What is your salary per hour?', ogSubheadline: '$75,000 a year is about $36 an hour.', fixtureIds: ['salary-hourly', 'salary-2027'],
  sections: [
    { id: 'example', heading: 'Example: $30 an hour', body: `At $30 an hour, full time, you’d earn $62,400 a year before tax. Here’s what that looks like for each way of getting paid.

Every 2 weeks and twice a month sound the same, but they aren’t. Every 2 weeks means 26 paychecks a year. Twice a month means 24, so each one is a bit bigger.`, exhibit: 'pay-periods' },
    { id: 'your-hours', heading: 'If you don’t work 40 hours or 52 weeks', body: `Use your own numbers. Multiply your hours a week by the weeks you get paid for.

Say you work 35 hours a week and take 2 weeks off without pay. That’s 35 × 50, or 1,750 hours. On a $75,000 salary, that works out to about $43 an hour.

Paid vacation counts as paid weeks. Unpaid time off doesn’t.` },
    { id: 'take-home', heading: 'What you take home after tax', body: `In 2027, a single person earning $75,000 takes home about ${m('salary.netAnnual')} after federal income tax, Social Security and Medicare. That’s about $5,156 a month.

State tax would come out on top of that. Some states don’t have one.`, exhibit: 'salary', sources: ['irs2027', 'ssa'] },
    { id: 'comparing-jobs', heading: 'Comparing two jobs', body: `The hourly number doesn’t tell you everything. Check these too.

**Overtime.** Many hourly jobs pay extra after 40 hours. Many salaried jobs don’t.

**Benefits.** Health insurance, paid time off and money your employer adds to a 401(k) can be worth thousands a year.

**Real hours.** A salaried job that takes 50 hours a week pays less per hour than it looks.` },
  ],
  tryIt: { ...pay, mode: 'hourly', annualSalary: 62400 },
},
{
  slug: 'gross-vs-net-pay',
  title: 'Gross Pay vs Net Pay',
  seoTitle: 'Gross Pay vs Net Pay: Is Gross Before or After Taxes?',
  description: 'Gross pay is before taxes. Net pay is what lands in your bank account. See what comes out of a $75,000 salary in 2027, with real numbers.',
  summary: 'Gross is before taxes. Net is what you actually get.',
  intro: 'You were offered one number and your bank account shows a smaller one. Here’s what happens in between.',
  answer: 'Gross pay is what you earn before taxes. Net pay is what you take home after taxes and other deductions. When a job offer says $75,000, that’s gross.',
  category: 'Income & Budgeting', relatedCalculator: 'salary-hourly', otherCalculators: ['budget'], reviewedAt: '2026-12-26',
  relatedGuides: ['salary-vs-hourly', 'monthly-budget', '50-30-20-budget'],
  ogHeadline: 'Gross pay is before taxes', ogSubheadline: 'Net pay is what lands in your bank account.', fixtureIds: ['salary-2027', 'salary-deductions'],
  sections: [
    { id: 'example', heading: 'Example: a $75,000 salary in 2027', body: `A single person with no other deductions keeps about ${m('salary.netAnnual')} of a $75,000 salary. State tax isn’t included.`, exhibit: 'salary', sources: ['irs2027', 'ssa', 'medicare'] },
    { id: 'what-comes-out', heading: 'What comes out of your paycheck', body: `**Federal income tax.** It depends on how much you earn and whether you’re single or married. You don’t pay tax on all of it. In 2027 the first $16,600 is tax-free for a single person.

**Social Security.** 6.2% of your pay, up to $192,300 in 2027.

**Medicare.** 1.45% of your pay. High earners pay a little more.

**State and city tax.** Depends on where you live. Some states have none.

**Things you signed up for.** Health insurance, a 401(k), parking or union dues.`, sources: ['irs2027', 'ssa', 'medicare'] },
    { id: 'with-deductions', heading: 'What a 401(k) and health insurance change', body: `Now say the same person puts $10,000 in a 401(k) and pays $2,000 for health insurance through work.

Their take-home pay drops by about $9,770, not by the full $12,000. That’s because the money comes out before income tax, so the tax bill is smaller. And the $10,000 is still theirs. It’s just in their retirement account.`, exhibit: 'gross', sources: ['retirementTax', 'cafeteria'] },
    { id: 'which-to-use', heading: 'Which one should you use?', body: `Use gross pay when you compare job offers or fill in a loan application. That’s the number they ask for.

Use net pay when you make a budget. It’s the money you can actually spend.` },
    { id: 'refunds', heading: 'Why you might get a refund', body: `Your employer guesses your tax for the year and takes it out a bit at a time. If they take too much, you get a refund after you file. If they take too little, you owe the difference.

You can change how much comes out by giving your employer a new W-4 form.` },
  ],
  tryIt: pay,
},
{
  slug: 'monthly-budget',
  title: 'How to Make a Monthly Budget',
  seoTitle: 'How to Make a Monthly Budget in 4 Steps',
  description: 'Make a monthly budget in four steps: write down your take-home pay, list your bills, spread out yearly costs, and give savings its own line.',
  summary: 'Four steps to know where your money goes each month.',
  intro: 'A budget is just a list of what comes in and what goes out. It takes about 20 minutes the first time.',
  answer: 'Write down your monthly take-home pay. List every bill, including the ones that come once a year. Add savings as its own line. Subtract it all from your pay. If the answer is below zero, something has to change.',
  category: 'Income & Budgeting', relatedCalculator: 'budget', otherCalculators: ['savings-goal'], reviewedAt: '2026-12-26',
  relatedGuides: ['50-30-20-budget', 'savings-rate-vs-cash-flow', 'emergency-fund'],
  ogHeadline: 'Where does your money go?', ogSubheadline: 'A monthly budget in four steps.', fixtureIds: ['budget-0', 'budget-500'],
  sections: [
    { id: 'steps', heading: 'The four steps', body: `**1. Write down your take-home pay.** Use what lands in your bank account, not your salary. If it changes from month to month, use a low month.

**2. List what you spend.** Start with rent, food, utilities, transportation, insurance and debt payments. Your bank statement will remind you of the rest.

**3. Spread out the big ones.** Car insurance, holidays and yearly fees still cost you money every month. Divide a $600 yearly bill by 12 and put $50 in your budget.

**4. Give savings its own line.** Treat it like a bill you pay yourself.`, sources: ['budget'] },
    { id: 'example', heading: 'Example: $5,000 a month', body: `You take home $5,000. Housing is $1,500 and everything else comes to $2,200. That leaves $1,300.

You decide to save $500 of it. Now $800 is left over. You can keep it as a cushion or give it a job too.`, exhibit: 'budget' },
    { id: 'short', heading: 'If you come up short', body: `If more goes out than comes in, the gap is usually going on a credit card.

Look for the biggest costs first. Cutting one large bill does more than giving up coffee. Then look at subscriptions and eating out, which are the quickest to change.` },
    { id: 'timing', heading: 'Watch the dates too', body: `A month can add up fine and still go wrong if rent is due on the 1st and you’re paid on the 5th.

If that happens to you, ask if you can move a due date. Many companies will do it if you ask.`, sources: ['budget'] },
    { id: 'keep-it-going', heading: 'Check it once a month', body: `Compare what you planned with what you spent. The first month will be off, and that’s normal. Fix the numbers and go again.` },
  ],
  tryIt: month(true),
},
{
  slug: 'savings-rate-vs-cash-flow',
  title: 'Savings Rate: How to Work Out Yours',
  seoTitle: 'Savings Rate: How to Calculate Yours (Leftover Money Doesn’t Count)',
  description: 'Your savings rate is what you save divided by what you take home. See why leftover money doesn’t count until you move it, and how to add your 401(k).',
  summary: 'What you save, divided by what you take home. Leftover money doesn’t count.',
  intro: 'Money left at the end of the month feels like savings. Often it’s spent by the next one.',
  answer: 'Divide what you save each month by your take-home pay. Saving $500 out of $5,000 is a 10% savings rate. Only count money you’ve really moved to savings, not what happens to be left over.',
  category: 'Income & Budgeting', relatedCalculator: 'budget', otherCalculators: ['savings-goal', 'retirement'], reviewedAt: '2026-12-26',
  relatedGuides: ['monthly-budget', '50-30-20-budget', 'how-much-to-save'],
  ogHeadline: 'What’s your savings rate?', ogSubheadline: 'Leftover money doesn’t count until you move it.', fixtureIds: ['budget-0', 'budget-500'],
  sections: [
    { id: 'example', heading: 'Example: $5,000 a month', body: `You take home $5,000 and spend $3,700. You have $1,300 left over.

If you leave it in your checking account, you haven’t saved anything yet. If you move $500 to savings, your savings rate is 10%. The $800 still in checking is yours to spend, or to save if you choose to.`, figures: [
      { label: 'Saved', value: '$500' }, { label: 'Take-home pay', value: '$5,000' }, { label: 'Savings rate', value: '10%' },
    ], sources: ['budget'] },
    { id: 'with-401k', heading: 'How to count your 401(k)', body: `Your 401(k) comes out before you’re paid, so it isn’t in your take-home pay. To include it, use your pay before tax instead.

Say you earn $8,000 a month before tax. You put $400 in your 401(k) and move $500 to savings. That’s $900 out of $8,000, or about 11%.

Either way is fine. Just use the same one each time, so you can see if you’re doing better.`, sources: ['retirementTax'] },
    { id: 'what-counts', heading: 'What counts as saving', body: `Some things look like saving and some don’t.`, compare: [
      { title: 'Counts', points: ['Money moved to a savings account', '401(k) and IRA deposits', 'Extra payments on debt, if you like'] },
      { title: 'Doesn’t count', points: ['Money still in your checking account', 'Moving old savings to a new account', 'Your investments going up'] },
    ] },
    { id: 'good-rate', heading: 'What’s a good savings rate?', body: `The 50/30/20 rule suggests 20% of take-home pay. That’s a goal, not a pass mark. If you’re at 3% today, getting to 5% is real progress.

The easiest time to raise it is when your pay goes up. Move part of the raise to savings before you get used to spending it.` },
  ],
  tryIt: month(true),
},
];
