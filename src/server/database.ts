import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

export type Database = PrismaClient;

/** Connects to the database named in the settings. */
export function connectDatabase(): Database {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is not set. See the README.");

  return createDatabase(databaseUrl);
}

export function createDatabase(databaseUrl: string): Database {
  const url = new URL(databaseUrl);

  return new PrismaClient({
    adapter: new PrismaMariaDb({
      host: url.hostname,
      port: Number(url.port || 3306),
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: url.pathname.slice(1),
      // Shared hosting allows few simultaneous connections.
      connectionLimit: 5,
      // MySQL 8 needs this to log in without TLS, which only happens on the same machine.
      allowPublicKeyRetrieval: ["127.0.0.1", "localhost"].includes(url.hostname),
    }),
  });
}
