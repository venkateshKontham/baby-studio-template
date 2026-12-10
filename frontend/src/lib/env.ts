/**
 * Public (browser-safe) configuration. Only NEXT_PUBLIC_* variables belong here;
 * Next.js inlines them at build time. Never put secrets in NEXT_PUBLIC_* variables.
 *
 * Every business detail (phone, address, socials) is optional and comes from
 * configuration: the template never invents real contact details.
 */

const read = (value: string | undefined): string => (value ?? "").trim();

export const publicEnv = {
  siteUrl: read(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",
  apiBaseUrl: read(process.env.NEXT_PUBLIC_API_BASE_URL) || "http://localhost:8000",
  defaultTheme: read(process.env.NEXT_PUBLIC_DEFAULT_THEME),
  /** International format, digits only (e.g. 9198xxxxxxxx). Empty disables WhatsApp. */
  whatsappNumber: read(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  studioEmail: read(process.env.NEXT_PUBLIC_STUDIO_EMAIL),
  studioPhone: read(process.env.NEXT_PUBLIC_STUDIO_PHONE),
  studioAddress: read(process.env.NEXT_PUBLIC_STUDIO_ADDRESS),
  studioHours: read(process.env.NEXT_PUBLIC_STUDIO_HOURS),
  /** A Google Maps "Embed a map" URL (https://www.google.com/maps/embed?pb=...). */
  mapsEmbedUrl: read(process.env.NEXT_PUBLIC_MAPS_EMBED_URL),
  instagramUrl: read(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  facebookUrl: read(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  youtubeUrl: read(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  pinterestUrl: read(process.env.NEXT_PUBLIC_PINTEREST_URL),
} as const;
