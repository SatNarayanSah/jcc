import { defineConfig } from '@playwright/test';
import { API_PORT, STATE, WEB } from './e2e/support';

// Uses its own ports and the jcc_e2e database, so it can run beside the development servers.
export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  workers: 3,
  reporter: [['list']],
  use: { baseURL: WEB, trace: 'retain-on-failure', timezoneId: 'America/New_York' },
  projects: [
    // Checks the untouched site, then signs in once for the others.
    { name: 'empty site', testMatch: 'empty.setup.ts' },
    { name: 'journeys', testMatch: '*.spec.ts', dependencies: ['empty site'], use: { storageState: STATE } },
    { name: 'courses', testMatch: 'courses.last.ts', dependencies: ['journeys'], use: { storageState: STATE } },
  ],
  webServer: [
    { command: 'node ../frontend/e2e/start-api.mjs', cwd: '../backend', url: `http://127.0.0.1:${API_PORT}/api/v1/health`, stdout: 'pipe' },
    { command: `node node_modules/next/dist/bin/next start -p ${new URL(WEB).port}`, url: `${WEB}/faq`, env: { API_INTERNAL_URL: `http://127.0.0.1:${API_PORT}`, SITE_URL: WEB } },
  ],
});
