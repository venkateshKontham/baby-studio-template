"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-linked hero parallax. GSAP is used here (rather than Framer Motion)
 * because ScrollTrigger gives a smooth, scrubbed timeline across two layers.
 * Disabled entirely when the visitor prefers reduced motion.
 */
export function HeroParallax({ media, content }: { media: React.ReactNode; content: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(el.querySelector("[data-parallax-media]"), {
        yPercent: 14,
        scale: 1.06,
        ease: "none",
        scrollTrigger: trigger,
      });
      gsap.to(el.querySelector("[data-parallax-content]"), {
        yPercent: -10,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: trigger,
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="absolute inset-0">
      <div data-parallax-media className="absolute inset-0 will-change-transform">
        {media}
      </div>
      <div data-parallax-content className="relative h-full">
        {content}
      </div>
    </div>
  );
}
