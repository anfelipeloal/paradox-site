import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

export type Database = PrismaClient;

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
