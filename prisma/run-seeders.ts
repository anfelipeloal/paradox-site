import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Prisma } from "@/generated/prisma/client";
import type { Database } from "@/server/database";

/** What a seeder file exports by default. Each seeder decides its own rules: upsert, delete or insert. */
export type Seeder = (db: Prisma.TransactionClient) => Promise<void>;

export interface SeedingReport {
  applied: string[];
  missing: string[];
}

/** Applies the seeders in the folder, in file name order. */
export async function runSeeders(db: Database, folder: string): Promise<SeedingReport> {
  const files = readdirSync(folder)
    .filter((name) => name.endsWith(".ts"))
    .sort();
  const recorded = new Map(
    (await db.seeder.findMany()).map(({ name, checksum }) => [name, checksum]),
  );
  const applied: string[] = [];

  for (const name of files) {
    const path = join(folder, name);
    const checksum = createHash("sha256").update(readFileSync(path)).digest("hex");
    if (recorded.get(name) === checksum) continue;

    const { default: seed }: { default: Seeder } = await import(pathToFileURL(path).href);

    // The seeder and its record are saved together: a seeder that fails leaves nothing behind
    // and runs again on the next deploy.
    try {
      await db.$transaction(
        async (tx) => {
          await seed(tx);
          const appliedAt = new Date();
          await tx.seeder.upsert({
            where: { name },
            create: { name, checksum, appliedAt },
            update: { checksum, appliedAt },
          });
        },
        { timeout: 120_000 },
      );
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      throw new Error(`Seeder ${name} failed: ${reason}`, { cause: error });
    }
    applied.push(name);
  }

  // A deleted seeder only stops running. Removing its data is a decision for another seeder to write.
  const missing = [...recorded.keys()].filter((name) => !files.includes(name)).sort();

  return { applied, missing };
}
