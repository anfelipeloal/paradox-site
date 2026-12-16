import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Generating the client does not need a database, so a missing value is not an error here.
    url: process.env.DATABASE_URL ?? "",
  },
});
