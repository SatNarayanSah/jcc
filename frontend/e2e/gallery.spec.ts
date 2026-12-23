import { expect, test } from '@playwright/test';
import { png, visitor } from './support';

test('photos can be uploaded, captioned, ordered, hidden and deleted', async ({ page, browser }) => {
  const guest = await visitor(browser);
  await page.goto('/admin/gallery');
  await page.getByLabel('Choose photos').setInputFiles([
    { name: 'one.png', mimeType: 'image/png', buffer: png(900, 600, [196, 90, 26]) },
    { name: 'two.png', mimeType: 'image/png', buffer: png(600, 900, [21, 55, 42]) },
    { name: 'broken.png', mimeType: 'image/png', buffer: Buffer.from('not really an image') },
    { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') },
  ]);
  await expect(page.getByText('notes.txt: Choose a JPEG, PNG or WebP image.')).toBeVisible();
  await page.getByRole('button', { name: 'Upload 3 photos' }).click();
  await expect(page.getByText('Describe this photo first.')).toHaveCount(3);
  const row = (file: string) => page.getByRole('listitem').filter({ hasText: file });
  await row('one.png').getByLabel('Description').fill('Orange sample');
  await row('one.png').getByLabel('Caption').fill('Sample one');
  await row('two.png').getByLabel('Description').fill('Green sample');
  await row('broken.png').getByLabel('Description').fill('Broken sample');
  await page.getByRole('button', { name: 'Upload 3 photos' }).click();
  await expect(page.getByText('2 photos added. 1 not added. See the messages below.')).toBeVisible();
  await expect(row('broken.png').getByText(/valid JPEG, PNG or WebP/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Retry broken.png' })).toBeVisible();
  await page.getByRole('button', { name: 'Remove broken.png' }).click();

  const order = async () => {
    await guest.goto('/gallery');
    return guest.getByRole('main').getByRole('img').evaluateAll((images) => images.map((image) => (image as HTMLImageElement).alt));
  };
  expect(await order()).toEqual(['Orange sample', 'Green sample']);
  await page.getByRole('button', { name: 'Later photo 1: Orange sample' }).press('Enter');
  await expect(page.getByText('Photo moved later.')).toBeVisible();
  expect(await order()).toEqual(['Green sample', 'Orange sample']);

  // Lightbox, by keyboard only.
  await guest.getByRole('button', { name: /Green sample/ }).focus();
  await guest.keyboard.press('Enter');
  const viewer = guest.getByRole('dialog', { name: 'Photo viewer' });
  await expect(viewer.getByText('Photo 1 of 2')).toBeVisible();
  await expect(viewer.getByRole('img')).toHaveCSS('object-fit', 'contain');
  await guest.keyboard.press('ArrowRight');
  await expect(viewer.getByText('Photo 2 of 2')).toBeVisible();
  await expect(viewer.getByText('Sample one')).toBeVisible();
  await viewer.getByRole('button', { name: 'Next' }).click();
  await expect(viewer.getByText('Photo 1 of 2')).toBeVisible();
  for (let i = 0; i < 6; i += 1) {
    await guest.keyboard.press('Tab');
    expect(await guest.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest('dialog'))).toBe(true);
  }
  await guest.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(guest.getByRole('button', { name: /Green sample/ })).toBeFocused();

  await guest.goto('/');
  await expect(guest.getByRole('heading', { name: 'Campus photos' })).toBeVisible();
  const url = (await guest.getByRole('img', { name: 'Orange sample' }).getAttribute('src'))!;
  expect((await guest.request.get(url)).status()).toBe(200);
  await page.getByRole('button', { name: /^Hide photo \d+: Orange sample/ }).click();
  await expect(page.getByText('Photo hidden from the website.')).toBeVisible();
  expect((await guest.request.get(url)).status(), 'hidden photo has no public address').toBe(404);
  expect((await guest.request.get(url.replace('thumbnail', 'image'))).status()).toBe(404);
  expect(await order()).toEqual(['Green sample']);

  await page.getByRole('button', { name: /^Edit photo \d+: Orange sample/ }).click();
  await page.getByRole('dialog').getByLabel('Caption').fill('Sample one, edited');
  await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Sample one, edited')).toBeVisible();
  await page.getByRole('button', { name: /^Delete photo \d+: Orange sample/ }).click();
  await page.getByRole('button', { name: 'Delete permanently' }).click();
  await expect(page.getByText('Photo deleted.')).toBeVisible();
  expect((await page.request.get(url)).status()).toBe(404);
});
