import { PlayfulDecor } from "@/components/decor/playful-decor";
import { StudioImage } from "@/components/media/studio-image";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

import { HeroParallax } from "./hero-parallax";
import { HeroSceneSlot } from "./hero-scene-slot";

interface HeroProps {
  image: ImageAsset;
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  /** Rendered above the title (e.g. breadcrumbs on inner pages). */
  topSlot?: React.ReactNode;
  size?: "home" | "page";
  /** Mount the Phase 3 3D scene slot (home page). */
  withSceneSlot?: boolean;
}

/**
 * Full-bleed photographic hero. The theme's `--hero-overlay` gradient keeps the
 * text readable over any photograph in every theme.
 */
export function Hero({
  image,
  eyebrow,
  title,
  description,
  actions,
  topSlot,
  size = "page",
  withSceneSlot = false,
}: HeroProps) {
  const media = (
    <>
      <StudioImage
        image={image}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0"
        showDemoBadge={false}
      />
      <div aria-hidden className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
      <div aria-hidden className="absolute inset-0 bg-background/55 sm:hidden" />
    </>
  );

  const content = (
    <div className="container-page flex h-full flex-col justify-center py-16">
      <div className={cn("flex max-w-xl flex-col gap-6", size === "home" && "max-w-2xl")}>
        {topSlot}
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1
          className={cn(
            "leading-[1.02] text-foreground",
            size === "home"
              ? "text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
              : "text-4xl sm:text-5xl lg:text-6xl",
          )}
        >
          {title}
        </h1>
        {description ? (
          <p className="max-w-lg text-lg leading-relaxed text-foreground/80 sm:text-xl">{description}</p>
        ) : null}
        {actions ? <div className="mt-2 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  );

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        size === "home"
          ? "min-h-[34rem] sm:min-h-[40rem] lg:h-[min(88vh,52rem)]"
          : "min-h-[26rem] lg:min-h-[30rem]",
      )}
      aria-label={title}
    >
      <div
        className={cn(
          "relative",
          size === "home" ? "min-h-[34rem] sm:min-h-[40rem] lg:h-full" : "min-h-[26rem] lg:min-h-[30rem]",
        )}
      >
        <HeroParallax media={media} content={content} />
        {withSceneSlot ? <HeroSceneSlot /> : null}
      </div>
      <PlayfulDecor />
      {image.isDemo ? (
        <span className="absolute right-4 bottom-4 z-10 rounded-pill bg-background/80 px-3 py-1 text-[0.7rem] text-foreground backdrop-blur-sm">
          Demo image
        </span>
      ) : null}
    </section>
  );
}
