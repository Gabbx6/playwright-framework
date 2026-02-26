import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  timeout: 300000, // In milliseconds, the maximum time each complete test can last.

  use: {
    headless: false,
    trace: "on-first-retry",
    // ⏱️ Timeout for each action (example: 60 seconds)
    actionTimeout: 60000, // Maximum time allowed for each individual action (example: page.click)
    navigationTimeout: 60000, // This is the maximum time allowed for navigation operations (page.goto)
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
