export const SITE_NAME = "MoneyBasis";
export const SITE_TAGLINE = "Clear tools for everyday money decisions.";
export const SITE_TITLE =
  "MoneyBasis — Free Financial Calculators for Everyday Money Decisions";
export const SITE_DESCRIPTION =
  "Free calculators for mortgages, investing, retirement, budgeting, credit cards, debt and savings. Clear results and no account needed.";
export const SITE_SHORT_DESCRIPTION =
  "MoneyBasis provides free financial calculators for everyday money decisions.";
export const SITE_STANDARD_DESCRIPTION =
  "MoneyBasis is a free set of money calculators for mortgages, investing, retirement, budgeting, credit cards, debt and savings. Your numbers stay in your browser.";
export const SITE_LONG_DESCRIPTION =
  "MoneyBasis helps people work out everyday money questions with free calculators and plain guides: mortgage payments, investment growth, retirement savings, credit card and debt payoff, budgets, net worth, savings goals and renting versus buying. No account needed.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://moneybasis.app";
const PRODUCTION_GA_ID = "G-5S6MBPSWG6";
/**
 * GA4 measurement ID. An explicit NEXT_PUBLIC_GA_ID always wins (set it to an
 * empty string to disable). Otherwise only Vercel production builds report, so
 * local runs, previews and forks never send data to the production property.
 */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? (process.env.VERCEL_ENV === "production" ? PRODUCTION_GA_ID : "");
export const GITHUB_URL =
  "https://github.com/KrishnaSathvik/moneybasis";
export const AUTHOR_NAME = "Krishna Sathvik";
/** Date calculator and site pages last changed in substance; bump it with content updates (used by the sitemap). */
export const SITE_CONTENT_UPDATED = "2026-12-26";
export const THEME_COLOR = "#ffffff";
export const THEME_COLOR_DARK = "#0a0a0a";

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}
