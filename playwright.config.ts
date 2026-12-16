import { defineConfig, devices } from "@playwright/test";
import { browserTestDatabaseUrl, scheduledTasksTestSecret } from "./tests/settings";

const url = "http://localhost:3100";

export default defineConfig({
  testDir: "tests/browser",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: url, locale: "es-CO", trace: "retain-on-failure" },
  // Most Customers arrive on a phone.
  projects: [{ name: "phone", use: { ...devices["Pixel 7"] } }],
  webServer: {
    command: "pnpm db:deploy && pnpm db:seed && pnpm dev -p 3100",
    url,
    env: {
      DATABASE_URL: browserTestDatabaseUrl,
      SCHEDULED_TASKS_SECRET: scheduledTasksTestSecret,
    },
    timeout: 120_000,
  },
});
