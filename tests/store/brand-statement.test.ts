import { afterAll, expect, test } from "vitest";
import { createTestStore } from "./support/test-store";

const { store, setNow, givenBrandStatements, close } = createTestStore();
afterAll(close);

test("shows the only Brand Statement there is", async () => {
  await givenBrandStatements("La realidad tiene un sentido del humor extraño.");

  expect(await store.getBrandStatementOfTheDay()).toBe(
    "La realidad tiene un sentido del humor extraño.",
  );
});

test("changes the Brand Statement at midnight in Colombia, not in UTC", async () => {
  await givenBrandStatements("uno", "dos", "tres");

  setNow("2026-03-10T23:59:00-05:00"); // Already March 11 in UTC
  const lateAtNight = await store.getBrandStatementOfTheDay();
  setNow("2026-03-10T00:00:00-05:00");
  const sameDayEarlier = await store.getBrandStatementOfTheDay();
  setNow("2026-03-11T00:00:00-05:00");
  const nextDay = await store.getBrandStatementOfTheDay();

  expect(sameDayEarlier).toBe(lateAtNight);
  expect(nextDay).not.toBe(lateAtNight);
});

test("shows every Brand Statement before repeating one", async () => {
  await givenBrandStatements("uno", "dos", "tres");

  const shown: (string | null)[] = [];
  for (const day of ["10", "11", "12", "13"]) {
    setNow(`2026-03-${day}T12:00:00-05:00`);
    shown.push(await store.getBrandStatementOfTheDay());
  }

  expect(shown.slice(0, 3).sort()).toEqual(["dos", "tres", "uno"]);
  expect(shown[3]).toBe(shown[0]);
});

test("has no Brand Statement to show when none exist", async () => {
  await givenBrandStatements();

  expect(await store.getBrandStatementOfTheDay()).toBeNull();
});
