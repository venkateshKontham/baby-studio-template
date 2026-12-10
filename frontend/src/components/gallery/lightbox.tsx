"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { categoryName } from "@/content/categories";
import type { GalleryImage } from "@/content/types";

interface LightboxProps {
  images: GalleryImage[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
  /** Element to focus after closing (the lightbox opens from state, not a Radix trigger). */
  getReturnFocus?: () => HTMLElement | null;
}

/**
 * Accessible image lightbox: focus trap + Escape (Radix Dialog), arrow-key and
 * button navigation, swipe on touch devices, counter and caption announced.
 */
export function Lightbox({ images, index, onIndexChange, getReturnFocus }: LightboxProps) {
  const open = index !== null && images[index] !== undefined;
  const current = open ? images[index] : null;
  const count = images.length;

  const go = useCallback(
    (delta: number) => {
      if (index === null || count === 0) return;
      onIndexChange((index + delta + count) % count);
    },
    [index, count, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onIndexChange(null)}>
      <DialogContent
        className="inset-0 flex flex-col items-center justify-center p-4 sm:p-10"
        data-testid="lightbox"
        aria-describedby="lightbox-caption"
        onCloseAutoFocus={(event) => {
          const target = getReturnFocus?.();
          if (target) {
            event.preventDefault();
            target.focus();
          }
        }}
      >
        {current ? (
          <>
            <DialogTitle className="sr-only">
              {categoryName(current.category)} photograph {index! + 1} of {count}
            </DialogTitle>
            <div className="relative flex w-full max-w-6xl flex-1 items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  className="relative h-[min(78vh,64rem)] w-full touch-pan-y"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) go(1);
                    else if (info.offset.x > 80) go(-1);
                  }}
                >
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    fill
                    sizes="100vw"
                    className="object-contain select-none"
                    draggable={false}
                    placeholder={current.image.blurDataURL ? "blur" : "empty"}
                    blurDataURL={current.image.blurDataURL}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-4 flex w-full max-w-6xl items-center justify-between gap-4 text-white">
              <DialogDescription
                id="lightbox-caption"
                className="flex flex-wrap items-center gap-2 text-sm text-white/85"
              >
                <span>{current.caption}</span>
                {current.image.isDemo ? <Badge variant="demo">Demo image</Badge> : null}
              </DialogDescription>
              <p className="shrink-0 text-sm text-white/70" aria-live="polite" data-testid="lightbox-counter">
                {index! + 1} / {count}
              </p>
            </div>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute top-1/2 right-2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="size-6" />
            </button>
            <DialogClose
              aria-label="Close"
              className="absolute top-4 right-4 flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
            >
              <X className="size-6" />
            </DialogClose>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
