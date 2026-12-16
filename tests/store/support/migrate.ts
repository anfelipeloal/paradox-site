import { execSync } from "node:child_process";
import { storeTestDatabaseUrl } from "../../databases";

export default function migrateTestDatabase() {
  execSync("pnpm db:deploy", {
    env: { ...process.env, DATABASE_URL: storeTestDatabaseUrl },
    stdio: "pipe",
  });
}
