// Starts the built backend on a freshly reset jcc_e2e database. Run from backend/ by Playwright.
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

Object.assign(process.env, {
  NODE_ENV: 'test', DATABASE_NAME: 'jcc_e2e', API_PORT: '4100', ALLOWED_ORIGINS: 'http://localhost:3100',
  STORAGE_DIR: mkdtempSync(join(tmpdir(), 'jcc-e2e-')), INQUIRY_LIMIT: '1000', LOGIN_LIMIT: '100',
});
const load = (path) => import(new URL(`../../backend/dist/src/${path}`, import.meta.url));

const { assertTestDatabase } = await load('config.js');
const { createApp } = await load('app.js');
const { createDataSource } = await load('data-source.js');
const { hashPassword } = await load('auth/auth.service.js');
const { Admin } = await load('entities.js');
const { ContentService } = await load('content/content.service.js');

assertTestDatabase();
const db = await createDataSource().initialize();
await db.dropDatabase();
await db.runMigrations({ transaction: 'each' });
const admins = db.getRepository(Admin);
await admins.save(admins.create({ email: 'staff@example.test', passwordHash: await hashPassword('correct horse battery'), active: true }));
await db.destroy();

const app = await createApp(['error']);
await app.get(ContentService).setUp();
await app.listen(4100, '127.0.0.1');
console.log('Test API ready');
