/// <reference types="vite/client" />

declare module '*.pdf' {
  const src: string;
  export default src;
}

interface ImportMetaEnv {
  /** Google Sheet "Publish to web" CSV address for the live price (set by the Pages workflow). */
  readonly VITE_PRICE_SHEET_CSV_URL?: string;
}
