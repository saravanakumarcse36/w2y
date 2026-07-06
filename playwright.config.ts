import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end test configuration. Runs against a real production build
 * (not `next dev`) so tests catch build-time issues too, not just runtime
 * behavior. CI starts this automatically via the `webServer` block below —
 * locally, run `npm run build && npm start` once yourself if you want
 * faster iteration without rebuilding on every test run.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run build && npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
