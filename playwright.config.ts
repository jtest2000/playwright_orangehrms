import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './modules',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'admin',
      testDir: './modules/admin/tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'customer',
      testDir: './modules/customer/tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'shared',
      testDir: './modules/shared/tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'pim',
      testDir: './modules/pim/tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'leave',
      testDir: './modules/leave/tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'time',
      testDir: './modules/time/tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'recruitment',
      testDir: './modules/recruitment/tests',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'myinfo',
      testDir: './modules/myinfo/tests',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
});
