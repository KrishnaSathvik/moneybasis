import { about, money, time } from './numbers';

export type GuidePreview = {
  /** What the numbers are for, in a few words. */
  context: string;
  values: { label: string; value: string }[];
};

const row = (label: string, value: string) => ({ label, value });

/** The numbers shown on guide cards. They match the example inside each guide. */
export const guidePreviews: Record<string, GuidePreview> = {
  'mortgage-amortization': { context: 'First payment on a $320,000 loan', values: [row('Interest', money('mortgage.firstInterest')), row('Off your loan', money('mortgage.firstPrincipal'))] },
  'rent-vs-buy-costs': { context: 'After 10 years, $400,000 home or $2,200 rent', values: [row('If you buy', about('rent.buy10')), row('If you rent', about('rent.rent10'))] },
  'how-much-house-can-i-afford': { context: 'Full monthly cost with 10% down', values: [row('$300,000 home', money('afford.total300')), row('$400,000 home', money('afford.total400'))] },
  '15-vs-30-year-mortgage': { context: 'Total interest on $320,000', values: [row('30 years', about('mortgage.totalInterest')), row('15 years', about('term.int15'))] },
  'compound-interest': { context: '$500 a month for 20 years', values: [row('You put in', money('compound.contributed')), row('You could have', about('compound.total'))] },
  'how-much-to-save': { context: 'Saving $9,000', values: [row('In 1 year', '$750 a month'), row('In 2 years', '$375 a month')] },
  'nominal-vs-real-return': { context: '$10,000 after 10 years', values: [row('Your balance', money('real.nominal')), row('What it buys today', money('real.value'))] },
  'apr-vs-apy': { context: 'Which one is which', values: [row('APR', 'What you pay'), row('APY', 'What you earn')] },
  'salary-vs-hourly': { context: 'Full time, 40 hours a week', values: [row('$30 an hour', '$62,400 a year'), row('$75,000 a year', '$36 an hour')] },
  'gross-vs-net-pay': { context: 'A single person in 2027', values: [row('Gross pay', '$75,000'), row('Net pay', money('salary.netAnnual'))] },
  'monthly-budget': { context: '$5,000 a month', values: [row('Spending', '$3,700'), row('Savings', '$500'), row('Left over', '$800')] },
  'savings-rate-vs-cash-flow': { context: 'Saving $500 of $5,000', values: [row('Savings rate', '10%')] },
  'debt-snowball-vs-avalanche': { context: 'Which debt to pay first', values: [row('Snowball', 'Smallest balance'), row('Avalanche', 'Highest rate')] },
  'loan-prepayments': { context: 'Paying off $10,000 at 12%', values: [row('$300 a month', '41 months'), row('$400 a month', '29 months')] },
  'net-worth': { context: 'A home with a mortgage', values: [row('You own', '$357,000'), row('You owe', '$240,000'), row('Net worth', '$117,000')] },
  'four-percent-rule': { context: '4% of $750,000', values: [row('First year', '$30,000'), row('A month', '$2,500')] },
  'how-much-do-i-need-to-retire': { context: 'To get $3,000 a month', values: [row('You’d need about', money('retireNeed.target4'))] },
  'emergency-fund': { context: 'If your bills are $3,200 a month', values: [row('3 months', '$9,600'), row('6 months', '$19,200')] },
  '50-30-20-budget': { context: '$5,000 a month', values: [row('Needs', '$2,500'), row('Wants', '$1,500'), row('Saving', '$1,000')] },
  'credit-card-minimum-payments': { context: 'Paying off $5,000 at 22%', values: [row('Minimum only', time('card.minMonths')), row('$200 a month', time('card.months200'))] },
};
