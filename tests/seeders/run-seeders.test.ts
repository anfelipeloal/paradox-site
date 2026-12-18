import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeEach, expect, test } from "vitest";
import { runSeeders } from "../../prisma/run-seeders";
import { createDatabase } from "@/server/database";
import { storeTestDatabaseUrl } from "../settings";

const db = createDatabase(storeTestDatabaseUrl);
afterAll(() => db.$disconnect());

beforeEach(async () => {
  await db.seeder.deleteMany();
  await db.brandStatement.deleteMany();
});

/**
 * Writes the seeder files into a new folder. Every run gets its own folder, so a seeder with the
 * same name but other contents is a fresh file, as it is after a deploy.
 */
function givenSeederFolder(files: Record<string, string>) {
  const folder = mkdtempSync(join(tmpdir(), "seeders-"));
  for (const [name, source] of Object.entries(files)) writeFileSync(join(folder, name), source);
  return folder;
}

/** A seeder that saves one Brand Statement, so the test can see that it ran. */
function savesStatement(position: number, text: string) {
  return `export default async function (db) {
    await db.brandStatement.upsert({
      where: { position: ${position} },
      create: { position: ${position}, text: ${JSON.stringify(text)} },
      update: { text: ${JSON.stringify(text)} },
    });
  }`;
}

const statements = () =>
  db.brandStatement.findMany({ orderBy: { position: "asc" }, select: { text: true } });

test("the first run applies every seeder, in file order", async () => {
  const folder = givenSeederFolder({
    "002-second.ts": savesStatement(1, "segunda"),
    "001-first.ts": savesStatement(1, "primera"),
  });

  expect(await runSeeders(db, folder)).toEqual({
    applied: ["001-first.ts", "002-second.ts"],
    missing: [],
  });
  // The second seeder ran last, so its text is the one that stays.
  expect(await statements()).toEqual([{ text: "segunda" }]);
});

test("a run where no seeder changed applies nothing", async () => {
  const files = { "001-first.ts": savesStatement(1, "primera") };
  await runSeeders(db, givenSeederFolder(files));
  // If the seeder ran again, this edit would be overwritten.
  await db.brandStatement.update({ where: { position: 1 }, data: { text: "editada en el admin" } });

  expect(await runSeeders(db, givenSeederFolder(files))).toEqual({ applied: [], missing: [] });
  expect(await statements()).toEqual([{ text: "editada en el admin" }]);
});

test("a changed seeder runs again, and so does a new one, but not the unchanged ones", async () => {
  await runSeeders(
    db,
    givenSeederFolder({
      "001-first.ts": savesStatement(1, "primera"),
      "002-second.ts": savesStatement(2, "segunda"),
    }),
  );

  const report = await runSeeders(
    db,
    givenSeederFolder({
      "001-first.ts": savesStatement(1, "primera"),
      "002-second.ts": savesStatement(2, "segunda, corregida"),
      "003-third.ts": savesStatement(3, "tercera"),
    }),
  );

  expect(report).toEqual({ applied: ["002-second.ts", "003-third.ts"], missing: [] });
  expect(await statements()).toEqual([
    { text: "primera" },
    { text: "segunda, corregida" },
    { text: "tercera" },
  ]);
});

test("a deleted seeder is reported as missing, and its data stays", async () => {
  await runSeeders(
    db,
    givenSeederFolder({
      "001-first.ts": savesStatement(1, "primera"),
      "002-sample.ts": savesStatement(2, "de muestra"),
    }),
  );

  const report = await runSeeders(
    db,
    givenSeederFolder({ "001-first.ts": savesStatement(1, "primera") }),
  );

  expect(report).toEqual({ applied: [], missing: ["002-sample.ts"] });
  expect(await statements()).toEqual([{ text: "primera" }, { text: "de muestra" }]);
});

test("a failing seeder leaves nothing behind, is not recorded and stops the run", async () => {
  const folder = givenSeederFolder({
    "001-first.ts": savesStatement(1, "primera"),
    "002-broken.ts": `export default async function (db) {
      await db.brandStatement.create({ data: { position: 2, text: "a medias" } });
      throw new Error("falta un dato");
    }`,
    "003-third.ts": savesStatement(3, "tercera"),
  });

  await expect(runSeeders(db, folder)).rejects.toThrow("Seeder 002-broken.ts failed: falta un dato");

  expect(await statements()).toEqual([{ text: "primera" }]);
  expect(await db.seeder.findMany({ select: { name: true } })).toEqual([{ name: "001-first.ts" }]);
});
