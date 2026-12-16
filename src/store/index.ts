import type { Database } from "@/server/database";
import { getBrandStatementOfTheDay } from "./brand-statement";
import type { Clock, EmailSender, ImageStorage } from "./ports";

export interface StoreDependencies {
  db: Database;
  clock: Clock;
  email: EmailSender;
  images: ImageStorage;
}

/**
 * The store operations: the only place where business rules live.
 * Pages, admin screens and scheduled tasks call these, and so do the tests.
 */
export function createStore(deps: StoreDependencies) {
  return {
    getBrandStatementOfTheDay: () => getBrandStatementOfTheDay(deps),
  };
}

export type Store = ReturnType<typeof createStore>;
