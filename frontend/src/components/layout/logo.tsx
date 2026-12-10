import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Brand mark: a crescent moon cradling a star (sleep, night, new life), drawn in theme colours. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden focusable="false">
      <circle cx="20" cy="20" r="19" fill="var(--secondary)" />
      <path d="M24.5 9.5a11 11 0 1 0 6 19.6A12.5 12.5 0 0 1 24.5 9.5Z" fill="var(--primary)" />
      <path
        d="m26.5 13.2.9 2 2.1.3-1.6 1.5.4 2.1-1.8-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3.9-2Z"
        fill="var(--primary)"
        opacity="0.85"
      />
    </svg>
  );
}

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={cn("group inline-flex items-center gap-2.5 rounded-theme", className)}
    >
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[-8deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-wide">{siteConfig.name}</span>
        <span className="mt-1 hidden text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase sm:block">
          Photography
        </span>
      </span>
      {/* Accessible name keeps the visible text first (WCAG 2.5.3 label in name). */}
      <span className="sr-only">, home</span>
    </Link>
  );
}
