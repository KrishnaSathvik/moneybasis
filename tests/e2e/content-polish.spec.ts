import { test, expect } from '@playwright/test';
import { guideList } from '../../lib/guides/catalog';

test('guide calculator links and explanations match', async ({ page }) => {
  for (const [guide, calculator, name] of [
    ['mortgage-amortization', 'mortgage', 'Mortgage Calculator'],
    ['compound-interest', 'compound-interest', 'Compound Interest Calculator'],
    ['monthly-budget', 'budget', 'Monthly Budget Planner'],
  ]) {
    await page.goto(`/guides/${guide}`);
    await expect(page.locator('#sources').getByRole('heading')).toHaveText('Sources');
    await expect(page.locator('#try-it').getByRole('link', { name: /^Open / })).toHaveAttribute('href', new RegExp(`^/calculators/${calculator}\\?share=`));
    await page.goto(`/how-it-works?calculator=${calculator}`);
    await expect(page.locator('#methodology-panel h2')).toHaveText(name);
  }
  await page.getByRole('navigation', { name: 'Calculators' }).getByRole('button', { name: 'Savings Goal', exact: true }).click();
  await expect(page.locator('#methodology-panel')).toContainText('Current savings × (1 + r)^n');
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.goto('/how-it-works?calculator=unknown');
  await expect(page.locator('#methodology-panel h2')).toHaveText('Mortgage Calculator');
});

test('homepage, guide library and footer categories stay coherent', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Built into every calculation' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'All 11 calculators' })).toBeVisible();
  await expect(page.locator('#tools a[href^="/calculators/"]')).toHaveCount(11);
  const learning = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Guides', exact: true }) });
  for (const slug of ['credit-card-minimum-payments', 'gross-vs-net-pay', '50-30-20-budget']) {
    await expect(learning.locator(`a[href="/guides/${slug}"]`)).toBeVisible();
  }
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.screenshot({ path: `output/playwright/illustration-home-${width}.png` });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.goto('/guides');
  await expect(page.getByText('Featured guide')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: guideList.find((guide) => guide.slug === 'apr-vs-apy')!.title, exact: true })).toBeVisible();
  await page.goto('/calculators');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('footer').getByRole('link')).toHaveCount(0);
  for (const path of ['/about', '/privacy', '/disclaimer']) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/$/);
  }

});
