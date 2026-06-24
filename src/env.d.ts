/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_APP_ENV: 'development' | 'production'
  readonly VITE_APP_BASE_API: string
  readonly VITE_APP_BASE_WS: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
