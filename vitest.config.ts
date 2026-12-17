import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    include: ["tests/store/**/*.test.ts", "tests/seeders/**/*.test.ts"],
    globalSetup: ["tests/store/support/migrate.ts"],
    // Every test shares one real database, so files run one after another.
    fileParallelism: false,
  },
});
