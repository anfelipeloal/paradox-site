import { execSync } from "node:child_process";
import { storeTestDatabaseUrl } from "../../databases";

export default function migrateTestDatabase() {
  execSync("npx prisma migrate deploy", {
    env: { ...process.env, DATABASE_URL: storeTestDatabaseUrl },
    stdio: "pipe",
  });
}
