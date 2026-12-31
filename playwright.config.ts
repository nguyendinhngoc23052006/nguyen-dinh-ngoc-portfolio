import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const localChromium = "/opt/pw-browsers/chromium";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  timeout: 60_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 3 : undefined,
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
        // The built site on Cloudflare's own local server, so headers, redirects and addresses are the live ones.
        command: `${process.env.CI ? "" : "npm run build && "}npm run preview`,
        timeout: 120_000,
        url: "http://localhost:4321",
        reuseExistingServer: !process.env.CI,
      },
});
