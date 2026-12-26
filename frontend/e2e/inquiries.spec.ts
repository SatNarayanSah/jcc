import { expect, test } from '@playwright/test';
import { visitor } from './support';

test('a course question reaches the inbox once, survives failures, and can be worked through', async ({ page, browser }) => {
  const student = await visitor(browser);
  const name = `Test Student ${Date.now()}`;
  await student.goto('/courses');
  await student.getByRole('navigation', { name: 'Courses' }).getByRole('link', { name: 'B.Sc. Agriculture' }).click();
  await student.getByRole('link', { name: /Ask about this course.*Agriculture/ }).click();
  const course = student.getByRole('combobox', { name: 'Course you are interested in' });
  await expect(course).toHaveText('B.Sc. Agriculture');

  await student.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(student.getByLabel('Full name')).toBeFocused();
  await expect(student.getByLabel('Full name')).toHaveAccessibleDescription(/Enter your full name/);
  await student.getByLabel('Full name').fill(name);
  await student.getByLabel('Phone number').fill('+977 980-555-0101');
  await student.getByLabel('Your question').fill('Demo question\nSecond line');
  await student.getByLabel('I agree').check();

  const received = student.getByText('Thank you. The college has received your inquiry.');
  // 1. The server cannot be reached.
  await student.route('**/api/v1/inquiries', (route) => route.abort());
  await student.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(student.getByText(/could not be reached.*Nothing you typed has been lost/)).toBeVisible();
  await expect(received).toHaveCount(0);
  await expect(student.getByLabel('Full name')).toHaveValue(name);
  await expect(student.getByLabel('I agree')).toBeChecked();
  // 2. It is stored, but the answer is lost on the way back.
  await student.unroute('**/api/v1/inquiries');
  await student.route('**/api/v1/inquiries', async (route) => {
    await route.fetch();
    await route.abort();
  });
  await student.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(student.getByText(/could not be reached/)).toBeVisible();
  await expect(received).toHaveCount(0);
  // 3. Pressing again confirms the same record, even with a double click on a slow line.
  await student.unroute('**/api/v1/inquiries');
  await student.route('**/api/v1/inquiries', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    await route.continue();
  });
  await student.getByRole('button', { name: 'Send inquiry' }).dblclick();
  await expect(received).toBeVisible();
  await expect(received).toBeFocused();
  expect(student.url()).not.toContain('Student');

  await page.goto('/admin/inquiries');
  await page.getByLabel('Name or phone').fill(name);
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('1 inquiry', { exact: true })).toBeVisible();
  expect(page.url()).not.toContain('Test');
  await page.getByRole('link', { name }).click();
  await expect(page.getByText('Second line')).toBeVisible();
  await expect(page.getByText('B.Sc. Agriculture', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Call +977 980-555-0101' })).toHaveAttribute('href', 'tel:+9779805550101');
  await page.getByLabel('Private notes').fill('Asked about lab fees');
  await page.getByRole('button', { name: 'Save notes' }).click();
  await expect(page.getByText('Notes saved.')).toBeVisible();
  await page.getByRole('button', { name: 'Mark as contacted' }).click();
  await expect(page.getByText('Status changed to Contacted.')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('Private notes')).toHaveValue('Asked about lab fees');
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.getByText('Status changed to Closed.')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Reopen' }).click();
  await expect(page.getByText('Status changed to New.')).toBeVisible();

  const id = page.url().split('/').pop();
  expect((await student.request.get(`/api/v1/admin/inquiries/${id}`)).status()).toBe(401);
  await page.getByRole('button', { name: 'Delete inquiry' }).click();
  await page.getByRole('button', { name: 'Keep it' }).click();
  await expect(page.getByRole('button', { name: 'Delete inquiry' })).toBeFocused();
  await page.getByRole('button', { name: 'Delete inquiry' }).click();
  await page.getByRole('button', { name: 'Delete permanently' }).click();
  await expect(page).toHaveURL(/\/admin\/inquiries$/);
  expect((await page.request.get(`/api/v1/admin/inquiries/${id}`)).status()).toBe(404);
});
