import { defineConfig, devices } from "@playwright/test";
import { browserTestDatabaseUrl } from "./tests/databases";

const url = "http://localhost:3100";

export default defineConfig({
  testDir: "tests/browser",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: url, locale: "es-CO", trace: "retain-on-failure" },
  // Most Customers arrive on a phone.
  projects: [{ name: "phone", use: { ...devices["Pixel 7"] } }],
  webServer: {
    command: "npx prisma migrate deploy && npx prisma db seed && npx next dev -p 3100",
    url,
    env: { DATABASE_URL: browserTestDatabaseUrl },
    timeout: 120_000,
  },
});
