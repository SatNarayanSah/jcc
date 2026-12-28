import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { setTimeout } from 'node:timers/promises';
import { Logger } from '@nestjs/common';
import sharp from 'sharp';
import { samplePdf } from '../src/cli/sample-pdf.js';
import { keepAwake } from '../src/common/keep-awake.js';
import { Client, PASSWORD, start } from './harness.js';

let server: Awaited<ReturnType<typeof start>>;
let admin: Client;
let visitor: Client;
let png: Buffer;

const pdf = samplePdf(['First page', 'Second page']);
const makePng = (color: string) =>
  sharp({ create: { width: 900, height: 600, channels: 3, background: color } }).png().toBuffer();
const notice = (over: object = {}) => ({ title: 'Exam routine', summary: 'Routine is out', body: 'One\n\nTwo', category: 'exam', ...over });
const inquiry = (over: object = {}) => ({
  submissionId: randomUUID(), fullName: 'Test Student', phone: '+977 980-000-0001', consent: true, ...over,
});

before(async () => {
  server = await start();
  admin = new Client(server.base);
  visitor = new Client(server.base, '203.0.113.2');
  assert.equal((await admin.login()).status, 200);
  png = await makePng('#15372a');
});
after(() => server.stop());

describe('schema', () => {
  it('matches the entities and reverts cleanly', async () => {
    const pending = await server.db.driver.createSchemaBuilder().log();
    assert.deepEqual(pending.upQueries.map((entry) => entry.query), []);
    assert.deepEqual(server.tablesAfterRevert, ['migrations'], 'reverting leaves only the migration log');
  });

  it('recovers when the migration log was emptied but the tables were not', () => {
    const { untouched, restored, applied, log, refusal, afterRefusal } = server.lostLog;
    const all = ['InitialSchema1766500000000', 'NoticeDocuments1766600000000', 'SiteContent1766700000000', 'StoredFiles1766800000000'];
    assert.deepEqual(untouched, [], 'a complete log stays as it is');
    assert.deepEqual([restored, applied, log], [all.slice(0, 3), all.slice(3), all]);
    assert.match(refusal, /missing: documents\.pages/);
    assert.deepEqual(afterRefusal, []);
  });
});

describe('keep-awake', () => {
  it('answers without touching the database', async (t) => {
    const query = t.mock.method(server.db, 'query');
    assert.deepEqual((await visitor.get('/health/awake')).body, { ok: true });
    assert.equal(query.mock.callCount(), 0);
    assert.equal((await visitor.get('/health')).status, 200);
    assert.equal(query.mock.callCount(), 1);
  });

  it('requests the public address repeatedly, survives failures and stops', async (t) => {
    const urls: string[] = [];
    t.mock.method(Logger.prototype, 'warn', () => undefined);
    t.mock.method(globalThis, 'fetch', async (url: string) => {
      urls.push(url);
      if (urls.length === 1) throw new Error('offline');
      return new Response('{}');
    });
    const stop = keepAwake('https://api.example.test/', 10);
    while (urls.length < 3) await setTimeout(5);
    stop();
    const count = urls.length;
    await setTimeout(50);
    assert.equal(urls.length, count);
    assert.deepEqual([...new Set(urls)], ['https://api.example.test/api/v1/health/awake']);
  });
});

describe('authentication', () => {
  const PRIVATE: [string, string][] = [
    ['GET', '/auth/me'], ['POST', '/auth/logout'], ['GET', '/admin/dashboard'], ['GET', '/admin/notices'],
    ['POST', '/admin/notices'], ['GET', '/admin/notices/1'], ['PATCH', '/admin/notices/1'], ['DELETE', '/admin/notices/1'],
    ['POST', '/admin/media'], ['DELETE', '/admin/media/x'], ['POST', '/admin/documents'], ['DELETE', '/admin/documents/x'], ['GET', '/admin/gallery'], ['POST', '/admin/gallery'],
    ['PATCH', '/admin/gallery/1'], ['DELETE', '/admin/gallery/1'], ['PUT', '/admin/gallery/order'],
    ['GET', '/admin/inquiries'], ['POST', '/admin/inquiries/search'], ['GET', '/admin/inquiries/1'],
    ['PATCH', '/admin/inquiries/1'], ['DELETE', '/admin/inquiries/1'],
    ['GET', '/admin/content'], ['GET', '/admin/content/home'], ['PUT', '/admin/content/home'],
  ];

  it('refuses every private route without a session', async () => {
    for (const [method, path] of PRIVATE) {
      const reply = await new Client(server.base).send(method, path, method === 'GET' ? undefined : {});
      assert.equal(reply.status, 401, `${method} ${path}`);
      assert.equal(reply.body.code, 'unauthenticated');
    }
  });

  it('sets a private cookie and never caches', async () => {
    const reply = await new Client(server.base, '203.0.113.10').login();
    const cookie = reply.headers.get('set-cookie') ?? '';
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /SameSite=Lax/);
    assert.equal(reply.headers.get('cache-control'), 'no-store');
    assert.deepEqual(Object.keys(reply.body.admin), ['id', 'email']);
    assert.equal(typeof reply.body.admin.id, 'string');
  });

  it('gives the same answer for a wrong password and an unknown account', async () => {
    const client = new Client(server.base, '203.0.113.11');
    const wrong = await client.login('not the password');
    const unknown = await client.login(PASSWORD, 'nobody@example.test');
    assert.equal(wrong.status, 401);
    assert.deepEqual(wrong.body, unknown.body);
  });

  it('limits repeated failures and says when to retry', async () => {
    const client = new Client(server.base, '203.0.113.12');
    for (let i = 0; i < 4; i += 1) assert.equal((await client.login('wrong')).status, 401);
    const blocked = await client.login();
    assert.equal(blocked.status, 429);
    assert.ok(Number(blocked.headers.get('retry-after')) > 0);
  });

  it('requires the CSRF token and a known origin', async () => {
    const client = new Client(server.base, '203.0.113.13');
    await client.login();
    const token = client.csrf;
    client.csrf = '';
    assert.equal((await client.post('/admin/notices', notice())).body.code, 'csrf_failed');
    client.csrf = 'x'.repeat(64);
    assert.equal((await client.post('/admin/notices', notice())).status, 403);
    client.csrf = token;
    assert.equal((await client.post('/admin/notices', notice(), { Origin: 'https://evil.test' })).body.code, 'origin_rejected');
    assert.equal((await client.post('/auth/login', {}, { Origin: 'null' })).status, 403);
  });

  it('rotates on login, ends on logout, and expires', async () => {
    const client = new Client(server.base, '203.0.113.14');
    await client.login();
    const first = client.cookie;
    await client.login();
    assert.notEqual(client.cookie, first);
    assert.equal((await visitor.get('/auth/me', { Cookie: first })).status, 401);

    const second = client.cookie;
    assert.equal((await client.post('/auth/logout')).status, 204);
    assert.equal((await visitor.get('/admin/inquiries', { Cookie: second })).status, 401);

    await client.login();
    assert.equal((await client.get('/auth/me')).status, 200);
    await server.db.query('UPDATE sessions SET expires_at = $1 WHERE id = (SELECT MAX(id) FROM sessions)', [new Date(Date.now() - 1000)]);
    assert.equal((await client.get('/auth/me')).status, 401);
  });
});

describe('notices', () => {
  it('stays private as a draft, then follows publishing and archiving', async () => {
    const { body: draft } = await admin.post('/admin/notices', notice({ title: 'Hello World!' }));
    assert.equal(draft.status, 'draft');
    assert.equal(draft.slug, 'hello-world');
    assert.equal(draft.publishedAt, null);
    assert.equal((await visitor.get('/notices/hello-world')).status, 404);

    const { body: live } = await admin.patch(`/admin/notices/${draft.id}`, { status: 'published', title: 'New title' });
    assert.equal(live.slug, 'hello-world', 'slug survives a title edit');
    const shown = await visitor.get('/notices/hello-world');
    assert.equal(shown.body.title, 'New title');
    assert.equal(shown.body.body, 'One\n\nTwo');
    assert.ok(!('status' in shown.body), 'public view hides internal fields');

    await admin.patch(`/admin/notices/${draft.id}`, { status: 'archived' });
    assert.equal((await visitor.get('/notices/hello-world')).status, 404);
    const again = await admin.patch(`/admin/notices/${draft.id}`, { status: 'published' });
    assert.equal(again.body.publishedAt, live.publishedAt, 'publication date is kept');
    assert.equal((await admin.delete(`/admin/notices/${draft.id}`)).status, 204);
  });

  it('orders pinned first, then newest, and filters', async () => {
    const at = (day: number) => `2026-01-0${day}T09:00:00+05:45`;
    for (const [title, day, pinned, category] of [
      ['Old pinned', 1, true, 'general'], ['Middle', 2, false, 'exam'], ['Newest 100% sure', 3, false, 'event'],
    ] as const) {
      await admin.post('/admin/notices', notice({ title, pinned, category, status: 'published', publishedAt: at(day) }));
    }
    const { body } = await visitor.get('/notices');
    assert.deepEqual(body.items.map((n: { title: string }) => n.title), ['Old pinned', 'Newest 100% sure', 'Middle']);
    assert.equal(body.items[0].publishedAt, '2026-01-01T03:15:00.000Z', 'stored in UTC');
    assert.deepEqual([body.page, body.pageSize, body.total], [1, 12, 3]);
    assert.equal((await visitor.get('/notices?category=exam')).body.total, 1);
    assert.equal((await visitor.get('/notices?q=NEWEST')).body.total, 1, 'search ignores case');
    assert.equal((await visitor.get('/notices?q=100%25')).body.total, 1, 'wildcards are literal');
    assert.equal((await visitor.get('/notices?pageSize=1&page=2')).body.items[0].title, 'Newest 100% sure');
  });

  it('gives duplicate and Nepali titles usable addresses', async () => {
    const [a, b, c] = [
      await admin.post('/admin/notices', notice()), await admin.post('/admin/notices', notice()),
      await admin.post('/admin/notices', notice({ title: 'परीक्षा तालिका' })),
    ].map((reply) => reply.body);
    assert.equal(a.slug, 'exam-routine');
    assert.match(b.slug, /^exam-routine-[0-9a-f]{6}$/);
    assert.equal(c.slug, 'notice');
    assert.equal(c.title, 'परीक्षा तालिका');
  });

  it('explains invalid input field by field', async () => {
    const missing = await admin.post('/admin/notices', {});
    assert.equal(missing.status, 400);
    assert.deepEqual(Object.keys(missing.body.fieldErrors).sort(), ['body', 'category', 'summary', 'title']);
    const bad = await admin.post('/admin/notices', notice({ title: '  ', role: 'x', category: 'sport', summary: null }));
    assert.deepEqual(Object.keys(bad.body.fieldErrors).sort(), ['category', 'role', 'summary', 'title']);
    assert.ok((await admin.post('/admin/notices', notice({ publishedAt: '2999-01-01T00:00:00Z' }))).body.fieldErrors.publishedAt);
    assert.equal((await visitor.get('/notices?pageSize=51')).status, 400);
    assert.equal((await visitor.get('/notices?sort=x')).status, 400);
    assert.equal((await visitor.get('/notices?q=a%00b')).status, 400, 'NUL cannot be stored or searched');
    assert.equal((await visitor.get('/notices?q=a&q=b')).status, 400);
    const broken = await fetch(`${server.base}/inquiries`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{oops' });
    assert.equal(broken.status, 400);
    assert.equal((await broken.json()).code, 'bad_request');
  });
});

describe('media and gallery', () => {
  it('rejects anything that is not a sound image', async () => {
    assert.ok((await admin.upload(Buffer.from('<script>alert(1)</script>'), 'x', 'x.png')).body.fieldErrors.file);
    assert.ok((await admin.upload(png.subarray(0, 300))).body.fieldErrors.file, 'truncated file');
    assert.ok((await admin.upload(await sharp(png).gif().toBuffer(), 'x', 'x.jpg')).body.fieldErrors.file, 'GIF');
    assert.ok((await admin.upload(png, '  ')).body.fieldErrors.altText);
    assert.ok((await admin.post('/admin/media', new FormData())).body.fieldErrors);
    assert.equal((await admin.upload(Buffer.concat([png, Buffer.alloc(5 * 1024 * 1024)]))).status, 413);
    assert.deepEqual(await server.files(), [], 'nothing was kept');
  });

  it('strips metadata and serves an image only while it is public', async () => {
    const tagged = await sharp(png).jpeg().withExif({ IFD0: { Copyright: 'SECRET-LOCATION' } }).toBuffer();
    assert.ok(tagged.includes('SECRET-LOCATION'));
    const { body: image } = await admin.upload(tagged);
    assert.deepEqual([image.width, image.height], [900, 600]);
    const path = image.url.replace('/api/v1', '');
    assert.equal((await visitor.get(path)).status, 404, 'unattached upload is private');

    const { body: photo } = await admin.post('/admin/gallery', { mediaId: image.id, caption: 'Hall', visible: true });
    const served = await visitor.get(path);
    assert.equal(served.headers.get('content-type'), 'image/webp');
    assert.equal(served.headers.get('cache-control'), 'private, no-cache');
    assert.ok(!served.body.includes('SECRET-LOCATION'));
    const etag = served.headers.get('etag')!;
    assert.equal((await visitor.get(path, { 'If-None-Match': etag })).status, 304);
    assert.equal((await visitor.get(image.thumbnailUrl.replace('/api/v1', ''))).status, 200);

    await admin.patch(`/admin/gallery/${photo.id}`, { visible: false });
    assert.equal((await visitor.get(path, { 'If-None-Match': etag })).status, 404, 'hidden beats a cached copy');
    assert.equal((await admin.get(path)).status, 200, 'staff can still preview');
    assert.equal((await visitor.get('/gallery')).body.total, 0);

    assert.equal((await admin.delete(`/admin/media/${image.id}`)).status, 409, 'in use');
    assert.equal((await admin.delete(`/admin/gallery/${photo.id}`)).status, 204);
    assert.deepEqual(await server.files(), []);
  });

  it('keeps an image shared by a notice and the gallery until both let go', async () => {
    const { body: image } = await admin.upload(png);
    const path = image.url.replace('/api/v1', '');
    const { body: post } = await admin.post('/admin/notices', notice({ imageId: image.id }));
    const { body: photo } = await admin.post('/admin/gallery', { mediaId: image.id });
    assert.equal((await admin.post('/admin/gallery', { mediaId: image.id })).body.id, photo.id, 'safe to retry');
    await admin.delete(`/admin/gallery/${photo.id}`);
    assert.equal((await visitor.get(path)).status, 404, 'draft image is private');
    await admin.patch(`/admin/notices/${post.id}`, { status: 'published', imageAltText: 'Better words' });
    assert.equal((await visitor.get(path)).status, 200);
    assert.equal((await visitor.get(`/notices/${post.slug}`)).body.image.altText, 'Better words');
    await admin.patch(`/admin/notices/${post.id}`, { imageId: null });
    assert.equal((await admin.get(path)).status, 404);
    assert.deepEqual(await server.files(), []);
  });

  it('puts new photos first and reorders, including within a page', async () => {
    const ids: string[] = [];
    for (const color of ['red', 'green', 'blue', 'gray']) {
      const { body: image } = await admin.upload(await makePng(color), color);
      ids.unshift((await admin.post('/admin/gallery', { mediaId: image.id })).body.id);
    }
    const order = async () => (await visitor.get('/gallery')).body.items.map((p: { id: string }) => p.id);
    assert.deepEqual(await order(), ids);
    const [a, b, c, d] = ids;
    assert.equal((await admin.put('/admin/gallery/order', { ids: [c, b] })).status, 204);
    assert.deepEqual(await order(), [a, c, b, d]);
    await admin.put('/admin/gallery/order', { ids: [d, c, b, a] });
    assert.deepEqual(await order(), [d, c, b, a]);
    assert.ok((await admin.put('/admin/gallery/order', { ids: [a, '999999'] })).body.fieldErrors.ids);
    assert.equal((await admin.put('/admin/gallery/order', { ids: [a, a] })).status, 400);
    assert.deepEqual(await order(), [d, c, b, a], 'failed reorder changes nothing');
    assert.deepEqual(Object.keys((await visitor.get('/gallery')).body.items[0]), ['id', 'image', 'caption']);
  });

  it('copies files from the old uploads folder, once and only those in use', async () => {
    const { MediaStorage } = await import('../src/media/storage.js');
    const storage = server.app.get(MediaStorage) as InstanceType<typeof import('../src/media/storage.js').DatabaseStorage>;
    const { body: image } = await admin.upload(png);
    const path = image.url.replace('/api/v1', '');
    const { body: bytes } = await admin.get(path);
    await writeFile(join(server.storageDir, `${image.id}.webp`), bytes);
    await writeFile(join(server.storageDir, `${randomUUID()}.webp`), bytes);
    await storage.remove(`${image.id}.webp`);
    assert.equal((await admin.get(path)).status, 404);
    assert.deepEqual([await storage.importFolder(), await storage.importFolder()], [1, 0]);
    assert.ok(bytes.equals((await admin.get(path)).body));
    await admin.delete(`/admin/media/${image.id}`);
  });

  it('cleans up abandoned uploads but not used ones', async () => {
    const { MediaService } = await import('../src/media/media.service.js');
    const before = (await server.files()).length;
    const { body: kept } = await admin.post('/admin/notices', notice({ documentId: (await admin.uploadPdf(pdf)).body.id }));
    await admin.upload(png);
    await admin.uploadPdf(pdf);
    assert.equal((await server.files()).length, before + 8);
    const service = server.app.get(MediaService);
    assert.deepEqual(await service.cleanUp(), { images: 0, documents: 0, files: 0 }, 'recent uploads are left alone');
    assert.deepEqual(await service.cleanUp(new Date(Date.now() + 1000)), { images: 1, documents: 1, files: 0 });
    assert.equal((await server.files()).length, before + 3, 'the attached PDF stays');
    await admin.delete(`/admin/notices/${kept.id}`);
    assert.equal((await server.files()).length, before);
  });
});

describe('notice PDFs', () => {
  it('rejects anything that is not a readable PDF', async () => {
    const before = await server.files();
    for (const [file, why] of [[png, 'image'], [Buffer.from('%PDF-1.4 nothing else'), 'damaged'], [Buffer.from('<script>'), 'HTML']] as const) {
      const reply = await admin.uploadPdf(file, 'x.pdf');
      assert.deepEqual([reply.status, typeof reply.body.fieldErrors.file], [400, 'string'], why);
    }
    assert.equal((await admin.uploadPdf(Buffer.concat([pdf, Buffer.alloc(5 * 1024 * 1024)]))).status, 413);
    assert.ok((await admin.post('/admin/documents', new FormData())).body.fieldErrors.file);
    assert.ok((await admin.post('/admin/notices', notice({ documentId: randomUUID() }))).body.fieldErrors.documentId);
    assert.deepEqual(await server.files(), before, 'nothing was kept');
  });

  it('shows a PDF with its first page only while the notice is published', async () => {
    const files = (await server.files()).length;
    const { status, body: document } = await admin.uploadPdf(pdf, 'परीक्षा <b> routine.PDF');
    assert.deepEqual([status, document.name, document.pages, document.size], [201, 'परीक्षा b routine.pdf', 2, pdf.length]);
    assert.ok(document.height === 1600 && document.width > 1100 && document.width < 1150);
    const [file, preview, thumbnail] = [document.url, document.previewUrl, document.thumbnailUrl].map((url: string) => url.replace('/api/v1', ''));
    const { body: post } = await admin.post('/admin/notices', notice({ documentId: document.id }));
    for (const path of [file, preview, thumbnail]) assert.equal((await visitor.get(path)).status, 404, 'a draft is private');
    assert.equal((await admin.get(file)).status, 200, 'staff can check it');

    await admin.patch(`/admin/notices/${post.id}`, { status: 'published' });
    const served = await visitor.get(file);
    assert.deepEqual(['content-type', 'cache-control', 'x-content-type-options'].map((name) => served.headers.get(name)), ['application/pdf', 'private, no-cache', 'nosniff']);
    assert.match(served.headers.get('content-disposition')!, /^inline; .*filename\*=UTF-8''%E0/);
    assert.ok(pdf.equals(served.body), 'the PDF is unchanged');
    const picture = await sharp((await visitor.get(preview)).body).stats();
    assert.ok(picture.channels[0].min < 40 && picture.channels[0].max > 250, 'the page was really drawn');
    assert.equal((await sharp((await visitor.get(thumbnail)).body).metadata()).height, 640);
    const listed = (await visitor.get('/notices')).body.items.find((item: { id: string }) => item.id === post.id);
    assert.deepEqual(listed.document, document);
    assert.equal((await visitor.get(`/documents/${document.id}/constructor`)).status, 404);
    assert.equal((await admin.delete(`/admin/documents/${document.id}`)).status, 409, 'in use');

    await admin.patch(`/admin/notices/${post.id}`, { status: 'archived' });
    assert.equal((await visitor.get(file, { 'If-None-Match': served.headers.get('etag')! })).status, 404);
    const { body: next } = await admin.uploadPdf(pdf);
    await admin.patch(`/admin/notices/${post.id}`, { documentId: next.id });
    assert.equal((await admin.get(file)).status, 404, 'a replaced PDF is deleted');
    await admin.delete(`/admin/notices/${post.id}`);
    assert.equal((await server.files()).length, files);
  });
});

describe('inquiries', () => {
  it('stores one record however often it is sent', async () => {
    const data = inquiry({ fullName: '  Retry Person ', email: '', message: 'Hello' });
    const replies = await Promise.all([visitor.post('/inquiries', data), visitor.post('/inquiries', data)]);
    replies.push(await visitor.post('/inquiries', data));
    for (const reply of replies) assert.deepEqual([reply.status, reply.body], [201, { received: true }]);
    const { body } = await admin.post('/admin/inquiries/search', { q: 'retry person' });
    assert.equal(body.total, 1);
    assert.equal(body.items[0].fullName, 'Retry Person');
    assert.equal(body.items[0].phone, '+977 980-000-0001', 'kept as typed');
    assert.equal(body.items[0].email, null);
  });

  it('checks fields and the honeypot', async () => {
    const reply = await visitor.post('/inquiries', { fullName: 'A', phone: 'call me', email: 'nope', consent: false, message: 'x'.repeat(1001) });
    assert.deepEqual(Object.keys(reply.body.fieldErrors).sort(), ['consent', 'email', 'fullName', 'message', 'phone', 'submissionId']);
    for (const phone of ['9800000001', '041-591195', '(041) 591195', '+1 212 555 0100']) {
      const { fieldErrors } = (await visitor.post('/inquiries', { phone })).body;
      assert.ok(!fieldErrors.phone, phone);
    }
    assert.equal((await visitor.post('/inquiries', inquiry({ website: 'http://spam.test' }))).body.code, 'not_accepted');
  });

  it('lets staff work through the inbox and nobody else', async () => {
    await visitor.post('/inquiries', inquiry({ fullName: 'Sita Example', phone: '980-111-2222' }));
    const found = (await admin.post('/admin/inquiries/search', { q: '9801112222', status: 'new' })).body.items[0];
    assert.equal(found.fullName, 'Sita Example');
    assert.ok(!('privateNotes' in found), 'notes only in the detail view');
    const { body: saved } = await admin.patch(`/admin/inquiries/${found.id}`, { status: 'contacted', privateNotes: 'Called' });
    assert.deepEqual([saved.status, saved.privateNotes], ['contacted', 'Called']);
    assert.ok(saved.updatedAt > saved.createdAt);
    assert.equal((await admin.get('/admin/inquiries?status=contacted')).body.total, 1);
    assert.equal((await admin.patch(`/admin/inquiries/${found.id}`, { status: 'new' })).body.status, 'new');
    assert.equal((await visitor.get('/inquiries')).status, 404, 'no public list');
    assert.equal((await visitor.get(`/inquiries/${found.id}`)).status, 404);
    const { body: home } = await admin.get('/admin/dashboard');
    assert.equal(home.recentInquiries[0].fullName, 'Sita Example');
    assert.equal(home.counts.visiblePhotos, 4);
    assert.equal((await admin.delete(`/admin/inquiries/${found.id}`)).status, 204);
    assert.equal((await admin.get(`/admin/inquiries/${found.id}`)).status, 404);
  });

  it('limits floods without blocking a retry', async () => {
    const flood = new Client(server.base, '203.0.113.50');
    const first = inquiry();
    await flood.post('/inquiries', first);
    for (let i = 0; i < 5; i += 1) assert.equal((await flood.post('/inquiries', inquiry())).status, 201);
    const blocked = await flood.post('/inquiries', inquiry());
    assert.equal(blocked.status, 429);
    assert.match(blocked.body.message, /try again in \d+ minutes/);
    assert.equal((await flood.post('/inquiries', first)).status, 201);
  });
});

describe('website content', () => {
  type Body = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  const open = async (key: string): Promise<Body> => (await admin.get(`/admin/content/${key}`)).body;
  const save = (key: string, page: Body, changes: Body = {}) =>
    admin.put(`/admin/content/${key}`, { version: page.version, data: { ...page.data, ...changes } });
  const imagePath = (image: Body) => image.url.replace('/api/v1', '');

  it('shows the first words before anything is stored, then stores them once with their pictures', async () => {
    const { ContentService } = await import('../src/content/content.service.js');
    const first = (await visitor.get('/content')).body;
    assert.equal(first.college.name, 'Janakpur Community College');
    assert.equal(first.home.heroImage, null);

    const service = server.app.get(ContentService);
    await service.setUp();
    const files = await server.files();
    const { college, home, courses } = (await visitor.get('/content')).body;
    assert.equal(courses.items.length, 3);
    assert.equal((await visitor.get(imagePath(college.logo))).status, 200);
    assert.deepEqual([home.heroImage, courses.items[0].image], [null, null], 'staff add the photos');

    await save('home', await open('home'), { heroTag: 'Changed' });
    await service.setUp();
    assert.equal((await visitor.get('/content')).body.home.heroTag, 'Changed', 'starting again keeps staff changes');
    assert.deepEqual(await server.files(), files);
  });

  it('replaces a picture everywhere it is used, and keeps used pictures from cleanup', async () => {
    const { MediaService } = await import('../src/media/media.service.js');
    const { body: old } = await admin.upload(png);
    await save('home', await open('home'), { heroImage: { id: old.id } });
    await save('about', await open('about'), { photoTall: { id: old.id } });
    await save('contact', await open('contact'), { image: { id: old.id } });
    const { body: image } = await admin.upload(png);
    assert.equal((await visitor.get(imagePath(image))).status, 404, 'private until it is saved');
    const saved = await save('home', await open('home'), { heroImage: { id: image.id, altText: 'Students outside' } });
    assert.equal(saved.status, 200);
    assert.equal((await visitor.get('/content')).body.home.heroImage.altText, 'Students outside');
    assert.equal((await visitor.get(imagePath(image))).status, 200);
    assert.equal((await admin.delete(`/admin/media/${image.id}`)).status, 409, 'in use');
    await server.app.get(MediaService).cleanUp(new Date(Date.now() + 1000));
    assert.equal((await visitor.get(imagePath(image))).status, 200);

    const about = await open('about');
    await save('about', about, { photoTall: null });
    assert.equal((await visitor.get(imagePath(old))).status, 200, 'the contact page still uses it');
    await save('contact', await open('contact'), { image: null });
    assert.equal((await admin.get(imagePath(old))).status, 404, 'gone once nothing uses it');
    await save('home', await open('home'), { heroImage: null });
    assert.equal((await admin.get(imagePath(image))).status, 404);
  });

  it('adds, renames and reorders courses without breaking their addresses', async () => {
    const page = await open('courses');
    const [it, agriculture, social] = page.data.items;
    const added = { ...it, slug: '', name: 'Agriculture!', image: null };
    const { body } = await save('courses', page, { items: [added, social, { ...agriculture, name: 'Farming' }] });
    assert.deepEqual(body.data.items.map((course: Body) => [course.slug, course.name]),
      [['agriculture-2', 'Agriculture!'], ['social-work', 'Bachelor of Social Work'], ['agriculture', 'Farming']]);
    const pages = await open('pages');
    assert.ok((await save('pages', pages, { items: pages.data.items.slice(1) })).body.fieldErrors.items, 'fixed pages stay');
  });

  it('keeps every detail of a course, and leaves courses saved by an earlier version whole', async () => {
    const page = await open('courses');
    assert.equal(page.data.items[0].subjects, '');
    const details = { overview: 'One\n\nTwo', affiliation: 'A university', seats: '40', fees: 'Ask', subjects: 'Maths\nPhysics', careers: 'Teacher' };
    const saved = await save('courses', page, { items: [{ ...page.data.items[0], ...details }, ...page.data.items.slice(1)] });
    assert.equal(saved.status, 200);
    const [first] = (await visitor.get('/content')).body.courses.items;
    assert.deepEqual(Object.fromEntries(Object.keys(details).map((name) => [name, first[name]])), details);

    const old = saved.body.data.items.map(({ slug, name }: Body) => ({ slug, name }));
    await server.db.query("UPDATE site_content SET data = $1 WHERE key = 'courses'", [JSON.stringify({ items: old, sharedTitle: 'gone' })]);
    const after = await open('courses');
    assert.deepEqual([after.data.items[0].name, after.data.items[0].subjects, after.data.sharedTitle], [first.name, '', undefined]);
    assert.equal((await save('courses', saved.body)).status, 200, 'put back');
    const all = (await admin.get('/admin/content')).body;
    assert.ok(all.length === 9 && all.every((section: Body) => section.fields && section.data && section.version >= 0));
  });

  it('names every problem and changes nothing', async () => {
    const faq = await open('faq');
    const [question] = faq.data.items;
    const reply = await save('faq', faq, { title: ' ', extra: 1, items: [question, { ...question, question: 'x'.repeat(151), linkUrl: 'javascript:alert(1)' }] });
    assert.equal(reply.status, 400);
    assert.deepEqual(Object.keys(reply.body.fieldErrors).sort(), ['extra', 'items.1.linkUrl', 'items.1.question', 'title']);
    const college = await open('college');
    const bad = await save('college', college, { email: 'nope', phone: 'call me', facebook: 'facebook.com/x', logo: { id: randomUUID() } });
    assert.deepEqual(Object.keys(bad.body.fieldErrors).sort(), ['email', 'facebook', 'logo', 'phone']);
    assert.deepEqual((await open('faq')).data, faq.data);
    assert.equal((await admin.put('/admin/content/faq', [])).status, 400);
    assert.equal((await admin.get('/admin/content/nope')).status, 404);
  });

  it('does not let two people overwrite each other', async () => {
    const page = await open('contact');
    assert.equal((await save('contact', page, { tag: 'First' })).status, 200);
    const second = await save('contact', page, { tag: 'Second' });
    assert.deepEqual([second.status, second.body.code], [409, 'content_changed']);
    assert.equal((await visitor.get('/content')).body.contact.tag, 'First');
  });
});
