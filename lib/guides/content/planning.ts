import type { GuideContent } from '../types';
import { money as m } from '../numbers';

export const planningGuides: GuideContent[] = [
{
  slug: 'emergency-fund',
  title: 'How Big Should My Emergency Fund Be?',
  seoTitle: 'How Big Should My Emergency Fund Be?',
  description: 'Aim for three to six months of the bills you can’t skip. See how to add yours up, when to save more, and what to put away each month to get there.',
  summary: 'Three to six months of the bills you can’t skip.',
  intro: 'It’s money for a job loss, a broken car or a medical bill, so a bad month doesn’t become credit card debt.',
  answer: 'Aim for three to six months of the bills you’d still have to pay if you lost your job. If those come to $3,200 a month, that’s $9,600 to $19,200. If that feels far away, start with $1,000.',
  category: 'Financial Basics', relatedCalculator: 'savings-goal', otherCalculators: ['budget'], reviewedAt: '2026-12-26',
  relatedGuides: ['how-much-to-save', 'monthly-budget', 'net-worth'],
  ogHeadline: 'How much is enough for emergencies?', ogSubheadline: 'Three to six months of the bills you can’t skip.', fixtureIds: ['emergency-9600-1', 'emergency-9600-2'],
  sections: [
    { id: 'essentials', heading: 'Add up the bills you can’t skip', body: `Count housing, food, utilities, transportation, insurance and the minimum on your debts. Leave out eating out, streaming and shopping. You’d cut those in an emergency.`, figures: [
      { label: 'Housing', value: '$1,500' }, { label: 'Food', value: '$600' }, { label: 'Transportation', value: '$400' }, { label: 'Utilities', value: '$300' }, { label: 'Insurance', value: '$250' }, { label: 'Minimum debt payments', value: '$150' }, { label: 'Total', value: '$3,200' },
    ], sources: ['budget'] },
    { id: 'how-many-months', heading: 'Three months or six?', body: `Think about how long it would take you to find work, and who depends on your pay.`, compare: [
      { title: 'Closer to three', points: ['Your job is steady', 'Your household has two incomes', 'Your skills are easy to hire for'] },
      { title: 'Closer to six or more', points: ['You work for yourself', 'You’re the only one earning', 'Jobs in your field take months to find'] },
    ] },
    { id: 'example', heading: 'Example: getting to $9,600', body: `You have $2,000 and want three months of bills, or $9,600. You need $7,600 more.

If ${m('emergency.dep12')} a month is too much, take two years.`, exhibit: 'emergency-plan' },
    { id: 'where-to-keep-it', heading: 'Where to keep it', body: `Put it in a savings account that’s easy to get to. A high-yield one pays you more for the same thing.

Keep it apart from your everyday money so you don’t spend it by accident. Don’t put it in stocks. They can be down on the very day you need the cash.`, sources: ['savings'] },
    { id: 'debt-first', heading: 'Save first or pay off debt first?', body: `Do a bit of both. Save about $1,000 first, so the next surprise doesn’t go on a card. Then put your extra money on high-rate debt. Once that’s gone, build up the rest.

If you use the fund, that’s what it’s for. Just start filling it again.` },
  ],
  tryIt: { goalName: 'Emergency fund', goalAmount: 9600, alreadySaved: 2000, years: 1, annualReturnPercent: 0 },
},
{
  slug: '50-30-20-budget',
  title: 'The 50/30/20 Budget Rule',
  seoTitle: 'The 50/30/20 Budget Rule, With an Example',
  description: 'Put 50% of your take-home pay toward needs, 30% toward wants and 20% toward savings and debt. See it on $5,000 a month and what to do if rent takes too much.',
  summary: 'Half for needs, 30% for wants, 20% for saving.',
  intro: 'If tracking every dollar isn’t for you, this gives you just three numbers to watch.',
  answer: 'Split your take-home pay three ways. Half goes to needs, 30% to wants, and 20% to savings and extra debt payments. On $5,000 a month, that’s $2,500, $1,500 and $1,000.',
  category: 'Income & Budgeting', relatedCalculator: 'budget', otherCalculators: ['savings-goal', 'salary-hourly'], reviewedAt: '2026-12-26',
  relatedGuides: ['monthly-budget', 'emergency-fund', 'savings-rate-vs-cash-flow'],
  ogHeadline: 'Half, 30% and 20%', ogSubheadline: 'A budget with only three numbers.', fixtureIds: ['budget-503020'],
  sections: [
    { id: 'what-goes-where', heading: 'What goes where', body: `If you’d still pay it after losing your job, it’s a need. If you’d cut it, it’s a want.`, compare: [
      { title: '50% needs', points: ['Rent or mortgage', 'Groceries and utilities', 'Getting to work', 'Insurance', 'Minimum debt payments'] },
      { title: '30% wants', points: ['Eating out', 'Streaming and hobbies', 'Trips', 'The nicer phone'] },
      { title: '20% saving', points: ['Emergency fund', 'Retirement', 'Extra debt payments'] },
    ], sources: ['budget'] },
    { id: 'example', heading: 'Example: $5,000 a month', body: `This month, needs cost $2,900. That’s $400 more than the rule says.

So something else has to give. This person spends less on wants and saves $750 instead of $1,000. That’s still a good month.`, exhibit: 'rule-plan' },
    { id: 'when-it-breaks', heading: 'When rent takes too much', body: `In an expensive city, rent alone can eat 40% of your pay. The rule won’t fit, and that doesn’t mean you’re doing it wrong.

Cut wants first. Keep saving something, even 5%. Over time, the biggest help is a lower rent, a cheaper car or higher pay.` },
    { id: 'retirement', heading: 'What about my 401(k)?', body: `If it comes out of your paycheck, it’s gone before you see your take-home pay. That means you’re already saving more than the 20% shows. You can count it toward your 20% if you like.` },
  ],
  tryIt: { monthlyIncome: 5000, categories: [{ name: 'Needs', amount: 2900 }, { name: 'Wants', amount: 1350 }, { name: 'Savings', amount: 750 }] },
},
];
