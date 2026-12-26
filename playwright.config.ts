import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const localChromium = "/opt/pw-browsers/chromium";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:4321",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: existsSync(localChromium)
          ? { executablePath: localChromium }
          : {},
      },
    },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        // The built site, not the dev server: only the build carries the real
        // security policy, which once refused the gallery's own script.
        command:
          "npx astro build && npx astro preview; npx astro preview logs --follow",
        timeout: 120_000,
        url: "http://localhost:4321",
        reuseExistingServer: !process.env.CI,
      },
});
