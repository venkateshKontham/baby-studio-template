import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { StudioImage } from "@/components/media/studio-image";
import type { PhotographyCategory } from "@/content/types";
import { cn } from "@/lib/utils";

/** Photography category tile: image, name and short summary; the whole card is one link. */
export function CategoryCard({ category, className }: { category: PhotographyCategory; className?: string }) {
  return (
    <Link
      href={`/photography/${category.slug}`}
      className={cn(
        "group flex h-full flex-col gap-4 rounded-theme-lg focus-visible:outline-offset-4",
        className,
      )}
    >
      <StudioImage
        fill
        image={category.coverImage}
        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 90vw"
        className="aspect-[4/5] rounded-theme-lg"
        imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-2xl">{category.shortName}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{category.summary}</p>
        </div>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        />
      </div>
    </Link>
  );
}
