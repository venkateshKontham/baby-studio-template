"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { StudioImage } from "@/components/media/studio-image";
import type { GalleryImage } from "@/content/types";
import { cn } from "@/lib/utils";

import { Lightbox } from "./lightbox";

/**
 * Masonry-style photo grid (CSS columns keep each photo's natural aspect ratio).
 * Each tile is a button that opens the lightbox at that photo.
 */
export function GalleryGrid({
  images,
  className,
  columns = 3,
}: {
  images: GalleryImage[];
  className?: string;
  columns?: 2 | 3;
}) {
  const [index, setIndex] = useState<number | null>(null);
  // Last photo shown, so focus returns to its tile when the lightbox closes.
  const lastShown = useRef(0);
  const listRef = useRef<HTMLUListElement>(null);
  const changeIndex = (next: number | null) => {
    if (next !== null) lastShown.current = next;
    setIndex(next);
  };

  return (
    <>
      <ul
        ref={listRef}
        className={cn("columns-1 gap-5 sm:columns-2", columns === 3 && "lg:columns-3", className)}
        data-testid="gallery-grid"
      >
        {images.map((item, i) => (
          <motion.li
            key={item.id}
            layout="position"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.04 }}
            className="group relative mb-5 break-inside-avoid"
          >
            {/* The button holds only the photo, so its label ("Open photo: ...") is its whole accessible name.
                Caption and demo badge are visual layers beside it (WCAG 2.5.3 label in name). */}
            <button
              type="button"
              onClick={() => changeIndex(i)}
              className="relative block w-full overflow-hidden rounded-theme-lg text-left focus-visible:outline-offset-4"
              aria-label={`Open photo: ${item.caption}`}
              data-testid="gallery-item"
              data-category={item.category}
            >
              <StudioImage
                image={item.image}
                showDemoBadge={false}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                imageClassName="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
              />
            </button>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 rounded-b-theme-lg bg-linear-to-t from-black/60 to-transparent p-4 pt-12 text-sm text-white opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
            >
              <span>{item.caption}</span>
              <Expand className="size-4 shrink-0" />
            </span>
            {item.image.isDemo ? (
              <Badge variant="demo" className="pointer-events-none absolute top-3 left-3 text-[0.7rem]">
                Demo image
              </Badge>
            ) : null}
          </motion.li>
        ))}
      </ul>
      <Lightbox
        images={images}
        index={index}
        onIndexChange={changeIndex}
        getReturnFocus={() =>
          listRef.current?.querySelectorAll<HTMLElement>("[data-testid=gallery-item]")[lastShown.current] ??
          null
        }
      />
    </>
  );
}
