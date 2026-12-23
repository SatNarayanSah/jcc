import { expect, test } from '@playwright/test';
import { pdf, png, staffPost, visitor } from './support';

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

test('a PDF shows in the notice list and on the notice', async ({ page, browser }) => {
  const reader = await visitor(browser);
  const title = `Sample routine with PDF ${Date.now()}`;
  await page.goto('/admin/notices/new');
  await page.getByLabel('Title').fill(title);
  await page.getByLabel('Summary').fill('Summary');
  await page.getByLabel('Notice text').fill('See the PDF.');
  const choose = page.getByLabel('Choose a PDF');
  await choose.setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: png(10, 10, [0, 0, 0]) });
  await expect(page.getByText('Choose a PDF file.')).toBeVisible();
  await choose.setInputFiles({ name: 'broken.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 broken') });
  await page.getByRole('button', { name: 'Publish' }).click();
  await expect(page.getByText(/Choose a valid PDF/)).toBeVisible();
  await expect(page.getByLabel('Title'), 'a rejected PDF loses nothing').toHaveValue(title);
  await page.getByLabel('Replace the PDF').setInputFiles({ name: 'Routine.pdf', mimeType: 'application/pdf', buffer: pdf('Exam routine') });
  await page.getByRole('button', { name: 'Publish' }).click();
  await expect(page.getByText('Published. It is live on the website.')).toBeVisible();
  await expect(page.getByText('1 page, 1 KB')).toBeVisible();

  const loaded = (image: ReturnType<typeof reader.locator>) =>
    expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(100);
  for (const path of ['/', `/notices?q=${encodeURIComponent(title)}`]) {
    await reader.goto(path);
    const row = reader.getByRole('listitem').filter({ hasText: title });
    await expect(row.getByText('PDF', { exact: true })).toBeVisible();
    if (path === '/') {
      await expect(row.locator('img'), 'the homepage stays text only').toHaveCount(0);
    } else {
      await row.scrollIntoViewIfNeeded();
      await loaded(row.locator('img'));
    }
  }
  await reader.getByRole('link', { name: title }).click();
  await loaded(reader.getByRole('img', { name: 'First page of Routine.pdf' }));
  const href = (await reader.getByRole('link', { name: 'Open PDF' }).getAttribute('href'))!;
  const file = await reader.request.get(href);
  expect([file.status(), file.headers()['content-type']]).toEqual([200, 'application/pdf']);
  const [download] = await Promise.all([reader.waitForEvent('download'), reader.getByRole('link', { name: 'Download' }).click()]);
  expect(download.suggestedFilename()).toBe('Routine.pdf');

  await page.getByRole('button', { name: 'Remove PDF' }).click();
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Changes saved.')).toBeVisible();
  expect((await reader.request.get(href)).status(), 'a removed PDF is gone').toBe(404);
});
