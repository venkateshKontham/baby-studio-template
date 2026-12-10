"use client";

import { MotionConfig } from "framer-motion";

import { ThemeProvider } from "@/themes/theme-provider";

/** App-wide client providers. reducedMotion="user" honours prefers-reduced-motion for every Framer animation. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
