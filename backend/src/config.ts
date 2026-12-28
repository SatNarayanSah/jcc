import { resolve } from 'node:path';

try {
  // Values already present in the environment win over the file.
  process.loadEnvFile('.env');
} catch {
  // No .env file: rely on real environment variables.
}

function text(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === '') throw new Error(`Missing environment variable ${name}. See .env.example.`);
  return value;
}

function int(name: string, fallback: number): number {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isInteger(value) || value < 0) throw new Error(`${name} must be a whole number.`);
  return value;
}

/** DATABASE_NAME, when set, replaces the database in the address. Tests use it to stay out of real data. */
function database(variable: string, address = text(variable)) {
  let url: URL;
  try {
    url = new URL(address);
  } catch {
    throw new Error(`${variable} must look like postgresql://user:password@host/database.`); // Never quote it: it holds the password.
  }
  return {
    host: url.hostname.replace(/^\[|\]$/g, ''),
    port: Number(url.port || 5432),
    name: process.env.DATABASE_NAME || decodeURIComponent(url.pathname.slice(1)),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
  };
}
export type DatabaseConfig = ReturnType<typeof database>;

export const config = {
  production: process.env.NODE_ENV === 'production',
  db: database('DATABASE_URL'),
  /** Migrations need a connection that does not go through Neon's pooler. */
  directDb: database('DATABASE_URL_UNPOOLED', process.env.DATABASE_URL_UNPOOLED || text('DATABASE_URL').replace('-pooler.', '.')),
  host: text('API_HOST', '127.0.0.1'),
  port: int('API_PORT', 4000),
  /** Set by Render on its own. Empty anywhere else, which turns the keep-awake request off. */
  renderUrl: process.env.RENDER_EXTERNAL_URL ?? '',
  allowedOrigins: text('ALLOWED_ORIGINS', 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, '')),
  trustProxyHops: int('TRUST_PROXY_HOPS', 1),
  sessionHours: int('SESSION_HOURS', 12),
  storageDir: resolve(text('STORAGE_DIR', './storage')),
  inquiryLimit: int('INQUIRY_LIMIT', 10),
  inquiryWindowMs: int('INQUIRY_WINDOW_MINUTES', 10) * 60_000,
  loginLimit: int('LOGIN_LIMIT', 10),
  loginWindowMs: int('LOGIN_WINDOW_MINUTES', 15) * 60_000,
};

// Changing only one of the two addresses would send migrations to the wrong database.
if (config.directDb.host !== config.db.host.replace('-pooler.', '.') || config.directDb.name !== config.db.name) {
  throw new Error('DATABASE_URL and DATABASE_URL_UNPOOLED must point at the same database. Change both, or leave the second one empty.');
}

/** Destructive resets are only ever allowed in databases that are clearly for tests. */
export function assertTestDatabase(): void {
  if (!/_(test|e2e)$/.test(config.db.name)) {
    throw new Error(`Refusing to reset "${config.db.name}": the name must end in _test or _e2e.`);
  }
}
