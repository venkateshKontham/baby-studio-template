import { publicEnv } from "@/lib/env";

/** Brand-level constants. Contact details come from configuration, never hardcoded. */
export const siteConfig = {
  name: "Baby Studio",
  tagline: "Little Moments, Forever Memories.",
  description:
    "Baby, newborn, maternity and family photography studio. Gentle, safe sessions and timeless portraits.",
  url: publicEnv.siteUrl,
} as const;
