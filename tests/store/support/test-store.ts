import { createDatabase } from "@/server/database";
import { createStore } from "@/store";
import type { Email } from "@/store/ports";
import { storeTestDatabaseUrl } from "../../settings";
import { givenProducts, type GivenProduct } from "./given-products";

/** The real store on a real MySQL. Only the clock, email and image storage are replaced. */
export function createTestStore() {
  const db = createDatabase(storeTestDatabaseUrl);
  const sentEmails: Email[] = [];
  let now = new Date("2026-01-01T12:00:00Z");

  const store = createStore({
    db,
    clock: { now: () => now },
    email: {
      send: async (email) => {
        sentEmails.push(email);
      },
    },
    images: {
      upload: async ({ name }) => ({ id: name, url: `https://images.test/${name}` }),
      remove: async () => {},
    },
  });

  return {
    store,
    sentEmails,
    setNow: (instant: string) => {
      now = new Date(instant);
    },
    givenBrandStatements: async (...texts: string[]) => {
      await db.brandStatement.deleteMany();
      await db.brandStatement.createMany({
        data: texts.map((text, position) => ({ text, position })),
      });
    },
    givenProducts: (...products: GivenProduct[]) => givenProducts(db, products),
    close: () => db.$disconnect(),
  };
}
