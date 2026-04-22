/// <reference types="vitest" />
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    coverage: {
      provider: "v8",
      enabled: true,
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/",
        "dist/",
        "**/__tests__/",
        "**/*.config.{js,ts}",
        "**/*.d.ts",
        "build.mjs",
      ],
    },
  },
});
