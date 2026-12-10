"use client";

import { useSyncExternalStore } from "react";

/**
 * PHASE 3 INTEGRATION POINT for the React Three Fiber hero scene.
 *
 * Contract (Phase 3):
 *  - Replace the `null` render below with a lazily imported scene:
 *      const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false, loading: () => null })
 *  - Render it only when `capable` is true; otherwise keep the 2D hero (already rendered).
 *  - The slot is absolutely positioned above the hero photograph and below the text,
 *    and is `aria-hidden` (purely decorative).
 *
 * Capability rules already implemented: no reduced-motion preference, WebGL available,
 * and the browser has not requested reduced data usage.
 */
function detectCapability(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const noopSubscribe = () => () => {};

export function HeroSceneSlot() {
  const capable = useSyncExternalStore(noopSubscribe, detectCapability, () => false);
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      data-scene-slot
      data-3d-capable={capable}
    />
  );
}
