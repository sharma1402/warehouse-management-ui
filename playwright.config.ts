import { defineConfig } from '@playwright/test'

declare const process: {
  env: Record<string, string | undefined>
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [
    ['list'],
    [
      'json',
      {
        outputFile:
          process.env.PLAYWRIGHT_JSON_OUTPUT_FILE ||
          'test-results/results.json',
      },
    ],
  ],
  use: {
    baseURL:
      process.env.UI_BASE_URL ||
      process.env.BASE_URL ||
      'http://localhost:5173',
    browserName: 'chromium',
    headless: true,
  },
})