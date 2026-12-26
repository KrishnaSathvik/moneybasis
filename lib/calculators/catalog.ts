import { sourceLinks } from "@/lib/sources";
export const calculatorSlugs = [
  "mortgage",
  "compound-interest",
  "salary-hourly",
  "loan-payoff",
  "credit-card-payoff",
  "net-worth",
  "budget",
  "retirement",
  "savings-goal",
  "debt-snowball",
  "rent-vs-buy",
] as const;

export type CalculatorSlug = (typeof calculatorSlugs)[number];

export type CalculatorCategoryId = "home" | "grow" | "manage";

export type CalculatorDefinition = {
  slug: CalculatorSlug;
  href: `/calculators/${CalculatorSlug}`;
  name: string;
  shortName: string;
  /** One line on the home page card: what it answers. */
  description: string;
  /** One line under the page title. */
  subtitle: string;
  title: string;
  metaDescription: string;
  category: CalculatorCategoryId;
  related: CalculatorSlug[];
  formula: string;
  formulaNote: string;
  assumptions: string[];
  sources: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
  ogDescription: string;
};

export const calculatorCategories: {
  id: CalculatorCategoryId;
  title: string;
  slugs: CalculatorSlug[];
}[] = [
  { id: "home", title: "Plan a Home", slugs: ["mortgage", "rent-vs-buy"] },
  { id: "grow", title: "Save & Grow", slugs: ["compound-interest", "retirement", "savings-goal", "net-worth"] },
  { id: "manage", title: "Manage Your Money", slugs: ["budget", "salary-hourly", "loan-payoff", "credit-card-payoff", "debt-snowball"] },
];

export const calculators: Record<CalculatorSlug, CalculatorDefinition> = {
  mortgage: {
    slug: "mortgage",
    href: "/calculators/mortgage",
    name: "Mortgage Calculator",
    shortName: "Mortgage",
    description: "See your monthly house payment and the total interest you’d pay.",
    subtitle: "See your monthly payment, the total interest, and how the loan shrinks each year.",
    title: "Mortgage Calculator — Monthly Payment & Amortization | MoneyBasis",
    metaDescription:
      "See your monthly mortgage payment, total interest and a year-by-year payment schedule. Add property tax, insurance, HOA and PMI for the full monthly cost.",
    category: "home",
    related: ["rent-vs-buy", "savings-goal", "loan-payoff"],
    formula: "Monthly payment = Loan × r × (1 + r)^n ÷ ((1 + r)^n − 1)",
    formulaNote:
      "Loan is the home price minus your down payment. r is your yearly interest rate divided by 12. n is the number of monthly payments, so a 30-year loan has 360. At a 0% rate, the payment is just Loan ÷ n.",
    assumptions: [
      "Your interest rate stays the same for the whole loan.",
      "You make every payment in full and on time.",
      "Property tax, insurance, HOA and PMI count only if you fill them in.",
    ],
    sources: sourceLinks("mortgage", "housing", "mortgageRates"),
    faqs: [
      { question: "Does the payment include property tax and insurance?", answer: "Only if you fill them in. Without them, you see what you’d pay toward the loan itself. Most owners also pay property tax and home insurance every month, so add your own amounts to see the full cost." },
      { question: "How does a bigger down payment help?", answer: "You borrow less, so your monthly payment and your total interest both go down. At 20% down or more, you usually don’t pay PMI either." },
      { question: "What is PMI?", answer: "Private mortgage insurance. Lenders usually add it when you put down less than 20%. It protects the lender, not you, and it can come off later as you pay the loan down." },
    ],
    ogDescription: "Your monthly payment and total interest.",
  },
  "compound-interest": {
    slug: "compound-interest",
    href: "/calculators/compound-interest",
    name: "Compound Interest Calculator",
    shortName: "Compound Interest",
    description: "See how your savings or investments could grow over the years.",
    subtitle: "See how your money could grow from a starting amount and monthly deposits.",
    title: "Compound Interest Calculator — Investment Growth | MoneyBasis",
    metaDescription:
      "See how your savings or investments could grow over any number of years, with a starting amount, monthly deposits and a yearly return you choose.",
    category: "grow",
    related: ["retirement", "savings-goal", "net-worth"],
    formula: "Future value = Start × (1 + r)^n + Monthly deposit × ((1 + r)^n − 1) ÷ r",
    formulaNote:
      "Start is the amount you begin with. r is the monthly growth rate that matches your yearly return and how often it compounds. n is the number of months. If your deposit goes up each year, the calculator adds it up month by month instead.",
    assumptions: [
      "Your money grows at the same rate every year. Real investments go up and down.",
      "You add your deposit at the end of each month.",
      "Taxes and fees are left out.",
    ],
    sources: sourceLinks("compound", "investment"),
    faqs: [
      { question: "What return should I use?", answer: "For a savings account, use the rate your bank pays. For investments, nobody knows the future return, so try a low, a middle and a high number and see how much the answer changes." },
      { question: "What does “how often it compounds” mean?", answer: "It’s how often growth gets added to your balance and starts growing too. More often gives a slightly bigger result. If your bank gives you an APY, pick “Once a year”, because an APY already counts this." },
      { question: "What about inflation?", answer: "Open More options and enter a yearly inflation rate. You’ll also see what the final amount would buy at today’s prices." },
    ],
    ogDescription: "See how your money could grow.",
  },
  "salary-hourly": {
    slug: "salary-hourly",
    href: "/calculators/salary-hourly",
    name: "Salary ↔ Hourly Calculator",
    shortName: "Salary",
    description: "Turn a salary into hourly pay, or hourly into yearly, and see your take-home pay.",
    subtitle: "Turn a salary into hourly pay, or hourly into yearly, and see about how much you’d take home.",
    title: "Salary to Hourly Calculator — Pay & Tax Estimate | MoneyBasis",
    metaDescription:
      "Convert salary to hourly pay or hourly to salary, and estimate your take-home pay after federal income tax, Social Security and Medicare for 2027, 2026 or 2025.",
    category: "manage",
    related: ["budget", "savings-goal", "retirement"],
    formula: "Take-home pay = Pay before tax − 401(k), health insurance and similar − Federal income tax − Social Security − Medicare",
    formulaNote:
      "It works out one full year of pay, then splits it into months, weeks and hours. Your actual paycheck can differ a little, because your employer uses the choices on your W-4 form.",
    assumptions: [
      "State and local taxes are not included.",
      "It uses the standard deduction. Tax credits and other deductions are not included.",
      "Married filing jointly assumes only one of you works.",
      "Social Security tax stops at $192,300 of pay in 2027 ($184,500 in 2026, $176,100 in 2025).",
      "Medicare takes an extra 0.9% of pay above $200,000, or above $250,000 if you’re married filing jointly.",
      "A traditional 401(k) lowers your income tax, but not your Social Security and Medicare tax.",
    ],
    sources: sourceLinks("irs2027", "irs2026", "irs2025", "ssa", "medicare", "limits401k"),
    faqs: [
      { question: "Does this include state tax?", answer: "No. It covers federal income tax, Social Security and Medicare. If your state has an income tax, you’ll take home less than this." },
      { question: "Which tax year should I pick?", answer: "Pick the year you’re being paid in. For paychecks from January 2027 on, that’s 2027. For the tax return you file in early 2027, look at 2026." },
      { question: "Why is my real paycheck different?", answer: "Your employer goes by your W-4 form, your benefits and your state. This gives you a close estimate for the whole year, not the exact amount of one paycheck." },
    ],
    ogDescription: "Hourly, yearly and take-home pay.",
  },
  "loan-payoff": {
    slug: "loan-payoff",
    href: "/calculators/loan-payoff",
    name: "Loan Payoff Calculator",
    shortName: "Loan Payoff",
    description: "For a car, student or personal loan: see when it’s paid off and what paying extra saves.",
    subtitle: "For a car, student or personal loan. See when you’ll be done and what paying extra saves.",
    title: "Loan Payoff Calculator — Payoff Time & Interest | MoneyBasis",
    metaDescription:
      "See when your car, student or personal loan will be paid off, how much interest you’ll pay, and how much time and money an extra payment saves.",
    category: "manage",
    related: ["credit-card-payoff", "debt-snowball", "mortgage"],
    formula: "Each month:\nInterest = Balance × r\nNew balance = Balance + Interest − Payment",
    formulaNote:
      "r is your yearly interest rate divided by 12. The calculator repeats this every month until the balance is zero.",
    assumptions: [
      "Your interest rate stays the same.",
      "Extra payments all go toward what you owe.",
      "Fees and skipped payments are left out.",
    ],
    sources: sourceLinks("mortgage", "debt"),
    faqs: [
      { question: "Can I use this for a credit card?", answer: "Use the Credit Card Payoff calculator instead. A card’s minimum payment shrinks as you pay it down, and that calculator handles it." },
      { question: "Why does it say my payment is too low?", answer: "Your payment has to be more than the interest added each month. If it isn’t, the balance never goes down." },
      { question: "How do I make sure extra money lowers my loan?", answer: "Ask your lender to put it toward the principal, which is the amount you still owe. Some lenders treat extra money as an early payment for next month unless you say so." },
    ],
    ogDescription: "When you’ll be done and what paying extra saves.",
  },
  "credit-card-payoff": {
    slug: "credit-card-payoff",
    href: "/calculators/credit-card-payoff",
    name: "Credit Card Payoff Calculator",
    shortName: "Credit Card Payoff",
    description: "For one credit card: see how long it takes if you pay the minimum, or more.",
    subtitle: "See how long one card takes to pay off, and what you save by paying more than the minimum.",
    title: "Credit Card Payoff Calculator — Minimum Payment vs Paying More | MoneyBasis",
    metaDescription:
      "See how long it takes to pay off a credit card if you pay only the minimum, how much interest you’ll pay, and how much a bigger monthly payment saves.",
    category: "manage",
    related: ["debt-snowball", "loan-payoff", "budget"],
    formula: "Each month:\nInterest = Balance × APR ÷ 12\nMinimum payment = 1% of the balance + Interest (at least $35)\nNew balance = Balance + Interest − Payment",
    formulaNote:
      "The calculator repeats this every month until the balance is zero. Card companies set minimums in different ways. This is a common one, so check your statement for yours.",
    assumptions: [
      "You don’t buy anything new with the card.",
      "Your interest rate stays the same, and there are no late fees.",
      "Interest is added once a month. Most cards add it daily, which costs slightly more.",
    ],
    sources: sourceLinks("cardMinimums", "debt"),
    faqs: [
      { question: "Why does paying the minimum take so long?", answer: "Most of a minimum payment goes to interest, and the minimum gets smaller as you pay the card down. So you pay less and less each month, and the balance drops slowly." },
      { question: "Is my card’s minimum the same as this?", answer: "It may be a little different. This uses 1% of the balance plus that month’s interest, and at least $35. Your statement shows your card’s real minimum." },
      { question: "I have more than one card. What should I use?", answer: "Use the Debt Snowball calculator. It lets you list every card and loan, and shows which one to pay off first." },
    ],
    ogDescription: "Paying the minimum, or paying more.",
  },
  "net-worth": {
    slug: "net-worth",
    href: "/calculators/net-worth",
    name: "Net Worth Calculator",
    shortName: "Net Worth",
    description: "Add up what you own, take away what you owe, and see where you stand.",
    subtitle: "Add up what you own and take away what you owe.",
    title: "Net Worth Calculator — Assets & Liabilities | MoneyBasis",
    metaDescription:
      "Add up what you own, subtract what you owe and see your net worth. Then see how it could change as you save and pay down debt.",
    category: "grow",
    related: ["retirement", "budget", "debt-snowball"],
    formula: "Net worth = What you own − What you owe",
    formulaNote:
      "If you look ahead, it goes month by month: what you own grows and gets your savings, and what you owe gets interest and your payments. Once your debts are gone, that payment is added to your savings.",
    assumptions: [
      "When you look ahead, the growth and interest rates stay the same every year.",
      "You save and pay the same amount every month.",
      "Inflation and taxes are left out.",
    ],
    sources: sourceLinks("netWorth"),
    faqs: [
      { question: "Do I enter my home’s full value?", answer: "Yes. Put the full value under what you own, and your mortgage under what you owe. If you enter only your share and also list the mortgage, the debt gets counted twice." },
      { question: "Is my list saved?", answer: "Only if you press Save. It stays in this browser on this device, and nothing is uploaded. Press Forget to remove it." },
      { question: "What if my net worth is negative?", answer: "It means you owe more than you own right now. That’s common early on, with student loans or a new mortgage. Checking again every few months shows whether you’re moving the right way." },
    ],
    ogDescription: "What you own minus what you owe.",
  },
  budget: {
    slug: "budget",
    href: "/calculators/budget",
    name: "Monthly Budget Planner",
    shortName: "Budget",
    description: "List your income and bills, and see what’s left each month.",
    subtitle: "List your monthly income and bills to see where your money goes and what’s left.",
    title: "Monthly Budget Planner — Income & Expense Calculator | MoneyBasis",
    metaDescription:
      "Make a simple monthly budget. Enter your take-home pay and your bills to see where your money goes and how much is left over.",
    category: "manage",
    related: ["savings-goal", "debt-snowball", "salary-hourly", "net-worth"],
    formula: "Left over each month = Take-home pay − Everything you spend",
    formulaNote: "The share left over is that amount divided by your take-home pay.",
    assumptions: [
      "Income is what reaches your bank account, after taxes.",
      "Every amount is for one month. For a yearly bill, divide it by 12 first.",
    ],
    sources: sourceLinks("budget"),
    faqs: [
      { question: "How do I enter a yearly bill?", answer: "Divide it by 12. A $1,200 yearly bill becomes $100 a month." },
      { question: "Should I list savings as an expense?", answer: "Yes, if you want it to happen. Add a Savings line with the amount you plan to move each month. Then what’s left over is money you’re free to spend." },
      { question: "Is my budget saved?", answer: "Only if you press Save. It stays in this browser on this device, and nothing is uploaded." },
    ],
    ogDescription: "Your income, your bills and what’s left.",
  },
  retirement: {
    slug: "retirement",
    href: "/calculators/retirement",
    name: "Retirement Calculator",
    shortName: "Retirement",
    description: "See how much you could have when you retire and how long it might last.",
    subtitle: "See how much you could have when you retire, and how long it might last.",
    title: "Retirement Calculator — Estimate Future Savings | MoneyBasis",
    metaDescription:
      "See how much you could have saved by retirement and how long it might last, counting Social Security and what you plan to spend.",
    category: "grow",
    related: ["compound-interest", "savings-goal", "net-worth"],
    formula: "While you work: New balance = Balance × (1 + r) + Monthly deposit\nAfter you retire: New balance = Balance × (1 + r) − What you need from savings",
    formulaNote:
      "r is your yearly return divided by 12. What you need from savings is your monthly spending minus Social Security and other income. You enter both at today’s prices, and the calculator raises them with inflation.",
    assumptions: [
      "Your savings grow at the same rate every year. Real markets go up and down.",
      "After you retire, savings grow at your return or 5% a year, whichever is lower.",
      "Social Security and other income start when you retire and rise with inflation.",
      "Taxes are left out.",
    ],
    sources: sourceLinks("retirement", "socialSecurityPlanning"),
    faqs: [
      { question: "Where do I find my Social Security amount?", answer: "Sign in at ssa.gov to see your own estimate. Enter the monthly amount in today’s dollars, which is how Social Security shows it." },
      { question: "What is the 4% rule?", answer: "A rule of thumb: take out 4% of your savings in your first year of retirement, then raise that amount with inflation each year. It comes from William Bengen’s 1994 study of past U.S. markets. It worked over many past 30-year stretches, but it isn’t a promise." },
      { question: "What if my savings run out too early?", answer: "Try saving a bit more, retiring a year or two later, or spending less. Change one number at a time and see which helps you most." },
    ],
    ogDescription: "How much you could have, and how long it might last.",
  },
  "savings-goal": {
    slug: "savings-goal",
    href: "/calculators/savings-goal",
    name: "Savings Goal Calculator",
    shortName: "Savings Goal",
    description: "Find out how much to save each month to reach a goal on time.",
    subtitle: "Find out how much to save each month to reach your goal on time.",
    title: "Savings Goal Calculator — Monthly Savings Planner | MoneyBasis",
    metaDescription:
      "Find out how much to save each month to reach a goal by a certain date, counting what you’ve already saved and any interest you’ll earn.",
    category: "grow",
    related: ["compound-interest", "budget", "retirement"],
    formula: "Still needed = Goal − What you’ve saved × (1 + r)^n\nMonthly deposit = Still needed ÷ (((1 + r)^n − 1) ÷ r)",
    formulaNote:
      "r is your yearly return divided by 12, and n is the number of months. With no return, it’s simply what’s still needed divided by the number of months.",
    assumptions: [
      "Your savings grow at the same rate the whole time.",
      "You save at the end of each month.",
      "Taxes, fees and rising prices are left out.",
    ],
    sources: sourceLinks("savings", "compound"),
    faqs: [
      { question: "What return should I enter?", answer: "Use the rate your savings account pays. If you’re not sure, enter 0% to see what it takes with no interest at all." },
      { question: "What if the monthly amount is too much?", answer: "Give yourself more time or pick a smaller goal. Change Years until you need it and watch the amount drop." },
    ],
    ogDescription: "How much to save each month to get there.",
  },
  "debt-snowball": {
    slug: "debt-snowball",
    href: "/calculators/debt-snowball",
    name: "Debt Snowball Calculator",
    shortName: "Debt Snowball",
    description: "For more than one debt: see which to pay first and when you’ll be debt-free.",
    subtitle: "Got more than one debt? List them to see which to pay first and when you’ll be debt-free.",
    title: "Debt Snowball Calculator — Debt Payoff Planner | MoneyBasis",
    metaDescription:
      "List all your debts and see which to pay off first, when you’ll be debt-free, and whether the snowball or avalanche method saves you more.",
    category: "manage",
    related: ["credit-card-payoff", "loan-payoff", "budget"],
    formula: "Each month:\n1. Interest is added to every debt.\n2. Every debt gets its minimum payment.\n3. The rest of your money goes to the first debt on your list.\n4. When a debt is paid off, its payment moves to the next one.",
    formulaNote:
      "Snowball pays the smallest balance first. Avalanche pays the highest interest rate first.",
    assumptions: [
      "Each minimum payment stays the same until that debt is paid off.",
      "Interest rates stay the same, and you don’t borrow more.",
      "Your monthly amount has to cover all the minimum payments.",
    ],
    sources: sourceLinks("debt"),
    faqs: [
      { question: "Snowball or avalanche?", answer: "Avalanche usually costs less, because it goes after the highest interest rate first. Snowball gives you a quicker first win, because it clears the smallest debt first. Both work if you stick with them." },
      { question: "Why does it say my budget is too low?", answer: "Your monthly amount has to cover every minimum payment, and it has to be more than the interest added each month. Raise it, or check that your minimums are right." },
      { question: "I only have one credit card. Do I need this?", answer: "No. The Credit Card Payoff calculator is simpler for one card." },
    ],
    ogDescription: "Which debt to pay first, and when you’ll be done.",
  },
  "rent-vs-buy": {
    slug: "rent-vs-buy",
    href: "/calculators/rent-vs-buy",
    name: "Rent vs Buy Calculator",
    shortName: "Rent vs Buy",
    description: "See whether buying a home or renting leaves you with more money.",
    subtitle: "See which one leaves you with more money after the years you plan to stay.",
    title: "Rent vs Buy Calculator — Compare Long-Term Costs | MoneyBasis",
    metaDescription:
      "See whether renting or buying a home leaves you with more money after the years you plan to stay, using your home price, rent, mortgage rate and costs.",
    category: "home",
    related: ["mortgage", "compound-interest", "savings-goal"],
    formula: "If you buy = What the home sells for − Selling costs − What you still owe + What you invested\nIf you rent = What you invested",
    formulaNote:
      "Both start with the same cash. The buyer puts it into the home, and the renter invests it. After that, whoever spends less in a month invests the difference.",
    assumptions: [
      "Home price, rent and investments each go up at the steady rate you enter.",
      "Property tax, insurance and maintenance rise along with the home’s value.",
      "The renter really does invest what they save. If you’d spend it instead, renting looks better here than it would be.",
      "PMI, tax breaks and moving costs are left out.",
    ],
    sources: sourceLinks("mortgage", "housing", "mortgageRates"),
    faqs: [
      { question: "Is it better to rent or buy?", answer: "It depends mostly on how long you stay. Buying has big one-time costs at the start and when you sell, so a short stay usually favors renting. Change the number of years and see where it flips." },
      { question: "Why does the renter invest?", answer: "To keep it fair. A buyer puts the down payment into a home, so the renter puts the same money into investments. In months when renting costs less, the renter invests the difference too." },
      { question: "Why might it say buying gets ahead after I’ve moved?", answer: "It looks 30 years ahead to find the year buying would win. If that year comes after you plan to leave, renting is ahead for your stay." },
    ],
    ogDescription: "Which leaves you with more money.",
  },
};

export const calculatorList = calculatorSlugs.map((slug) => calculators[slug]);

export function getCalculator(slug: string) {
  if (isCalculatorSlug(slug)) return calculators[slug];
  return null;
}

export function isCalculatorSlug(slug: string): slug is CalculatorSlug {
  return calculatorSlugs.some((item) => item === slug);
}

export function relatedCalculators(slug: CalculatorSlug) {
  return calculators[slug].related.map((item) => calculators[item]);
}
