import { expect, test } from '@playwright/test';
import { STAFF, visitor } from './support';

test('every original address and every link still works', async ({ browser }) => {
  const page = await visitor(browser);
  const seen = new Set<string>();
  for (const path of ['/', '/about', '/courses', '/admissions', '/faq', '/contact', '/notices', '/gallery']) {
    expect((await page.goto(path))!.status(), path).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`${path === '/' ? '3100/?' : path}$`));
    for (const href of await page.locator('a[href]').evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) seen.add(href);
  }
  expect([...seen].filter((href) => href === '#' || href === '')).toEqual([]);
  const external = [...seen].filter((href) => /^https?:/.test(href));
  expect(external).toEqual(['https://www.facebook.com/janakpurcollege']);
  // Single notices are left to notices.spec.ts, which publishes and archives them while this runs.
  await Promise.all([...seen].filter((href) => href.startsWith('/') && !href.startsWith('/notices/')).map(async (href) => {
    expect((await page.request.get(href)).status(), href).toBeLessThan(400);
  }));
});

test('missing pages are real 404s and staff pages stay out of search', async ({ browser }) => {
  const page = await visitor(browser);
  for (const path of ['/nope', '/notices/nope']) {
    expect((await page.goto(path))!.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  }
  const login = await page.request.get('/admin/login');
  expect(login.headers()['x-robots-tag']).toContain('noindex');
  expect(login.headers()['cache-control']).toContain('no-store');
  expect(await (await page.request.get('/robots.txt')).text()).toContain('Disallow: /admin');
  const sitemap = await (await page.request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('/courses</loc>');
  expect(sitemap).not.toContain('/admin');
});

test('private pages and data are closed to visitors, and signing out closes them again', async ({ browser }) => {
  const page = await visitor(browser);
  for (const path of ['/admin', '/admin/notices', '/admin/notices/new', '/admin/gallery', '/admin/inquiries', '/admin/inquiries/1', '/admin/notices/1/preview']) {
    await page.goto(path);
    await expect(page, path).toHaveURL(/\/admin\/login/);
  }
  expect((await page.request.get('/api/v1/admin/inquiries')).status()).toBe(401);

  await page.getByLabel('Email').fill(STAFF.email);
  await page.getByLabel('Password', { exact: true }).fill(STAFF.password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('navigation', { name: 'Staff' }).getByRole('link', { name: 'Inquiries' }).click();
  await expect(page.getByRole('heading', { name: 'Inquiries' })).toBeVisible();
  const cookie = (await page.context().cookies()).find(({ name }) => name === 'jcc_session')!;
  expect([cookie.httpOnly, cookie.sameSite]).toEqual([true, 'Lax']);
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.goBack();
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.context().addCookies([cookie]);
  expect((await page.request.get('/api/v1/admin/inquiries')).status(), 'the old cookie is dead').toBe(401);
});
