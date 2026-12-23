import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { staffPost, visitor } from './support';

const PUBLIC = ['/', '/courses', '/notices', '/gallery', '/admissions?course=agriculture', '/about', '/faq', '/contact', '/nope'];
const STAFF_PAGES = ['/admin', '/admin/notices', '/admin/notices/new', '/admin/gallery', '/admin/inquiries'];
const WIDTHS = [320, 390, 768, 1366, 1440];
let noticePath = '';
let inquiryPath = '';

test.beforeAll(async ({ playwright, baseURL }) => {
  const request = await playwright.request.newContext({ baseURL, storageState: 'test-results/.staff.json' });
  const long = 'Averyveryverylongunbrokenwordthatcouldpushthepagewider';
  const notice = await staffPost(request, '/admin/notices', {
    title: `Demo ${long} लामो शीर्षक ${'with many more words '.repeat(4)}`.trim(), summary: `${long} `.repeat(5).trim(), body: `${long}${long}\n\nText`,
    category: 'event', status: 'published', pinned: true,
  });
  noticePath = `/notices/${notice.slug}`;
  await request.post('/api/v1/inquiries', {
    data: { submissionId: crypto.randomUUID(), fullName: long, phone: '+977 9800000000', email: `${long.slice(0, 50)}@example.test`, message: long.repeat(4), consent: true },
  });
  const found = await staffPost(request, '/admin/inquiries/search', { q: long });
  inquiryPath = `/admin/inquiries/${found.items[0].id}`;
  await request.dispose();
});

async function audit(page: Page, path: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  expect(violations.map(({ id, nodes }) => `${path} ${id}: ${nodes.map((node) => node.target).join(' | ')}`)).toEqual([]);
}
const settle = (page: Page) => expect(page.getByText('Loading…')).toHaveCount(0);

for (const width of [390, 1366]) {
  test(`accessibility rules pass at ${width}px`, async ({ page, browser }) => {
    test.setTimeout(60_000);
    const guest = await visitor(browser);
    await Promise.all([
      (async () => {
        await guest.setViewportSize({ width, height: 800 });
        for (const path of [...PUBLIC, noticePath, '/admin/login']) {
          await guest.goto(path);
          await audit(guest, path);
        }
      })(),
      (async () => {
        await page.setViewportSize({ width, height: 800 });
        for (const path of [...STAFF_PAGES, inquiryPath]) {
          await page.goto(path);
          await settle(page);
          await audit(page, path);
        }
      })(),
    ]);
  });
}

test('no page scrolls sideways at any supported width, even with very long words', async ({ page }) => {
  test.setTimeout(60_000);
  for (const path of [...PUBLIC, noticePath, ...STAFF_PAGES, inquiryPath]) {
    await page.goto(path);
    await settle(page);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width);
    }
  }
});

test('controls are large enough to tap', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/courses', '/admissions', '/admin/inquiries', '/admin/gallery']) {
    await page.goto(path);
    await settle(page);
    const small = await page.locator('button:visible, .btn:visible, input:not([type=checkbox]):visible, select:visible').evaluateAll((controls) =>
      controls.filter((control) => control.getAttribute('tabindex') !== '-1' && control.getBoundingClientRect().height < 43.5).map((control) => control.outerHTML.slice(0, 90)));
    expect(small, path).toEqual([]);
  }
});

test('the first notice is on the first screen', async ({ browser }) => {
  const page = await visitor(browser);
  for (const [width, height] of [[390, 844], [1366, 768]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const box = (await page.getByRole('region', { name: 'Notice board' }).getByRole('listitem').first().boundingBox())!;
    expect(box.y + 60).toBeLessThan(height);
  }
});

test('menus work by keyboard', async ({ browser }) => {
  const page = await visitor(browser);
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();

  const college = page.getByRole('button', { name: 'College' });
  await college.focus();
  await page.keyboard.press('Enter');
  await expect(college).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(college).toBeFocused();
  await expect(college).toHaveAttribute('aria-expanded', 'false');

  await page.setViewportSize({ width: 320, height: 640 });
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Gallery' }).click();
  await expect(page).toHaveURL(/\/gallery$/);
  await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('reduced motion removes movement', async ({ browser }) => {
  const page = await visitor(browser);
  const animation = async () => {
    await page.goto('/');
    await page.getByRole('button', { name: 'College' }).click();
    return page.getByRole('link', { name: 'FAQ' }).first().evaluate((link) => getComputedStyle(link.parentElement!).animationName);
  };
  expect(await animation()).toBe('rise');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await animation()).toBe('none');
});

test('course links open that course, and notice categories take one tap', async ({ browser }) => {
  const page = await visitor(browser);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('main').getByRole('link', { name: 'Bachelor of Social Work' }).click();
  await expect(page.locator('details#social-work')).toHaveAttribute('open', '');
  await expect(page.locator('details[open]')).toHaveCount(1);
  await expect(page.locator('details#social-work')).toBeInViewport();

  await page.goto('/notices?q=Averyvery');
  await page.getByRole('navigation', { name: 'Notice categories' }).getByRole('link', { name: 'Exam' }).click();
  await expect(page).toHaveURL('/notices?q=Averyvery&category=exam');
  await expect(page.getByText('Nothing matches.')).toBeVisible();
  await page.getByRole('navigation', { name: 'Notice categories' }).getByRole('link', { name: 'Event' }).click();
  await expect(page.getByText('1 notice found')).toBeVisible();
});
