import { expect, test } from '@playwright/test';
import { png, staffPost, visitor } from './support';

test('a notice goes from private draft to published, pinned and archived', async ({ page, browser }) => {
  const reader = await visitor(browser);
  const stamp = Date.now();
  const title = `Sample exam notice ${stamp}`;
  await staffPost(page.request, '/admin/notices', { title: `Older ${stamp}`, summary: 's', body: 'b', category: 'general', status: 'published', publishedAt: '2026-01-01T00:00:00Z' });
  await staffPost(page.request, '/admin/notices', { title: `Newer ${stamp}`, summary: 's', body: 'b', category: 'general', status: 'published' });

  await page.goto('/admin');
  await page.getByRole('link', { name: 'Publish notice' }).click();
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByLabel('Title')).toBeFocused();
  await page.getByLabel('Title').fill(title);
  await page.getByLabel('Summary').fill('A sample summary');
  await page.getByLabel('Notice text').fill('First paragraph.\n\nSecond paragraph.');
  await page.getByRole('combobox', { name: 'Category' }).click();
  await page.getByRole('option', { name: 'Exam' }).click();
  await page.getByLabel('Publication date').fill('2026-02-01T10:00');
  await page.getByLabel('Choose an image').setInputFiles({ name: 'routine.png', mimeType: 'image/png', buffer: png(800, 500, [21, 55, 42]) });
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByLabel('Image description')).toBeFocused();
  await page.getByLabel('Image description').fill('Plain green sample image');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByText('Draft saved.')).toBeVisible();
  await expect(page.getByLabel('Publication date')).toHaveValue('2026-02-01T10:00');

  const slug = `sample-exam-notice-${stamp}`;
  await page.getByRole('link', { name: 'Preview saved version' }).click();
  await expect(page.getByText('Visitors cannot see this notice.')).toBeVisible();
  const image = page.getByRole('img', { name: 'Plain green sample image' });
  await expect(image).toBeVisible();
  const imageUrl = (await image.getAttribute('src'))!;
  expect((await reader.goto(`/notices/${slug}`))!.status()).toBe(404);
  expect((await reader.request.get(imageUrl)).status(), 'draft image is private').toBe(404);

  await page.getByRole('link', { name: 'Back to editing' }).click();
  await page.getByLabel('Title').fill(`${title} updated`);
  await page.getByRole('button', { name: 'Publish' }).click();
  await expect(page.getByText('Published. It is live on the website.')).toBeVisible();

  expect((await reader.goto(`/notices/${slug}`))!.status()).toBe(200);
  await expect(reader.getByRole('heading', { name: `${title} updated` })).toBeVisible();
  await expect(reader.getByText('1 Feb 2026')).toBeVisible();
  await expect(reader.getByText('Second paragraph.')).toBeVisible();
  await expect(reader.getByRole('img', { name: 'Plain green sample image' })).toBeVisible();
  await reader.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await reader.getByRole('button', { name: 'Copy link' }).click();
  await expect(reader.getByText('Link copied.')).toBeVisible();
  expect(await reader.evaluate(() => navigator.clipboard.readText())).toMatch(new RegExp(`/notices/${slug}$`));

  const order = async () => {
    await reader.goto(`/notices?q=${stamp}`);
    return reader.getByRole('main').getByRole('listitem').getByRole('heading').allTextContents();
  };
  expect(await order()).toEqual([`Newer ${stamp}`, `${title} updated`, `Older ${stamp}`]);
  await page.goto('/admin/notices');
  await page.getByRole('button', { name: `Pin “${title} updated”` }).click();
  await expect(page.getByText(`“${title} updated” pinned.`)).toBeVisible();
  expect((await order())[0]).toBe(`${title} updated`);
  await reader.goto('/');
  const row = reader.getByRole('listitem').filter({ hasText: title });
  await expect(row.getByText('Pinned')).toBeVisible();

  await reader.goto(`/notices?category=event&q=${stamp}`);
  await expect(reader.getByText('Nothing matches.')).toBeVisible();

  await page.getByRole('button', { name: `Archive “${title} updated”` }).click();
  await expect(page.getByText(`“${title} updated” archived.`)).toBeVisible();
  expect((await reader.goto(`/notices/${slug}`))!.status()).toBe(404);
  expect((await reader.request.get(imageUrl)).status()).toBe(404);
  expect(await order()).toEqual([`Newer ${stamp}`, `Older ${stamp}`]);

  await page.getByRole('link', { name: `${title} updated` }).click();
  await page.getByRole('button', { name: 'Delete notice' }).click();
  await page.getByRole('button', { name: 'Delete permanently' }).click();
  await expect(page).toHaveURL(/\/admin\/notices$/);
  expect((await page.request.get(imageUrl)).status(), 'image goes with it').toBe(404);
});

test('an ended session does not lose a half-written notice', async ({ browser }) => {
  const context = await browser.newContext({ storageState: 'test-results/.staff.json' });
  const page = await context.newPage();
  await page.goto('/admin/notices/new');
  await page.getByLabel('Title').fill('Unsaved sample');
  await page.getByLabel('Summary').fill('Summary');
  await page.getByLabel('Notice text').fill('Long careful text');
  await context.clearCookies();
  await page.getByRole('button', { name: 'Publish' }).click();
  await expect(page.getByText(/Your session has ended/)).toBeVisible();
  await expect(page.getByLabel('Notice text')).toHaveValue('Long careful text');
});
