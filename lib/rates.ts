/**
 * Average U.S. fixed mortgage rates from Freddie Mac's weekly survey.
 * The mortgage and rent vs buy calculators and the home guides use them.
 * To update: change these lines and the two rates in scripts/generate-guide-fixtures.py, then run that script.
 */
export const AVERAGE_MORTGAGE_RATE = 7.21;
export const AVERAGE_15_YEAR_RATE = 6.59;
export const AVERAGE_MORTGAGE_RATE_DATE = "December 24, 2026";
export const mortgageRateHint = `The average for a 30-year loan was ${AVERAGE_MORTGAGE_RATE}% on ${AVERAGE_MORTGAGE_RATE_DATE}.`;
