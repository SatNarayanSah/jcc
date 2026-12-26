import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { staffPost, visitor } from './support';

const PUBLIC = ['/', '/courses', '/notices', '/gallery', '/admissions?course=agriculture', '/about', '/faq', '/contact', '/nope'];
const STAFF_PAGES = ['/admin', '/admin/notices', '/admin/notices/new', '/admin/gallery', '/admin/inquiries', '/admin/courses', '/admin/website'];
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
    const small = await page.locator('button:visible, .btn:visible, input:not([type=checkbox]):visible').evaluateAll((controls) =>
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

  const main = page.getByRole('navigation', { name: 'Main' });
  await main.getByRole('link', { name: 'About', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(main.getByRole('link', { name: 'FAQ' })).toBeFocused();

  await page.setViewportSize({ width: 320, height: 640 });
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Close' })).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(main.getByRole('link', { name: 'Courses' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Gallery' }).click();
  await expect(page).toHaveURL(/\/gallery$/);
  await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('reduced motion removes movement', async ({ browser }) => {
  const page = await visitor(browser);
  await page.setViewportSize({ width: 390, height: 844 });
  const animation = async () => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    return page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'FAQ' })
      .evaluate((link) => getComputedStyle(link.parentElement!).animationName);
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
  await expect(page.getByRole('article', { name: 'Bachelor of Social Work' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Courses' }).getByRole('link', { name: 'Bachelor of Social Work' })).toHaveAttribute('aria-current', 'true');

  await page.goto('/notices?q=Averyvery');
  await page.getByRole('navigation', { name: 'Notice categories' }).getByRole('link', { name: 'Exam' }).click();
  await expect(page).toHaveURL('/notices?q=Averyvery&category=exam');
  await expect(page.getByText('Nothing matches.')).toBeVisible();
  await page.getByRole('navigation', { name: 'Notice categories' }).getByRole('link', { name: 'Event' }).click();
  await expect(page.getByText('1 notice found')).toBeVisible();
});

test('the dropdown works by keyboard, by mouse and near the bottom of the screen', async ({ page, browser }) => {
  const guest = await visitor(browser);
  await guest.goto('/admissions');
  const course = guest.getByRole('combobox', { name: 'Course you are interested in' });
  const chosen = () => guest.locator('input[type=hidden][name=programInterest]').inputValue();
  const list = guest.getByRole('listbox', { name: 'Course you are interested in' });
  await course.focus();
  await guest.keyboard.press('Space');
  await expect(list).toBeVisible();
  await expect(list.getByRole('option', { selected: true })).toHaveText('Undecided');
  await audit(guest, 'open dropdown');
  await guest.keyboard.press('ArrowDown');
  await guest.keyboard.press('Escape');
  await expect(list).toHaveCount(0);
  expect(await chosen(), 'Escape changes nothing').toBe('Undecided');
  await guest.keyboard.press('ArrowDown');
  await guest.keyboard.press('End');
  await guest.keyboard.press('Enter');
  await expect(course).toHaveText('Bachelor of Social Work');
  await expect(course).toBeFocused();
  await guest.keyboard.type('b.sc');
  await guest.keyboard.press('Tab');
  expect(await chosen()).toBe('B.Sc. Agriculture');
  await expect(guest.getByLabel('Your question')).toBeFocused();
  await course.click();
  await guest.getByRole('heading', { level: 1 }).click();
  await expect(list, 'a click elsewhere closes it').toHaveCount(0);

  // Opens upward when there is no room below, and stays on the screen.
  await guest.emulateMedia({ reducedMotion: 'reduce' });
  await guest.setViewportSize({ width: 390, height: 640 });
  await course.evaluate((element) => window.scrollBy(0, element.getBoundingClientRect().bottom - window.innerHeight + 10));
  await course.click();
  const [box, button] = [(await list.boundingBox())!, (await course.boundingBox())!];
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(button.y);

  await page.goto('/admin/notices');
  await page.getByRole('combobox', { name: 'Category' }).click();
  await page.getByRole('option', { name: 'Event' }).click();
  await expect(page).toHaveURL(/category=event/);
  await page.reload();
  await expect(page.getByRole('combobox', { name: 'Category' })).toHaveText('Event');
});
