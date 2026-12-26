import { mkdtempSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Set before the application reads its configuration.
process.env.DATABASE_NAME = process.env.TEST_DB_NAME ?? 'jcc_test';
process.env.STORAGE_DIR = mkdtempSync(join(tmpdir(), 'jcc-test-'));
process.env.ALLOWED_ORIGINS = 'http://localhost:3000';
process.env.INQUIRY_LIMIT = '6';
process.env.LOGIN_LIMIT = '4';
process.env.TRUST_PROXY_HOPS = '1';

const { assertTestDatabase, config } = await import('../src/config.js');
const { createApp } = await import('../src/app.js');
const { createDataSource } = await import('../src/data-source.js');
const { restoreMigrationLog } = await import('../src/migrations/restore-log.js');
const { hashPassword } = await import('../src/auth/auth.service.js');
const { Admin } = await import('../src/entities.js');
const { DataSource } = await import('typeorm');

export const PASSWORD = 'correct horse battery';

/** What happens when the list of applied migrations is emptied while the tables stay. */
async function loseMigrationLog(db: InstanceType<typeof DataSource>) {
  const names = async () => (await db.query('SELECT name FROM migrations ORDER BY id')).map((row: { name: string }) => row.name);
  const untouched = await restoreMigrationLog(db);
  // As in production: emptied before the newest migration was deployed.
  await db.undoLastMigration({ transaction: 'each' });
  await db.query('TRUNCATE migrations');
  const restored = await restoreMigrationLog(db);
  const applied = (await db.runMigrations({ transaction: 'each' })).map((migration) => migration.name);
  const log = await names();
  // Tables that do not add up are left alone.
  await db.query('TRUNCATE migrations');
  await db.query('ALTER TABLE documents RENAME TO documents_moved');
  const refusal = await restoreMigrationLog(db).then(() => '', (error: Error) => error.message);
  const afterRefusal = await names();
  await db.query('ALTER TABLE documents_moved RENAME TO documents');
  await restoreMigrationLog(db);
  return { untouched, restored, applied, log, refusal, afterRefusal };
}

export async function start() {
  assertTestDatabase();
  const setup = await createDataSource().initialize();
  await setup.dropDatabase();
  await setup.runMigrations({ transaction: 'each' });
  for (let left = setup.migrations.length; left > 0; left -= 1) await setup.undoLastMigration({ transaction: 'each' });
  const tablesAfterRevert = (await setup.query('SELECT tablename FROM pg_tables WHERE schemaname = current_schema()'))
    .map((row: { tablename: string }) => row.tablename);
  await setup.runMigrations({ transaction: 'each' });
  const lostLog = await loseMigrationLog(setup);
  await setup.destroy();

  const app = await createApp(['error']);
  await app.listen(0, '127.0.0.1');
  const base = `${await app.getUrl()}/api/v1`;
  const db = app.get(DataSource);
  const admins = db.getRepository(Admin);
  await admins.save(admins.create({ email: 'staff@example.test', passwordHash: await hashPassword(PASSWORD), active: true }));

  return {
    app, db, base, tablesAfterRevert, lostLog, storageDir: config.storageDir,
    /** Names of the stored uploads. */
    files: async (): Promise<string[]> => (await db.query('SELECT key FROM stored_files ORDER BY key')).map((row: { key: string }) => row.key),
    stop: async () => {
      await app.close();
      await rm(config.storageDir, { recursive: true, force: true });
    },
  };
}

export interface Reply {
  status: number;
  headers: Headers;
  // Tests read many response shapes; asserting on them is the check.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body: any;
}

/** A tiny browser stand-in: remembers its cookie and CSRF token, and has its own address. */
export class Client {
  cookie = '';
  csrf = '';

  constructor(private readonly base: string, private readonly ip = '203.0.113.1') {}

  async send(method: string, path: string, body?: unknown, headers: Record<string, string> = {}): Promise<Reply> {
    const form = body instanceof FormData;
    const response = await fetch(this.base + path, {
      method,
      headers: {
        'X-Forwarded-For': this.ip,
        ...(this.cookie && { Cookie: this.cookie }),
        ...(this.csrf && { 'X-CSRF-Token': this.csrf }),
        ...(body !== undefined && !form && { 'Content-Type': 'application/json' }),
        ...headers,
      },
      body: body === undefined ? undefined : form ? body : JSON.stringify(body),
    });
    const set = response.headers.getSetCookie()[0];
    if (set) this.cookie = set.split(';')[0];
    const type = response.headers.get('content-type') ?? '';
    return {
      status: response.status, headers: response.headers,
      body: type.includes('json') ? await response.json() : Buffer.from(await response.arrayBuffer()),
    };
  }

  get = (path: string, headers?: Record<string, string>) => this.send('GET', path, undefined, headers);
  post = (path: string, body: unknown = {}, headers?: Record<string, string>) => this.send('POST', path, body, headers);
  patch = (path: string, body: unknown) => this.send('PATCH', path, body);
  put = (path: string, body: unknown) => this.send('PUT', path, body);
  delete = (path: string) => this.send('DELETE', path);

  async login(password = PASSWORD, email = 'staff@example.test') {
    const reply = await this.post('/auth/login', { email, password });
    if (reply.status === 200) this.csrf = reply.body.csrfToken;
    return reply;
  }

  uploadPdf(file: Buffer, name = 'routine.pdf') {
    const form = new FormData();
    form.append('file', new Blob([new Uint8Array(file)]), name);
    return this.post('/admin/documents', form);
  }

  upload(file: Buffer, altText: string | null = 'A test image', name = 'photo.png') {
    const form = new FormData();
    form.append('file', new Blob([new Uint8Array(file)]), name);
    if (altText !== null) form.append('altText', altText);
    return this.post('/admin/media', form);
  }
}
