export const APP_NAME = "Panda";
export const PASSWORDLESS_PREVIEW = (window as Window & { PANDA_PASSWORDLESS_PREVIEW?: boolean })
  .PANDA_PASSWORDLESS_PREVIEW === true;
// Server functions live next to the app on Vercel (app/api). Override for local development.
export const API_BASE: string = (import.meta.env.VITE_API_BASE as string | undefined) ?? "";
