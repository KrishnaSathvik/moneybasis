import type { GuideContent } from '../types';
import { money as m, count as n, time as t } from '../numbers';

export const debtGuides: GuideContent[] = [
{
  slug: 'credit-card-minimum-payments',
  title: 'Credit Card Minimum Payments: What They Really Cost',
  seoTitle: 'How Long to Pay Off a Credit Card With Minimum Payments',
  description: 'Paying only the minimum on a $5,000 card at 22% takes over 16 years and costs more in interest than you borrowed. See what $150, $200 or $250 a month does.',
  summary: 'Pay only the minimum on $5,000 and it takes over 16 years.',
  intro: 'The minimum keeps your card in good standing. It does very little to pay it off.',
  answer: `On a $5,000 balance at 22% APR, paying only the minimum takes ${t('card.minMonths')} and costs about ${m('card.minInterest')} in interest. Paying $200 every month clears it in ${t('card.months200')} and costs ${m('card.interest200')}.`,
  category: 'Debt', relatedCalculator: 'credit-card-payoff', otherCalculators: ['debt-snowball', 'budget'], reviewedAt: '2026-12-26',
  relatedGuides: ['debt-snowball-vs-avalanche', 'apr-vs-apy', 'emergency-fund'],
  ogHeadline: 'What the minimum payment really costs', ogSubheadline: '$5,000 at 22% takes over 16 years.',
  fixtureIds: ['card-minimum', 'card-set-150', 'card-set-200', 'card-set-250'],
  sections: [
    { id: 'example', heading: 'Example: $5,000 at 22%', body: `The first minimum payment is about ${m('card.minFirst')}. Around ${m('card.firstInterest')} of that is interest, so only $50 comes off what you owe.

See how much a little more helps. Paying $150 every month is only $8 more than that first minimum, and it saves you 12 years.`, exhibit: 'card' },
    { id: 'why-so-slow', heading: 'Why the minimum takes so long', body: `Many cards set the minimum at 1% of what you owe plus that month’s interest, with a floor of around $25 to $40. So as your balance goes down, your payment goes down too. You pay less and less, and it drags on.

The fix is simple. Pick an amount and pay that same amount every month, even when the card asks for less.`, sources: ['cardMinimums'] },
    { id: 'your-statement', heading: 'Check your own statement', body: `Your statement shows your card’s real minimum. It also has a box that says how long you’ll take if you pay only the minimum, and what to pay each month to be done in three years. Card companies have to show you this.` },
    { id: 'paying-more', heading: 'Ways to pay it off faster', body: `**Stop adding to it.** Use a debit card while you pay this one down.

**Set up an automatic payment** for more than the minimum, so you don’t have to decide each month.

**Look at a balance transfer.** Some cards charge 0% for a year or more. There’s usually a fee, and the rate jumps later, so have a plan to finish in time.

**Got more than one card?** Pay the minimum on all of them and put the extra on one.`, sources: ['debt'] },
    { id: 'cannot-pay', heading: 'If you can’t pay the minimum', body: `Call the card company before you miss a payment. Many have hardship plans with a lower rate for a while. A nonprofit credit counselor can also help you make a plan, often for free.` },
  ],
  tryIt: { mode: 'minimum', balance: 5000, aprPercent: 22, monthlyPayment: 200 },
},
{
  slug: 'debt-snowball-vs-avalanche',
  title: 'Debt Snowball vs Debt Avalanche',
  seoTitle: 'Debt Snowball vs Avalanche: Which Should You Use?',
  description: 'Snowball pays the smallest balance first. Avalanche pays the highest interest rate first. See both on the same three debts, and which one saves more.',
  summary: 'Smallest balance first, or highest interest rate first.',
  intro: 'Both plans work. They only disagree about which debt gets your extra money first.',
  answer: 'Avalanche pays the highest interest rate first and usually costs you less. Snowball pays the smallest balance first, so you finish one sooner and see progress. The best one is the one you’ll stick with.',
  category: 'Debt', relatedCalculator: 'debt-snowball', otherCalculators: ['credit-card-payoff', 'budget'], reviewedAt: '2026-12-26',
  relatedGuides: ['credit-card-minimum-payments', 'loan-prepayments', '50-30-20-budget'],
  ogHeadline: 'Smallest debt or highest rate?', ogSubheadline: 'Two ways to pay off debt, side by side.', fixtureIds: ['debt-snowball', 'debt-avalanche'],
  sections: [
    { id: 'how-they-work', heading: 'How each one works', body: `Either way, you pay the minimum on everything. The money you have left goes to one debt until it’s gone. Then you move that whole payment to the next one.`, compare: [
      { title: 'Snowball', points: ['Smallest balance first', 'You finish a debt sooner', 'Usually costs a bit more'] },
      { title: 'Avalanche', points: ['Highest interest rate first', 'The first win can take longer', 'Usually costs the least'] },
    ], sources: ['debt'] },
    { id: 'example', heading: 'Example: three debts, $800 a month', body: `You owe $4,200 on a card at 19.9%, $3,500 on a personal loan at 12%, and $11,000 on a car at 6.5%.

Snowball starts with the personal loan. Avalanche starts with the card.

Both finish in ${n('debt.avalancheMonths')} months. Avalanche saves about $190 in interest. Snowball gets rid of a whole debt two months sooner.`, exhibit: 'debt' },
    { id: 'choosing', heading: 'Which one should you pick?', body: `If your rates are far apart, avalanche can save you a lot. A 25% card next to a 5% car loan is a good case for it.

If your rates are close, the difference is small. Then snowball’s quick win may be worth more to you.

If you’ve tried before and given up, try snowball. Seeing a balance hit zero keeps many people going.` },
    { id: 'more-money', heading: 'What helps more than the order', body: `Paying more each month beats either method. An extra $100 a month does more than switching from one to the other.

Try not to add new debt while you’re doing this. And keep a small emergency fund, so a car repair doesn’t go on the card you just paid off.` },
  ],
  tryIt: { monthlyBudget: 800, method: 'snowball', debts: [
    { id: 'card', name: 'Credit card', balance: 4200, rate: 19.9, minimumPayment: 120 },
    { id: 'personal', name: 'Personal loan', balance: 3500, rate: 12, minimumPayment: 110 },
    { id: 'car', name: 'Car loan', balance: 11000, rate: 6.5, minimumPayment: 265 },
  ] },
},
{
  slug: 'loan-prepayments',
  title: 'What Happens When You Pay Extra on a Loan',
  seoTitle: 'Paying Extra on a Loan: How Much Time and Interest You Save',
  description: 'See what an extra $100 a month does to a $10,000 loan at 12%, how to make sure it lowers what you owe, and when paying extra isn’t the best use of your money.',
  summary: 'Extra money lowers what you owe, so there’s less to charge interest on.',
  intro: 'You don’t have to pay a loan on the schedule you were given. Paying a bit more can save you a lot.',
  answer: `Extra payments lower what you owe right away, so every month after that costs less interest. On a $10,000 loan at 12%, paying $400 instead of $300 finishes it a year sooner and saves ${m('loan.saved')}.`,
  category: 'Debt', relatedCalculator: 'loan-payoff', otherCalculators: ['mortgage', 'debt-snowball'], reviewedAt: '2026-12-26',
  relatedGuides: ['debt-snowball-vs-avalanche', 'mortgage-amortization', '15-vs-30-year-mortgage'],
  ogHeadline: 'What an extra $100 a month does', ogSubheadline: 'A loan paid off a year sooner.', fixtureIds: ['loan-300', 'loan-400'],
  sections: [
    { id: 'example', heading: 'Example: $300 or $400 a month', body: `You owe $10,000 at 12%. Interest is $100 in the first month.

At $300 a month, $200 comes off the loan. You’re done in 41 months and pay ${m('loan.300Interest')} in interest.

At $400 a month, $300 comes off the loan. You’re done in 29 months and pay ${m('loan.400Interest')}.`, exhibit: 'loan' },
    { id: 'tell-the-lender', heading: 'Make sure the extra counts', body: `Some lenders treat extra money as an early payment for next month. That doesn’t save you much.

Tell them to put it toward the principal, which is the amount you still owe. Many websites have a box for this. Check your next statement to see that the balance dropped.`, sources: ['mortgage'] },
    { id: 'one-time', heading: 'One-time extra payments', body: `A tax refund or bonus works too. The earlier you pay it, the more you save, because it cuts the interest for every month that’s left.` },
    { id: 'first', heading: 'When to do something else first', body: `**You have no emergency savings.** Build a small cushion first. You can’t easily get the money back once it’s gone to the loan.

**You have a card with a higher rate.** Pay that first.

**Your job matches 401(k) deposits.** Get the full match before you pay extra on a low-rate loan.

**Your loan charges a fee for paying early.** Most don’t, but check.` },
    { id: 'too-small', heading: 'When a payment is too small', body: `If your payment is less than the interest, what you owe goes up instead of down. On this loan, that’s anything under $100 a month. Exactly $100 would keep you at $10,000 forever.` },
  ],
  tryIt: { balance: 10000, annualRatePercent: 12, monthlyPayment: 300, extraPayment: 100, oneTimeExtra: 0, startMonth: 1 },
},
];
