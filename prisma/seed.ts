import "dotenv/config";
import { fileURLToPath } from "node:url";
import { connectDatabase } from "@/server/database";
import { runSeeders } from "./run-seeders";

const db = connectDatabase();
try {
  const { applied, missing } = await runSeeders(db, fileURLToPath(new URL("./seeders", import.meta.url)));

  console.log(applied.length ? `Seeders applied: ${applied.join(", ")}` : "Seeders: nothing changed.");
  for (const name of missing) {
    console.warn(`Seeder ${name} was applied before but its file is gone. Its data was left as it is.`);
  }
} finally {
  await db.$disconnect();
}
