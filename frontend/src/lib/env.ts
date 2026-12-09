/**
 * Public (browser-safe) configuration. Only NEXT_PUBLIC_* variables belong here;
 * they are inlined at build time. Never put secrets in NEXT_PUBLIC_* variables.
 */
export const publicEnv = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000",
  /** E.164 digits only, e.g. 15551234567. Empty disables WhatsApp links. */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
} as const;
