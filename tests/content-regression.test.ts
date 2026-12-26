import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { calculators } from '../lib/calculators/catalog';
import { calculatorTerms } from '../lib/calculators/page-copy';
import { guideList } from '../lib/guides/catalog';
import { guidePreviews } from '../lib/guides/previews';
import fixtures from '../lib/guides/fixtures.json';

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : /\.(tsx?|json)$/.test(path) ? [path] : [];
  });
}

describe('reviewed consumer content', () => {
  it('does not reintroduce retired copy anywhere in application content', () => {
    const retired = [
      'Treat leftover income as savings',
      'if added later',
      'conservative return',
      'max($10, 1% of balance',
      'Sources & methodology',
      'State and local taxes are not included unless stated otherwise',
      'Pairs with',
      '} savings rate',
      'Model conventions reviewed',
      'Calculations reviewed:',
      'Reviewed September',
      'Updated September',
      'Detailed breakdown / schedule',
      'Choose a point',
    ];
    for (const path of ['app', 'components', 'lib', 'data'].flatMap(sourceFiles)) {
      const content = readFileSync(path, 'utf8').toLowerCase();
      for (const phrase of retired) expect(content, `${path}: ${phrase}`).not.toContain(phrase.toLowerCase());
    }
  });

  it('keeps finance jargon out of guides and calculator pages', () => {
    const jargon = /\b(nominal|modeled|amortizing|deterministic|drawdown|accumulation|denominator|ledger|horizon|illustrative|outflows?|unassigned|FICA|semimonthly|biweekly|non-amortizing|equity|liquidity|methodology|assumptions?)\b/i;
    const pages: Record<string, unknown> = {
      ...Object.fromEntries(Object.values(calculators).map(({ slug, name, subtitle, description, faqs, formula, formulaNote, assumptions }) => [slug, [name, subtitle, description, faqs, formula, formulaNote, assumptions, calculatorTerms[slug]]])),
      ...Object.fromEntries(guideList.map(({ slug, title, summary, intro, answer, sections }) => [slug, { title, summary, intro, answer, sections, preview: guidePreviews[slug], exhibits: sections.flatMap((section) => section.exhibit ? [fixtures.exhibits[section.exhibit as keyof typeof fixtures.exhibits]].map(({ title: name, columns, rows }) => ({ name, columns, rows })) : []) }])),
    };
    for (const [slug, copy] of Object.entries(pages)) {
      // "Nominal return" is what people search for, and this guide explains it.
      const text = JSON.stringify(copy).replace(slug === 'nominal-vs-real-return' ? /nominal/gi : /$^/, '');
      expect(text.match(jargon)?.[0], slug).toBeUndefined();
    }
  });

  it('keeps calculator result copy specific instead of generic breakdown labels', () => {
    const files = ['app', 'components', 'lib'].flatMap(sourceFiles);
    for (const path of files) {
      const content = readFileSync(path, 'utf8');
      expect(content, path).not.toContain('Detailed breakdown / schedule');
      expect(content, path).not.toMatch(/>(View data)</);
      expect(content, path).not.toContain('<summary>View data</summary>');
      expect(content, path).not.toContain('View chart data');
    }
  });

  it('keeps the math on How it works complete', () => {
    for (const calculator of Object.values(calculators)) {
      expect(calculator.formula.length, calculator.slug).toBeGreaterThan(20);
      expect(calculator.assumptions.length, calculator.slug).toBeGreaterThan(0);
    }
  });
});
