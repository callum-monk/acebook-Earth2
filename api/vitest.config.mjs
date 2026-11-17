// This config file uses ES module syntax (import/export), which is why it has
// a .mjs extension. The rest of the api uses CommonJS (require/module.exports).
import { defineConfig } from "vitest/config";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";

// Load test-specific environment variables (e.g. the test database URL)
const testEnv = parseEnv(readFileSync("./.env.test", "utf8"));

export default defineConfig({
  test: {
    globals: true, // Make describe, test, expect etc. available without importing
    environment: "node",
    env: testEnv,
    reporters: ["verbose"], // Give more useful output
    fileParallelism: false, // Make sure our test files run one after another
  },
});
