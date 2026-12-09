import { describe, expect, it } from "vitest"

import { parseEnv } from "."

/** The smallest valid source: only the required TMDB token. */
const required = { VITE_TMDB_ACCESS_TOKEN: "token" }

describe("parseEnv", () => {
  it.each([
    ["an absolute https URL", "https://api.example.com/v1"],
    ["an absolute http URL", "http://localhost:8000"],
    ["a same-origin path", "/api"],
    ["an empty value", ""],
  ])("accepts %s as VITE_API_BASE_URL", (_case, value) => {
    expect(parseEnv({ ...required, VITE_API_BASE_URL: value })).toMatchObject({
      VITE_API_BASE_URL: value,
    })
  })

  it("applies defaults when only the TMDB token is set", () => {
    expect(parseEnv(required)).toEqual({
      VITE_API_BASE_URL: "",
      VITE_TMDB_ACCESS_TOKEN: "token",
      VITE_TMDB_API_BASE_URL: "https://api.themoviedb.org/3",
      VITE_TMDB_IMAGE_BASE_URL: "https://image.tmdb.org/t/p",
    })
  })

  it.each([
    ["a relative path without a leading slash", "api/v1"],
    ["a non-http protocol", "ftp://api.example.com"],
    ["a protocol-relative URL", "//api.example.com"],
    ["a protocol-relative URL written with a backslash", "/\\api.example.com"],
  ])("rejects %s", (_case, value) => {
    expect(() => parseEnv({ ...required, VITE_API_BASE_URL: value })).toThrow(/VITE_API_BASE_URL/)
  })

  it.each([
    ["missing", {}],
    ["blank", { VITE_TMDB_ACCESS_TOKEN: "   " }],
  ])("rejects a %s TMDB token", (_case, source) => {
    expect(() => parseEnv(source)).toThrow(/VITE_TMDB_ACCESS_TOKEN/)
  })

  it("rejects a TMDB API URL that is not https", () => {
    expect(() =>
      parseEnv({ ...required, VITE_TMDB_API_BASE_URL: "http://api.themoviedb.org/3" }),
    ).toThrow(/VITE_TMDB_API_BASE_URL/)
  })
})
