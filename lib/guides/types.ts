import type { CalculatorSlug } from '@/lib/calculators/catalog';
import type { SourceKey } from '@/lib/sources';
export const guideCategories = ['Home & Mortgage', 'Saving & Investing', 'Retirement', 'Income & Budgeting', 'Debt', 'Financial Basics'] as const;
export type GuideSection = {
  id: string;
  heading: string;
  /** Paragraphs separated by blank lines. */
  body: string;
  sources?: SourceKey[];
  /** Side-by-side cards, for two or three choices. */
  compare?: { title: string; points: string[] }[];
  /** A short list of figures, for examples without a chart or table. */
  figures?: { label: string; value: string }[];
  exhibit?: string;
};
export type GuideContent = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  intro: string;
  /** The direct answer, shown before anything else. */
  answer: string;
  category: typeof guideCategories[number];
  relatedCalculator: CalculatorSlug;
  otherCalculators: CalculatorSlug[];
  reviewedAt: string;
  relatedGuides: string[];
  ogHeadline: string;
  ogSubheadline: string;
  fixtureIds: string[];
  sections: GuideSection[];
  /** The guide's example, filled in when the reader opens the calculator. */
  tryIt: Record<string, unknown>;
};
export type GuideDefinition = GuideContent & { href: `/guides/${string}`; readingTime: number; sourceIds: SourceKey[] };
