import { expect, test } from '@playwright/test';
import { png, visitor } from './support';

// Runs after the others, because they expect the three first courses.
test('staff add, change and delete a course, and it has its own tab with all its details', async ({ page, browser }) => {
  const guest = await visitor(browser);
  const save = async () => {
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByText('Saved. The website shows it now.')).toBeVisible();
  };
  await page.goto('/admin');
  await page.getByRole('navigation').getByRole('link', { name: 'Courses', exact: true }).click();
  await page.getByRole('button', { name: 'Add course' }).click();
  await page.getByRole('textbox', { name: 'Course name' }).fill('Bachelor of Testing');
  await page.getByLabel('Short description').filter({ visible: true }).fill('Finding mistakes before others do.');
  await page.getByLabel('Full description').filter({ visible: true }).fill('First paragraph.\n\nSecond paragraph.');
  await page.getByLabel('Who can join, in short').filter({ visible: true }).fill('After 10+2');
  await page.getByLabel('Label on the photo').filter({ visible: true }).fill('Bachelor’s');
  await page.getByLabel('Seats').filter({ visible: true }).fill('40');
  await page.getByLabel('Subjects').filter({ visible: true }).fill('Reading\nWriting\n\nChecking');
  await page.getByLabel('Photo: choose a picture').filter({ visible: true }).setInputFiles({ name: 'course.png', mimeType: 'image/png', buffer: png(1200, 700, [0, 78, 36]) });
  await save();

  await guest.goto('/courses');
  const tabs = guest.getByRole('navigation', { name: 'Courses' }).getByRole('link');
  await expect(tabs).toHaveCount(4);
  await tabs.filter({ hasText: 'Bachelor of Testing' }).click();
  await expect(guest).toHaveURL(/course=bachelor-of-testing/);
  const details = guest.getByRole('article', { name: 'Bachelor of Testing' });
  await expect(details.getByRole('region', { name: 'Subjects' }).getByRole('listitem')).toHaveText(['Reading', 'Writing', 'Checking']);
  await expect(details.getByText('Second paragraph.')).toBeVisible();
  await expect(details.getByText('40', { exact: true })).toBeVisible();
  await expect(details.getByText('Ask the college')).toHaveCount(3);
  await expect(details.getByText('Fees')).toHaveCount(0);

  await page.getByRole('textbox', { name: 'Course name' }).fill('Bachelor of Quality');
  await page.getByRole('button', { name: 'Move up Bachelor of Quality' }).click();
  await save();
  await guest.reload();
  await expect(guest.getByRole('heading', { level: 2, name: 'Bachelor of Quality' })).toBeVisible();
  await expect(tabs.nth(2)).toHaveText('Bachelor of Quality');

  await page.getByRole('button', { name: 'Delete Bachelor of Quality' }).click();
  await save();
  await guest.reload();
  await expect(tabs).toHaveCount(3);
  await expect(guest.getByRole('article')).toHaveAccessibleName('Bachelor of Information Technology');
  await guest.context().close();
});
