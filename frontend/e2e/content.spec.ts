import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { ContentSection } from '../lib/types';
import { EVERYWHERE, PAGES } from '../lib/website-parts';
import { png, visitor as guest } from './support';

// Other specs read the website at the same time, so these change only words and pictures no other spec looks for.

test('every field the API knows can be reached in the editor', async ({ request }) => {
  const sections: ContentSection[] = await (await request.get('/api/v1/admin/content')).json();
  const offered = [...PAGES.flatMap((page) => page.parts), ...EVERYWHERE].flatMap((part) => part.fields);
  for (const { key, fields } of sections) {
    for (const field of fields) {
      const inner = offered.filter((name) => name.startsWith(`${key}.${field.name}[`)).map((name) => name.split('.').at(-1));
      if (offered.includes(`${key}.${field.name}`)) continue;
      const missing = (field.fields ?? [field]).filter(({ name, kind }) => kind !== 'key' && !inner.includes(name)).map(({ name }) => name);
      expect(missing, `${key}.${field.name}`).toEqual([]);
    }
  }
});

test('the preview changes while typing, visitors only see it after saving', async ({ page, browser }) => {
  const visitor = await guest(browser);
  await page.goto('/admin');
  await page.getByRole('navigation').getByRole('link', { name: 'Website', exact: true }).click();
  await page.getByRole('button', { name: 'Large photo and welcome words' }).click();
  const preview = page.frameLocator('iframe[title="Preview of the page"]');
  await expect(preview.getByRole('heading', { level: 1 })).toBeVisible();

  await page.getByLabel('Small line above the heading').fill('Hello from Janakpur');
  await expect(preview.getByText('Hello from Janakpur')).toBeVisible();
  await page.getByLabel('Large photo: choose a picture').setInputFiles({ name: 'first.png', mimeType: 'image/png', buffer: png(1600, 900, [0, 78, 36]) });
  await expect(preview.locator('[data-edit="home.heroImage"]')).toHaveAttribute('src', /^blob:/);
  await visitor.goto('/');
  await expect(visitor.getByText('Hello from Janakpur')).toHaveCount(0);

  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  await visitor.reload();
  await expect(visitor.getByText('Hello from Janakpur')).toBeVisible();
  const photo = visitor.locator('main img').first();
  const before = await photo.getAttribute('src');
  expect(before).toMatch(/^\/api\/v1\/media\//);
  expect((await visitor.request.get(before!)).status()).toBe(200);

  await page.getByLabel('Large photo: replace with').setInputFiles({ name: 'second.png', mimeType: 'image/png', buffer: png(1600, 900, [222, 96, 12]) });
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  await visitor.reload();
  const after = await photo.getAttribute('src');
  expect(after).not.toBe(before);
  expect((await visitor.request.get(after!)).status()).toBe(200);
  expect((await visitor.request.get(before!)).status()).toBe(404);
  await visitor.context().close();
});

test('clicking in the preview opens the right field, on whichever page it is', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/admin/website');
  const preview = page.frameLocator('iframe[title="Preview of the page"]');
  await preview.getByRole('heading', { level: 1 }).click();
  await expect(page.getByLabel('Heading', { exact: true })).toBeFocused();
  await expect(page.getByLabel('Heading', { exact: true })).toHaveValue(/bachelor/);

  // Something from every page, and links must not leave the preview.
  await preview.getByRole('banner').getByText('Courses', { exact: true }).first().click();
  await expect(page.getByLabel('Menu name: Courses')).toBeFocused();
  // A course is changed on another page, so the editor goes there and says so.
  await preview.getByRole('heading', { name: 'B.Sc. Agriculture' }).click();
  await expect(page.getByText('This is changed on the page "Courses"')).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Course name' })).toBeFocused();
  await expect(page.getByRole('textbox', { name: 'Course name' })).toHaveValue('B.Sc. Agriculture');
  await expect(preview.getByRole('heading', { level: 2, name: 'B.Sc. Agriculture' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Course name' }).fill('Something else');
  await page.getByRole('button', { name: 'Undo changes' }).click();
  await expect(preview.getByRole('heading', { level: 2, name: 'Something else' })).toHaveCount(0);
  await expect(page.getByText('Everything is saved.')).toBeVisible();
});

test('staff add, move and delete questions, and mistakes are shown where they are', async ({ page }) => {
  const open = async () => {
    await page.goto('/admin/website?page=faq');
    await page.getByRole('button', { name: 'Questions and answers' }).click();
  };
  await open();
  await page.getByRole('button', { name: 'Add question' }).click();
  // Refused on the server while another part is open: the editor goes back to the mistake.
  await page.getByRole('button', { name: 'Words beside the questions' }).click();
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

  await open();
  await page.locator('summary', { hasText: 'Is there a library?' }).click();
  await page.getByRole('button', { name: 'Delete Is there a library?' }).click();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  await page.goto('/faq');
  await expect(page.getByText('Is there a library?')).toHaveCount(0);
});

test('contact details appear once they are filled in', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('heading', { name: 'Office hours' })).toHaveCount(0);
  await page.goto('/admin/website?page=contact');
  await page.getByRole('button', { name: 'Phone, email, address and hours' }).click();
  await page.getByLabel('Office hours').fill('Sunday to Friday, 10 to 4');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  await page.goto('/contact');
  await expect(page.getByText('Sunday to Friday, 10 to 4').first()).toBeVisible();
});

for (const width of [390, 1366]) {
  test(`the website editor is accessible and fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const [path, part] of [['/admin/website', 'About the college'], ['/admin/website?page=contact', 'Menu and main button'], ['/admin/courses', '']]) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1, name: /Website|Courses/ })).toBeVisible();
      if (part) await page.getByRole('button', { name: part }).click();
      for (const summary of await page.locator('form summary').all()) await summary.click();
      for (const side of width < 1280 ? ['Edit', 'Preview'] : ['']) {
        if (side) await page.getByRole('button', { name: side, exact: true }).click();
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => `${path} ${side} ${id}: ${nodes[0].target.join(' > ')} ${nodes[0].html}`)).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
      }
    }
  });
}
