import type { GuideContent } from '../types';
import { AVERAGE_MORTGAGE_RATE as rate30, AVERAGE_15_YEAR_RATE as rate15, AVERAGE_MORTGAGE_RATE_DATE as rateDate } from '@/lib/rates';
import { money as m, about as a, time as t, count as n } from '../numbers';

const loan = { homePrice: 400000, downPayment: 80000, annualRatePercent: rate30, termYears: 30, annualPropertyTax: 0, annualInsurance: 0, monthlyHoa: 0, monthlyPmi: 0 };

export const homeGuides: GuideContent[] = [
{
  slug: 'mortgage-amortization',
  title: 'How Your Mortgage Payment Works',
  seoTitle: 'How a Mortgage Payment Is Split: Loan vs Interest',
  description: 'See how much of each mortgage payment goes to interest and how much pays down the loan, with a $320,000 example from year 1 to year 30.',
  summary: 'Why most of your early payments go to interest, and when that changes.',
  intro: 'Your mortgage payment stays the same every month. Where the money goes does not.',
  answer: 'In the first years, most of your payment is interest. Each month a little more goes to paying off the loan. By the last years, nearly all of it does. This is called amortization.',
  category: 'Home & Mortgage', relatedCalculator: 'mortgage', otherCalculators: ['loan-payoff', 'rent-vs-buy'], reviewedAt: '2026-12-26',
  relatedGuides: ['15-vs-30-year-mortgage', 'loan-prepayments', 'how-much-house-can-i-afford'],
  ogHeadline: 'Where your mortgage payment goes', ogSubheadline: 'Mostly interest at first, mostly your loan at the end.', fixtureIds: ['mortgage'],
  sections: [
    { id: 'example', heading: `Example: a $320,000 loan at ${rate30}%`, body: `Say you buy a $400,000 home and put $80,000 down. You borrow $320,000 for 30 years at ${rate30}%. Your loan payment is ${m('mortgage.payment')} a month.

In the first month, ${m('mortgage.firstInterest')} of that is interest. Only ${m('mortgage.firstPrincipal')} pays down the loan.

Over 30 years you pay about ${a('mortgage.totalInterest')} in interest, on top of the $320,000 you borrowed.`, exhibit: 'mortgage' },
    { id: 'why', heading: 'Why it works this way', body: `Interest is charged on what you still owe. At the start you owe the most, so the interest is highest.

Your payment covers that month’s interest first. Whatever is left lowers the loan. Next month you owe a little less, so the interest is a little less, and a bit more goes to the loan. This repeats until you owe nothing.`, sources: ['mortgage'] },
    { id: 'housing-cost', heading: 'What else is in the bill', body: `Your lender often collects property tax and home insurance along with the loan payment, then pays those bills for you. That money doesn’t lower your loan.

If you put down less than 20%, you may also pay PMI. That’s insurance that protects the lender, not you.

So even with a fixed rate, your total bill can go up when taxes or insurance go up.`, sources: ['housing', 'pmi'] },
    { id: 'changing-the-loan', heading: 'How to pay less interest', body: `**Pay extra.** Anything above your normal payment can go straight to the loan. Ask your lender to put it toward the principal, which is the amount you still owe.

**Pick a shorter loan.** A 15-year loan has a higher payment but far less interest.

**Refinance.** If rates drop, a new loan at a lower rate can cut your interest. It comes with fees, so check how long it takes to earn them back.

**Ask about a recast.** Some lenders will lower your monthly payment after you pay off a large chunk. Your rate stays the same.`, sources: ['recast'] },
    { id: 'rate-or-apr', heading: 'Rate or APR?', body: `Lenders show you two numbers. The interest rate sets your monthly payment. The APR also includes some of the loan’s fees, so it’s usually a bit higher.

Use the interest rate when you work out your payment. Use the APR to compare offers from different lenders.`, sources: ['apr'] },
  ],
  tryIt: loan,
},
{
  slug: 'rent-vs-buy-costs',
  title: 'Rent vs Buy: Which Costs Less?',
  seoTitle: 'Rent vs Buy: Which Costs Less Over Time?',
  description: 'Compare renting and buying a $400,000 home over 3, 10 and 30 years, including the down payment, repairs, selling fees and what your savings could earn instead.',
  summary: 'Buying isn’t always cheaper. How long you stay and what rent costs decide it.',
  intro: 'Comparing rent with a mortgage payment misses most of the picture. Owning has more costs, but it also leaves you with a home.',
  answer: 'Buying tends to win when you stay for many years and rent is high for homes like yours. Renting tends to win when you might move soon, or when rent is much less than the full cost of owning.',
  category: 'Home & Mortgage', relatedCalculator: 'rent-vs-buy', otherCalculators: ['mortgage', 'net-worth'], reviewedAt: '2026-12-26',
  relatedGuides: ['how-much-house-can-i-afford', 'mortgage-amortization', 'net-worth'],
  ogHeadline: 'Rent or buy?', ogSubheadline: 'It depends on your rent and how long you stay.',
  fixtureIds: ['rent-real-3', 'rent-real-5', 'rent-real-10', 'rent-real-20', 'rent-real-30', 'rent-real-2800'],
  sections: [
    { id: 'full-cost', heading: 'The full cost of owning', body: `The mortgage is only part of it. Owners also pay property tax, home insurance and repairs. There are fees when you buy, and bigger ones when you sell.

Some of your mortgage payment does come back to you. It pays down the loan, so you own more of the home. Tax, insurance, repairs and interest don’t come back.

Renters pay rent and a little for renters insurance. They also keep their down payment, and can save or invest it.`, sources: ['housing'] },
    { id: 'example', heading: 'Example: a $400,000 home or $2,200 rent', body: `You could buy a $400,000 home with 20% down at ${rate30}%. The loan is ${m('rent.mortgage')} a month. With tax, insurance and repairs, owning costs about ${m('rent.own')} a month at first.

Or you could rent for $2,200, invest the down payment, and invest what you save each month.

With these numbers, renting stays ahead the whole time. After 10 years the renter has about ${a('rent.rent10')} and the owner has about ${a('rent.buy10')} after selling.

Now change one thing. If rent were $2,800 instead, buying would get ahead in about year ${n('rent.ahead2800')}.`, exhibit: 'rent-buy' },
    { id: 'what-we-assumed', heading: 'What the example assumes', body: `The home goes up 3% a year, rent goes up 3.5% a year, and investments grow 7% a year. Buying costs 3% of the price in fees, and selling costs 6%.

Nobody knows the real numbers ahead of time. Small changes can flip the answer, so try your own.

The example also assumes the renter really does invest the money they save. If you’d spend it instead, buying looks better, because a mortgage makes you save.`, sources: ['fees'] },
    { id: 'what-decides-it', heading: 'What changes the answer most', body: `**How long you stay.** Fees for buying and selling are large. A short stay gives you little time to make them back.

**Rent near you.** Compare homes of the same size in the same area. If renting a similar home costs close to owning it, buying looks better.

**The mortgage rate.** A lower rate cuts the biggest monthly cost.

Some things aren’t about money, like being free to move or being able to paint the walls. Those count too.` },
  ],
  tryIt: { homePrice: 400000, downPaymentPercent: 20, mortgageRatePercent: rate30, loanTermYears: 30, annualPropertyTax: 4800, annualInsurance: 2000, annualMaintenance: 4000, closingCostPercent: 3, sellingCostPercent: 6, appreciationPercent: 3, monthlyRent: 2200, rentIncreasePercent: 3.5, monthlyRenterInsurance: 20, investmentReturnPercent: 7, yearsToStay: 10 },
},
{
  slug: 'how-much-house-can-i-afford',
  title: 'How Much House Can I Afford?',
  seoTitle: 'How Much House Can I Afford? A Simple Way to Work It Out',
  description: 'Start from a monthly payment you can live with, add tax, insurance and PMI, then find the home price that fits. With an example at three prices.',
  summary: 'Start with a monthly payment you can live with, then work back to a price.',
  intro: 'A lender will tell you how much you can borrow. That’s not the same as how much you can comfortably pay.',
  answer: 'Pick the monthly amount you can pay first. A common rule keeps the full housing cost under 28% of your pay before tax. Then find the price where the loan, property tax, insurance and PMI add up to that.',
  category: 'Home & Mortgage', relatedCalculator: 'mortgage', otherCalculators: ['budget', 'rent-vs-buy'], reviewedAt: '2026-12-26',
  relatedGuides: ['15-vs-30-year-mortgage', 'rent-vs-buy-costs', 'mortgage-amortization'],
  ogHeadline: 'Start with the monthly cost, not the price', ogSubheadline: 'What three home prices really cost each month.',
  fixtureIds: ['afford-300', 'afford-350', 'afford-400'],
  sections: [
    { id: 'monthly-first', heading: 'Start with a monthly number', body: `Look at your take-home pay and your other bills. Decide how much you can put toward housing and still save a little and handle a surprise.

The 28% rule gives you a first guess. It doesn’t know about your child care, car loan or student debt, so your own budget is the better test.` },
    { id: 'example', heading: 'Example: a $10,000 a month household', body: `This household earns $10,000 a month before tax. The 28% rule points to about ${m('afford.cap')} a month for housing. They have 10% to put down, and the rate is ${rate30}% for 30 years.

The $350,000 home just fits, at ${m('afford.total350')} a month. The $400,000 home doesn’t. Its loan payment alone would fit, but tax, insurance and PMI add another $700.`, exhibit: 'afford' },
    { id: 'full-cost', heading: 'What to add to the loan payment', body: `**Property tax.** It varies a lot from place to place. Look up the real bill for the home you’re looking at. The example uses 1.2% of the price a year.

**Home insurance.** Get a quote before you buy. The example uses $1,800 a year.

**PMI.** You’ll usually pay this if you put down less than 20%. The example uses 0.5% of the loan a year.

**HOA dues and repairs.** These aren’t in the example. If the home has an HOA, add it. Set some money aside for repairs too.`, sources: ['housing', 'pmi'] },
    { id: 'levers', heading: 'How to afford a bit more', body: `**Put more down.** You borrow less, and at 20% you usually skip PMI. Don’t empty your savings to get there, because you’ll still need money for emergencies.

**Get a better rate.** Compare a few lenders. Even half a percent changes the payment.

**Look where taxes are lower.** The same price can cost hundreds less a month in another town.` },
    { id: 'up-front', heading: 'Don’t forget the up-front costs', body: `The down payment isn’t all you pay on day one. Closing costs are often 2% to 5% of the price. Moving and furniture come on top of that.` },
  ],
  tryIt: { homePrice: 350000, downPayment: 35000, annualRatePercent: rate30, termYears: 30, annualPropertyTax: 4200, annualInsurance: 1800, monthlyHoa: 0, monthlyPmi: 131.25 },
},
{
  slug: '15-vs-30-year-mortgage',
  title: '15-Year vs 30-Year Mortgage',
  seoTitle: '15-Year vs 30-Year Mortgage: Payment and Interest Compared',
  description: 'Compare a 15-year and a 30-year mortgage on the same $320,000 loan: the monthly payment, the total interest, and what happens if you pay a 30-year loan faster.',
  summary: 'Pay more each month and save a lot of interest, or keep the payment low.',
  intro: 'Both loans get you the same home. One asks for more money each month. The other costs far more in the end.',
  answer: 'A 15-year loan costs much less in total but has a higher payment you must make every month. A 30-year loan is easier on your budget. You can also take the 30-year loan and pay extra when you’re able to.',
  category: 'Home & Mortgage', relatedCalculator: 'mortgage', otherCalculators: ['loan-payoff'], reviewedAt: '2026-12-26',
  relatedGuides: ['how-much-house-can-i-afford', 'mortgage-amortization', 'loan-prepayments'],
  ogHeadline: 'Half the time, far less interest', ogSubheadline: 'One $320,000 loan, three ways to pay it off.',
  fixtureIds: ['mortgage', 'term-15', 'term-30-extra'],
  sections: [
    { id: 'example', heading: 'Example: a $320,000 loan', body: `Say the 30-year loan is ${rate30}% and the 15-year loan is ${rate15}%, the averages on ${rateDate}. Shorter loans usually come with a lower rate.

The 15-year payment is about ${m('term.more15')} higher each month. In return, you save about ${a('term.saved15')} in interest and you’re done 15 years sooner.`, exhibit: 'term' },
    { id: 'why', heading: 'Why the 15-year loan costs so much less', body: `You pay interest on what you still owe. With a bigger payment, the balance drops faster, so there’s less to charge interest on. The lower rate helps too.

After 10 years, the 30-year loan in this example still has about ${a('term.left30')} left. The 15-year loan has about ${a('term.left15')} left.`, sources: ['mortgage'] },
    { id: 'middle-option', heading: 'The middle option: pay a 30-year loan faster', body: `Take the 30-year loan, but pay the 15-year amount. In this example you’d be done in ${t('term.months30x')} and pay about ${a('term.int30x')} in interest.

That’s more than the real 15-year loan, because the rate is higher. But if money gets tight, you can drop back to the lower payment. With a 15-year loan you can’t.

Ask your lender two things first. Does extra money go to the principal? Is there a fee for paying early?`, sources: ['recast'] },
    { id: 'choosing', heading: 'Which one fits you?', body: `The two loans suit different situations.`, compare: [
      { title: '15 years may fit if', points: ['The higher payment still leaves room to save', 'Your income is steady', 'You want the home paid off soon'] },
      { title: '30 years may fit if', points: ['The higher payment would be a stretch', 'Your income goes up and down', 'You have credit card debt to pay off first'] },
    ] },
  ],
  tryIt: { ...loan, annualRatePercent: rate15, termYears: 15 },
},
];
