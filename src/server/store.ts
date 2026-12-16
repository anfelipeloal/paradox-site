import "server-only";
import { createStore, type Store } from "@/store";
import { createDatabase } from "./database";

// Next.js reloads modules during development; keeping the store here avoids opening a new
// set of database connections on every reload.
const cache = globalThis as typeof globalThis & { paradoxStore?: Store };

export function getStore(): Store {
  return (cache.paradoxStore ??= connectStore());
}

function connectStore(): Store {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is not set. See the README.");

  return createStore({
    db: createDatabase(databaseUrl),
    clock: { now: () => new Date() },
    // Failing loudly is deliberate: a silent stand-in could lose a real email or photo.
    email: { send: notConnected("Email (issue #5)") },
    images: {
      upload: notConnected("Image storage (issue #8)"),
      remove: notConnected("Image storage (issue #8)"),
    },
  });
}

function notConnected(service: string) {
  return async (): Promise<never> => {
    throw new Error(`${service} is not connected yet.`);
  };
}
