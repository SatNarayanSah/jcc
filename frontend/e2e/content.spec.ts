import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { png, visitor as guest } from './support';

// Other specs read the website at the same time, so these change only words and pictures no other spec looks for.

test('staff change words and a picture, and visitors see them at once', async ({ page, browser }) => {
  const visitor = await guest(browser);
  const photo = visitor.locator('main img').first();

  await page.goto('/admin');
  await page.getByRole('navigation').getByRole('link', { name: 'Website', exact: true }).click();
  await page.getByRole('link', { name: 'Homepage' }).click();
  await page.getByLabel('Small line above the heading').fill('Hello from Janakpur');
  await page.getByLabel('Large photo: choose a picture').setInputFiles({ name: 'first.png', mimeType: 'image/png', buffer: png(1600, 900, [0, 78, 36]) });
  await expect(page.getByText('You have changes that are not saved yet.')).toBeVisible();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();

  await visitor.goto('/');
  await expect(visitor.getByText('Hello from Janakpur')).toBeVisible();
  const before = await photo.getAttribute('src');
  expect(before).toMatch(/^\/api\/v1\/media\//);
  expect((await visitor.request.get(before!)).status()).toBe(200);

  await page.getByLabel('Large photo: replace with').setInputFiles({ name: 'second.png', mimeType: 'image/png', buffer: png(1600, 900, [222, 96, 12]) });
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('You have changes that are not saved yet.')).toHaveCount(0);
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  await visitor.reload();
  const after = await photo.getAttribute('src');
  expect(after).not.toBe(before);
  expect((await visitor.request.get(after!)).status()).toBe(200);
  expect((await visitor.request.get(before!)).status()).toBe(404);
  await visitor.context().close();
});

test('staff add, move and remove questions, and mistakes are shown where they are', async ({ page }) => {
  await page.goto('/admin/website/faq');
  await page.getByRole('button', { name: 'Add question' }).click();
  await page.getByRole('button', { name: 'Save changes' }).click();
  const question = page.getByLabel('Question', { exact: true }).last();
  await expect(question).toBeFocused();
  await expect(page.getByText('Fill this in.')).toHaveCount(2);
  await question.fill('Is there a library?');
  await page.getByLabel('Answer', { exact: true }).last().fill('Ask the college.');
  await page.getByRole('button', { name: 'Move up Is there a library?' }).click();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();

  await page.goto('/faq');
  await expect(page.locator('details').nth(-2)).toContainText('Is there a library?');

  await page.goto('/admin/website/faq');
  await page.locator('summary', { hasText: 'Is there a library?' }).click();
  await page.getByRole('button', { name: 'Remove Is there a library?' }).click();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  await page.goto('/faq');
  await expect(page.getByText('Is there a library?')).toHaveCount(0);
});

test('contact details appear once they are filled in', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('heading', { name: 'Office hours' })).toHaveCount(0);
  await page.goto('/admin/website/college');
  await page.getByLabel('Office hours').fill('Sunday to Friday, 10 to 4');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  await page.goto('/contact');
  await expect(page.getByText('Sunday to Friday, 10 to 4').first()).toBeVisible();
});

for (const width of [390, 1366]) {
  test(`the website editor is accessible and fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/admin/website', '/admin/website/courses', '/admin/website/about']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      for (const summary of await page.locator('main summary').all()) await summary.click();
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(({ id, nodes }) => `${path} ${id}: ${nodes[0].html}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
    }
  });
}
