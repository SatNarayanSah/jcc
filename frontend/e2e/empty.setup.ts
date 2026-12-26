import { expect, test } from '@playwright/test';
import { STAFF, STATE } from './support';

test('an empty site looks finished and invents nothing', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('response', (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
  await page.goto('/');
  await expect(page.getByText('No notices right now.')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Campus photos' })).toHaveCount(0);
  await expect(page.getByRole('main').getByRole('img')).toHaveCount(0);
  await expect(page.getByText(/12K|1200\+|96%|testimonial|Apply Now/i)).toHaveCount(0);
  await page.goto('/gallery');
  await expect(page.getByText('No photos yet.')).toBeVisible();
  await page.goto('/notices');
  await expect(page.getByText('0 notices')).toBeVisible();
  expect(problems).toEqual([]);
});

test('staff sign in', async ({ page }) => {
  await page.goto('/admin/notices');
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByLabel('Email')).toBeFocused();
  await expect(page.getByText('Enter your password.')).toBeVisible();
  await page.getByLabel('Email').fill(STAFF.email);
  const password = page.getByLabel('Password', { exact: true });
  await password.fill('wrong password');
  await expect(password).toHaveAttribute('type', 'password');
  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(password).toHaveAttribute('type', 'text');
  await expect(password).toHaveValue('wrong password');
  await page.getByRole('button', { name: 'Hide password' }).click();
  await expect(password).toHaveAttribute('type', 'password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('The email or password is incorrect.')).toBeVisible();
  await page.getByLabel('Password', { exact: true }).fill(STAFF.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.getByText('No inquiries yet.')).toBeVisible();
  await page.context().storageState({ path: STATE });
});
