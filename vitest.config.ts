import { defineConfig, mergeConfig } from "vitest/config"

import viteConfig from "./vite.config.ts"

// Reuses vite.config.ts (aliases, React Compiler, Tailwind) so tests build code the same way the app does.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      css: false,
      restoreMocks: true,
      // src/plugins/env validates at import time and requires a TMDB token; tests never call TMDB.
      env: { VITE_TMDB_ACCESS_TOKEN: "test-token" },
      coverage: {
        provider: "v8",
        include: ["src/**/*.{ts,tsx}"],
        exclude: ["src/**/*.d.ts", "src/test/**", "src/main.tsx"],
      },
    },
  }),
)
