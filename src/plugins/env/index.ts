import { z } from "zod"

/**
 * Schema for the `VITE_*` variables the app reads. Add every new variable here, then read it from
 * `env` instead of `import.meta.env`, so a missing or malformed value fails at startup with a clear
 * message instead of breaking a request later.
 *
 * Remember: every `VITE_*` value is bundled into the client and is public. Never put secrets here.
 */
const envSchema = z.object({
  /**
   * Base URL of our own API: an absolute http(s) URL (`https://api.example.com/v1`), a path on the
   * same origin (`/api`), or empty to call the page origin.
   */
  VITE_API_BASE_URL: z
    .union([
      z.literal(""),
      // Same-origin path. `//host` and `/\host` are protocol-relative (URL parsers read `\` as
      // `/`), so they point to another origin and are rejected.
      z.string().regex(/^\/(?![/\\])/, "Must be a path starting with a single /"),
      z.url({ protocol: /^https?$/ }),
    ])
    .default(""),

  /**
   * TMDB API Read Access Token (v4 auth), sent as `Authorization: Bearer <token>`. Get one at
   * https://www.themoviedb.org/settings/api. It ships in the bundle, so use a free personal key.
   */
  VITE_TMDB_ACCESS_TOKEN: z.string().trim().min(1, "Set your TMDB API Read Access Token"),

  /** Base URL of the TMDB REST API (v3 endpoints). */
  VITE_TMDB_API_BASE_URL: z.url({ protocol: /^https$/ }).default("https://api.themoviedb.org/3"),

  /** Base URL of TMDB images; append a size and the file path, e.g. `/w342/abc.jpg`. */
  VITE_TMDB_IMAGE_BASE_URL: z.url({ protocol: /^https$/ }).default("https://image.tmdb.org/t/p"),
})

/** Validated environment variables. */
export type Env = z.infer<typeof envSchema>

/**
 * Validate raw environment variables against the schema.
 *
 * @param source - Raw variables, normally `import.meta.env`.
 * @returns The validated variables, with defaults applied.
 * @throws {Error} When a variable is invalid; the message lists every problem.
 */
export function parseEnv(source: Record<string, unknown>): Env {
  const result = envSchema.safeParse(source)

  if (!result.success) {
    throw new Error(
      `Invalid environment variables (check .env against .env.example):\n${z.prettifyError(result.error)}`,
    )
  }

  return result.data
}

/** Environment variables, validated once when the app starts. */
export const env = parseEnv(import.meta.env)
