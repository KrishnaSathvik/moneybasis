import { AVERAGE_15_YEAR_RATE, AVERAGE_MORTGAGE_RATE } from '@/lib/rates';
import { describe, expect, it } from 'vitest';
import { guideList, guideCategories, getGuide } from '@/lib/guides/catalog';
import { calculatorList, calculators } from '@/lib/calculators/catalog';
import { guidePreviews } from '@/lib/guides/previews';
import { financialSources } from '@/lib/sources';
import fixtures from '@/lib/guides/fixtures.json';
import { guideExhibits, formatGuideCell } from '@/components/brand/guide-exhibit';
import { generateMetadata } from '@/app/guides/[slug]/page';
import sitemap from '@/app/sitemap';
import { SITE_URL } from '@/lib/site';
import { modelForSlug, validatePayload } from '@/lib/validation/index';
import { decodeSharePayload, encodeSharePayload } from '@/lib/persistence';

const slugs = ['mortgage-amortization','compound-interest','salary-vs-hourly','net-worth','monthly-budget','debt-snowball-vs-avalanche','loan-prepayments','four-percent-rule','rent-vs-buy-costs','how-much-to-save','nominal-vs-real-return','gross-vs-net-pay','apr-vs-apy','savings-rate-vs-cash-flow','how-much-house-can-i-afford','15-vs-30-year-mortgage','how-much-do-i-need-to-retire','emergency-fund','50-30-20-budget','credit-card-minimum-payments'];

it('keeps every guide address', () => {
  expect(guideList.map((guide) => guide.slug).sort()).toEqual([...slugs].sort());
  for (const field of ['seoTitle', 'description', 'summary', 'ogHeadline'] as const) expect(new Set(guideList.map((guide) => guide[field])).size, field).toBe(guideList.length);
  expect(new Set(guideList.map((guide) => guide.category))).toEqual(new Set(guideCategories));
});

for (const guide of guideList) describe(guide.slug, () => {
  it('links to other guides and calculators that exist', () => {
    expect(guide.relatedGuides).toHaveLength(3);
    expect(new Set(guide.relatedGuides).size).toBe(3);
    for (const slug of guide.relatedGuides) { expect(slug).not.toBe(guide.slug); expect(getGuide(slug), slug).not.toBeNull(); }
    expect(guideList.some((other) => other.relatedGuides.includes(guide.slug)), 'no guide links here').toBe(true);
    expect(guide.otherCalculators).not.toContain(guide.relatedCalculator);
    for (const slug of guide.otherCalculators) expect(calculators[slug]).toBeDefined();
  });
  it('has sources, checked figures and charts that exist', () => {
    expect(guide.sourceIds.length).toBeGreaterThan(0);
    for (const key of guide.sourceIds) { const source = financialSources[key]; expect(new URL(source.url).protocol).toBe('https:'); expect(source.verifiedAt <= guide.reviewedAt, key).toBe(true); }
    expect(guide.fixtureIds.length).toBeGreaterThan(0);
    for (const id of guide.fixtureIds) expect(fixtures.cases.some((item) => item.id === id), id).toBe(true);
    for (const { exhibit } of guide.sections) if (exhibit) {
      const e = guideExhibits[exhibit];
      expect(e, exhibit).toBeDefined();
      expect(e.formats).toHaveLength(e.columns.length);
      for (const row of e.rows) expect(row).toHaveLength(e.columns.length);
    }
  });
  it('is readable: a direct answer, an example, and nothing unfinished', () => {
    expect(new Set(guide.sections.map((section) => section.id)).size).toBe(guide.sections.length);
    expect(guide.sections.some((section) => section.id === 'example')).toBe(true);
    expect(guide.answer.split(/\s+/).length).toBeLessThan(65);
    const text = [guide.intro, guide.answer, ...guide.sections.map((section) => section.body)].join('\n\n');
    expect(text).not.toMatch(/NaN|undefined|Infinity|\$\{/);
    for (const paragraph of text.split('\n\n')) {
      expect((paragraph.match(/\*\*/g) ?? []).length % 2, paragraph).toBe(0);
      expect(paragraph.split(/\s+/).length, paragraph).toBeLessThan(75);
    }
  });
  it('opens its calculator with a valid example', () => {
    expect(validatePayload(modelForSlug[guide.relatedCalculator], guide.tryIt)).toMatchObject({ valid: true });
    expect(decodeSharePayload(encodeSharePayload(guide.tryIt))).toEqual(guide.tryIt);
  });
  it('has page details and a sitemap date', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ slug: guide.slug }) });
    expect(meta).toMatchObject({ title: guide.seoTitle, description: guide.description, alternates: { canonical: guide.href } });
    expect(meta.openGraph).toMatchObject({ type: 'article', modifiedTime: guide.reviewedAt, url: guide.href });
    expect(guide.description.length).toBeLessThanOrEqual(175);
    expect(sitemap().find((entry) => entry.url === `${SITE_URL}${guide.href}`)?.lastModified).toEqual(new Date(guide.reviewedAt));
  });
});

it('gives every calculator a guide', () => { for (const calculator of calculatorList) expect(guideList.some((guide) => guide.relatedCalculator === calculator.slug), calculator.slug).toBe(true); });
it('uses the same mortgage rate in the guides and the calculators', () => {
  const rates = fixtures.cases.filter((item) => /^(mortgage|afford-|term-15|rent-real)/.test(item.id)).map((item) => {
    const input = item.args[0] as { annualRatePercent?: number; mortgageRatePercent?: number };
    return [item.id, input.annualRatePercent ?? input.mortgageRatePercent];
  });
  expect(rates.length).toBeGreaterThan(9);
  for (const [id, rate] of rates) expect(rate, String(id)).toBe(id === 'term-15' ? AVERAGE_15_YEAR_RATE : AVERAGE_MORTGAGE_RATE);
});
it('shows whole dollars in charts and tables', () => {
  expect(formatGuideCell(fixtures.values['mortgage.payment'], 'money')).toBe('$2,174');
  expect(formatGuideCell(-240000, 'money')).toBe('-$240,000');
});
it('gives every guide card its numbers', () => {
  expect(Object.keys(guidePreviews).sort()).toEqual([...slugs].sort());
  for (const preview of Object.values(guidePreviews)) for (const item of [{ label: preview.context, value: 'x' }, ...preview.values]) { expect(item.label).toBeTruthy(); expect(item.value).not.toMatch(/NaN|undefined|Infinity/); }
});
