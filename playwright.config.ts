import { defineConfig, devices } from '@playwright/test';
import { getBaseUrl } from '@config/EnvConfig';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 1, // Limit to 1 worker to avoid rate limiting
  reporter: [
    ['html', { open: 'always' }], // Always open HTML report after test run
    ['json', { outputFile: 'test-results/results.json' }],
    ['allure-playwright'],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
    ['list'], // Console output with test progress
    ['github'] // GitHub Actions integration (if using CI/CD)
  ],
  use: {
    baseURL: getBaseUrl(),
    trace: 'on',
    screenshot: 'on',
    video: 'on',
    actionTimeout: 45000,
    navigationTimeout: 45000,
    viewport: { width: 1920, height: 1080 },
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        viewport: { width: 1920, height: 1080 },
      },
    },
  ],
});