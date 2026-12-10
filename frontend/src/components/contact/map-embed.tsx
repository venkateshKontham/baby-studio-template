import { MapPin } from "lucide-react";

import { contactConfig } from "@/config/site";

/**
 * Google Maps embed when NEXT_PUBLIC_MAPS_EMBED_URL is configured (google.com/maps/embed only);
 * otherwise an illustrated placeholder. The iframe is lazy-loaded and sandbox-friendly.
 */
export function MapEmbed() {
  if (contactConfig.mapsEmbedUrl) {
    return (
      <iframe
        title="Studio location on Google Maps"
        src={contactConfig.mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[4/3] w-full rounded-theme-lg border border-border sm:aspect-[16/9] lg:aspect-[21/9]"
      />
    );
  }

  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-theme-lg border border-dashed border-border bg-muted sm:aspect-[16/9] lg:aspect-[21/9]"
      data-testid="map-placeholder"
    >
      <svg
        aria-hidden
        className="absolute inset-0 size-full text-border"
        preserveAspectRatio="none"
        viewBox="0 0 400 300"
      >
        <path
          d="M0 80 C 100 60 160 140 260 110 S 380 60 400 90"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
        />
        <path d="M120 0 C 140 90 90 180 150 300" fill="none" stroke="currentColor" strokeWidth="10" />
        <path d="M0 220 C 120 200 260 260 400 210" fill="none" stroke="currentColor" strokeWidth="8" />
        <path d="M300 0 L 280 300" fill="none" stroke="currentColor" strokeWidth="6" />
      </svg>
      <div className="relative flex max-w-xs flex-col items-center gap-2 rounded-theme bg-card/90 p-5 text-center shadow-card backdrop-blur-sm">
        <MapPin aria-hidden className="size-6 text-primary" />
        <p className="font-medium">Map placeholder</p>
        <p className="text-sm text-muted-foreground">
          Add a Google Maps embed URL in <code className="text-xs">NEXT_PUBLIC_MAPS_EMBED_URL</code> to show
          the studio location.
        </p>
      </div>
    </div>
  );
}
