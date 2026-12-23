import { defineConfig, devices } from "@playwright/test";

/** Runs against the built site, served from the same folder as on GitHub Pages. */
const url = "http://localhost:4191/what-pc-do-i-need/";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL: url, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "node e2e/server.mjs", url, reuseExistingServer: !process.env.CI },
});
