/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Validated in src/plugins/env; read it from `env` there. */
  readonly VITE_API_BASE_URL?: string
  readonly VITE_TMDB_ACCESS_TOKEN?: string
  readonly VITE_TMDB_API_BASE_URL?: string
  readonly VITE_TMDB_IMAGE_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
