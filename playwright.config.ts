import { defineConfig, devices } from "@playwright/test";

const PORT = 3300;
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "off" },
  webServer: { command: `npx next start -p ${PORT}`, url: `http://localhost:${PORT}`, reuseExistingServer: false, timeout: 60_000, env: { FORM_RATE_LIMIT: "1000" } },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
