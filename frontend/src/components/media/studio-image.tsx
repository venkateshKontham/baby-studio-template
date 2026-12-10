import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

interface StudioImageProps {
  image: ImageAsset;
  /** Responsive `sizes` hint so the browser downloads the right width. */
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  /** Fill the parent (parent must be positioned) instead of intrinsic sizing. */
  fill?: boolean;
  showDemoBadge?: boolean;
}

/**
 * Optimized photograph (next/image: responsive srcset, lazy loading, blur placeholder)
 * with the theme's image treatment and an explicit "Demo image" label for sample art.
 */
export function StudioImage({
  image,
  sizes,
  className,
  imageClassName,
  priority,
  fill,
  showDemoBadge = true,
}: StudioImageProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        sizes={sizes}
        priority={priority}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className={cn("themed-image object-cover", imageClassName)}
        {...(fill ? { fill: true } : { width: image.width, height: image.height })}
      />
      {image.isDemo && showDemoBadge ? (
        <Badge variant="demo" className="pointer-events-none absolute top-3 left-3 text-[0.7rem]">
          Demo image
        </Badge>
      ) : null}
    </div>
  );
}
