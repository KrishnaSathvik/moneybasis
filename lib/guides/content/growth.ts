import type { GuideContent } from '../types';
import { money as m, about as a, percent as p } from '../numbers';

const invest = { startingAmount: 10000, monthlyContribution: 0, annualReturnPercent: 7, years: 10, compoundingFrequency: 'annually', contributionIncreasePercent: 0, inflationPercent: 0 };

export const growthGuides: GuideContent[] = [
{
  slug: 'compound-interest',
  title: 'How Compound Interest Works',
  seoTitle: 'How Compound Interest Works, With a Simple Example',
  description: 'Compound interest means earning interest on your interest. See how $10,000 plus $500 a month grows over 20 years, and how much of it is your own money.',
  summary: 'Your interest earns interest too. Time does most of the work.',
  intro: 'Leave money alone long enough and it starts growing on its own growth.',
  answer: 'Compound interest means you earn interest on your money and on the interest you’ve already earned. The longer you leave it, the faster it grows. Starting early matters more than starting big.',
  category: 'Saving & Investing', relatedCalculator: 'compound-interest', otherCalculators: ['savings-goal', 'retirement'], reviewedAt: '2026-12-26',
  relatedGuides: ['nominal-vs-real-return', 'apr-vs-apy', 'how-much-to-save'],
  ogHeadline: 'Interest on your interest', ogSubheadline: 'How $500 a month can turn into $300,000.', fixtureIds: ['compound-monthly', 'compound-lump'],
  sections: [
    { id: 'example', heading: 'Example: $500 a month for 20 years', body: `You start with $10,000 and add $500 every month. Your money grows 7% a year.

After 20 years you’ve put in ${m('compound.contributed')}. The account holds about ${a('compound.total')}. The other ${a('compound.growth')} is growth.

Look at the gap between the two lines. It’s small for the first few years, then it opens up. That’s compounding.`, exhibit: 'compound' },
    { id: 'simple-version', heading: 'The same idea with smaller numbers', body: `Put $100 in an account that pays 5% a year. After one year you have $105.

In year two you earn 5% on $105, not on $100. That’s $5.25, so you have $110.25. The extra 25 cents is interest on your interest. It looks like nothing at first. Over decades it becomes most of the balance.`, sources: ['compound'] },
    { id: 'how-often', heading: 'Does it matter how often it compounds?', body: `A little. An account can add interest once a year, once a month or every day. More often is slightly better for you.

On $10,000 at 5%, adding interest monthly instead of yearly earns you about $12 more in the first year. The rate, the time and how much you add matter far more.` },
    { id: 'real-life', heading: 'What real life does to the curve', body: `The example grows by the same amount every year. Real investments don’t. Some years they lose money, so treat the result as a rough idea.

**Fees** come out of your money and out of its future growth. Even 1% a year adds up to a lot over 20 years.

**Inflation** means future dollars buy less. At 3% inflation, ${a('compound.total')} in 20 years would buy about what ${a('compound.real')} buys today.`, sources: ['fees', 'inflation'] },
    { id: 'make-it-work', heading: 'How to get more out of it', body: `Start now, even with a small amount. Add money automatically each month. Raise the amount when your pay goes up. Leave it alone so the growth can build on itself.

The same math works against you on a credit card. There, you’re the one paying interest on interest.` },
  ],
  tryIt: { ...invest, monthlyContribution: 500, years: 20, compoundingFrequency: 'monthly', inflationPercent: 3 },
},
{
  slug: 'how-much-to-save',
  title: 'How Much to Save Each Month for a Goal',
  seoTitle: 'How Much Should I Save Each Month to Reach a Goal?',
  description: 'Take your goal, subtract what you have, and divide by the months you’ve got. See examples for $12,000 and $50,000 goals, with and without interest.',
  summary: 'Your goal, minus what you have, divided by the months left.',
  intro: 'You know what you want and roughly when. This tells you what to put away each month.',
  answer: 'Take the amount you need, subtract what you’ve already saved, and divide by the number of months until you need it. Interest can lower that number a little.',
  category: 'Saving & Investing', relatedCalculator: 'savings-goal', otherCalculators: ['budget', 'compound-interest'], reviewedAt: '2026-12-26',
  relatedGuides: ['emergency-fund', 'monthly-budget', 'compound-interest'],
  ogHeadline: 'Turn a goal into a monthly number', ogSubheadline: 'What you need, what you have and how long you’ve got.',
  fixtureIds: ['savings-zero-1', 'savings-zero-2', 'savings-zero-3', 'savings-growth'],
  sections: [
    { id: 'example', heading: 'Example: a $12,000 goal', body: `You need $12,000 and have $3,000. That leaves $9,000 to save.

If $750 a month is too much, give yourself more time. Two years cuts it in half.`, exhibit: 'savings-zero' },
    { id: 'include-growth', heading: 'If your savings earn interest', body: `Interest does some of the work for you. Say you want $50,000 in four years, you have $5,000, and your savings earn 4% a year.

You’d save ${m('savings.deposit')} a month. Over four years you put in ${m('savings.new')}, and interest adds about ${m('savings.growth')}.

Don’t count on a high return for money you need soon. If the market drops right before you need it, you won’t have time to wait.`, sources: ['savings'] },
    { id: 'prices', heading: 'Will it cost more by then?', body: `Probably, if it’s years away. Something that costs $10,000 today would cost about ${m('real.target')} in ten years if prices rise 3% a year.

For a goal more than a few years out, use the price you expect to pay then, not today’s price.`, sources: ['inflation'] },
    { id: 'affordability', heading: 'If the number is too big', body: `Check the amount against your budget first. If it doesn’t fit, you have three choices. Take longer, aim for less, or free up money somewhere else.

Set up an automatic transfer on payday. You’re less likely to spend money you never see.

One more tip. Keep each goal’s money separate. If the same $3,000 is for a car and for a trip, it can only pay for one of them.` },
  ],
  tryIt: { goalName: 'My goal', goalAmount: 12000, alreadySaved: 3000, years: 1, annualReturnPercent: 0 },
},
{
  slug: 'nominal-vs-real-return',
  title: 'What Inflation Does to Your Savings',
  seoTitle: 'Nominal vs Real Return: What Inflation Does to Your Savings',
  description: 'A bigger balance doesn’t always buy more. See the difference between nominal and real return, and how to work out what future money will buy.',
  summary: 'Your balance can grow while the amount it buys grows much less.',
  intro: 'If your savings grow 7% but prices go up 3%, you’re not really 7% better off.',
  answer: 'Your nominal return is how much your balance grew. Your real return is how much more you can buy with it, after prices went up. A quick way to get it is to subtract inflation from your return. So 7% growth with 3% inflation is about 4%.',
  category: 'Saving & Investing', relatedCalculator: 'compound-interest', otherCalculators: ['retirement', 'savings-goal'], reviewedAt: '2026-12-26',
  relatedGuides: ['compound-interest', 'four-percent-rule', 'how-much-to-save'],
  ogHeadline: 'What will your money buy later?', ogSubheadline: 'Your balance grows. Prices do too.', fixtureIds: ['nominal-real'],
  sections: [
    { id: 'example', heading: 'Example: $10,000 for 10 years', body: `You invest $10,000. It grows 7% a year while prices rise 3% a year.

After 10 years your account says ${m('real.nominal')}. But things cost more by then. That money buys about what ${m('real.value')} buys today.

You’re still ahead, just by less than the balance suggests.`, exhibit: 'real' },
    { id: 'exact-rate', heading: 'The exact number', body: `Subtracting is close enough for most plans. If you want the exact figure, divide instead. 1.07 ÷ 1.03 is about 1.039, so the real return is ${p('real.rate')} rather than 4%.` },
    { id: 'when-it-matters', heading: 'When this matters', body: `**Money in a savings account.** If your account pays 2% and prices rise 3%, your balance goes up but you can buy less with it each year.

**Retirement.** $4,000 a month sounds like plenty. In 30 years, at 3% inflation, you’d need about $9,700 a month to buy the same things.

**Any goal that’s years away.** The price will likely be higher when you get there.`, sources: ['inflation'] },
    { id: 'limits', heading: 'Nobody knows future inflation', body: `Some years prices barely move. Other years they jump. Many people use 2% to 3% as a guess for long plans.

Your own costs can rise faster or slower than the average. Rent and health care often rise faster.` },
  ],
  tryIt: { ...invest, inflationPercent: 3 },
},
{
  slug: 'apr-vs-apy',
  title: 'APR vs APY: What’s the Difference?',
  seoTitle: 'APR vs APY: What’s the Difference?',
  description: 'APR is what you pay to borrow. APY is what you earn on savings, with interest on interest included. See how to compare them and which number to use.',
  summary: 'One is what you pay to borrow. The other is what you earn.',
  intro: 'They look almost the same and both are a percentage a year. They answer different questions.',
  answer: 'APR is for borrowing. It’s the yearly cost of a loan or card. APY is for saving. It’s what your money really earns in a year, with interest on your interest already counted. You want a low APR and a high APY.',
  category: 'Saving & Investing', relatedCalculator: 'compound-interest', otherCalculators: ['mortgage', 'credit-card-payoff'], reviewedAt: '2026-12-26',
  relatedGuides: ['compound-interest', 'mortgage-amortization', 'credit-card-minimum-payments'],
  ogHeadline: 'APR is what you pay. APY is what you earn.', ogSubheadline: 'Two similar numbers, two different jobs.', fixtureIds: ['apy-annual'],
  sections: [
    { id: 'side-by-side', heading: 'Side by side', body: `Here’s where you’ll see each one.`, compare: [
      { title: 'APR', points: ['On credit cards, car loans and mortgages', 'What borrowing costs you in a year', 'On a mortgage, it includes some of the fees', 'Lower is better'] },
      { title: 'APY', points: ['On savings accounts and CDs', 'What you earn in a year', 'Interest on your interest is already counted', 'Higher is better'] },
    ], sources: ['apr', 'apy'] },
    { id: 'example', heading: 'Example: $10,000 in savings', body: `A 5% rate and a 5% APY aren’t quite the same thing. With a plain 5% rate, what you earn depends on how often the bank adds interest. A 5% APY always means $500 on $10,000 after a full year.

That’s why APY is the one to use when you compare savings accounts.`, exhibit: 'apy' },
    { id: 'credit-cards', heading: 'What APR means on a credit card', body: `To get a rough monthly cost, divide the APR by 12. At 22% APR, that’s about 1.8% a month. If you owe $5,000, the interest is about $92 a month.

Most cards actually charge a little every day, so the true yearly cost is slightly higher than the APR says. Pay the full balance by the due date and most cards charge you no interest on purchases at all.` },
    { id: 'mortgages', heading: 'Two rates on a mortgage', body: `A mortgage shows an interest rate and an APR. The interest rate sets your payment. The APR adds in some of the fees, so it’s better for comparing two lenders.` },
    { id: 'investments', heading: 'What about investments?', body: `Neither one fits. Stocks and funds don’t promise a rate. When you type a yearly return into a calculator, it’s your guess, and some years will be below zero.` },
  ],
  tryIt: { ...invest, annualReturnPercent: 5, years: 1 },
},
];
