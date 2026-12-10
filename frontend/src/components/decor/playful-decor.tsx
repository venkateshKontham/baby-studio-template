import { cn } from "@/lib/utils";

/**
 * Playful illustrated accents (stars, clouds, dots). They are always rendered
 * but only displayed by themes that set `--decor-display: block` (Cute & Colorful),
 * so no page needs theme-specific markup.
 */
export function PlayfulDecor({ className, variant = "a" }: { className?: string; variant?: "a" | "b" }) {
  return (
    <div
      aria-hidden
      className={cn("theme-decor pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {variant === "a" ? (
        <>
          <Cloud className="absolute top-10 -left-6 w-40 text-highlight-2/80" />
          <Star className="absolute top-16 right-[12%] size-10 text-secondary" />
          <Star className="absolute right-[6%] bottom-12 size-6 text-highlight" />
          <Dots className="absolute bottom-6 left-[8%] w-24 text-primary/25" />
        </>
      ) : (
        <>
          <Cloud className="absolute -right-8 bottom-10 w-48 text-highlight/70" />
          <Star className="absolute top-12 left-[8%] size-8 text-highlight-2" />
          <Dots className="absolute top-10 right-[10%] w-24 text-primary/20" />
        </>
      )}
    </div>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5Z" />
    </svg>
  );
}

function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} fill="currentColor">
      <path d="M30 55a22 22 0 0 1-2-44 28 28 0 0 1 52 4 20 20 0 0 1 12 40Z" />
    </svg>
  );
}

function Dots({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 40" className={className} fill="currentColor">
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={8 + (i % 6) * 17} cy={10 + Math.floor(i / 6) * 20} r="3" />
      ))}
    </svg>
  );
}
