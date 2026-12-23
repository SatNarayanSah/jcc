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

export const config = {
  production: process.env.NODE_ENV === 'production',
  db: {
    host: text('DB_HOST', '127.0.0.1'),
    port: int('DB_PORT', 3306),
    name: text('DB_NAME'),
    user: text('DB_USER'),
    password: text('DB_PASSWORD'),
  },
  host: text('API_HOST', '127.0.0.1'),
  port: int('API_PORT', 4000),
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

/** Destructive resets are only ever allowed in databases that are clearly for tests. */
export function assertTestDatabase(): void {
  if (!/_(test|e2e)$/.test(config.db.name)) {
    throw new Error(`Refusing to reset "${config.db.name}": the name must end in _test or _e2e.`);
  }
}
