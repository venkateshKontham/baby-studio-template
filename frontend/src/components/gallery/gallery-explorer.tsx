"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

import { EmptyState } from "@/components/feedback/feedback";
import { categories } from "@/content/categories";
import { CATEGORY_SLUGS, type CategorySlug, type GalleryImage } from "@/content/types";
import { cn } from "@/lib/utils";

import { GalleryGrid } from "./gallery-grid";

type Filter = CategorySlug | "all";

const isFilter = (value: string | null): value is Filter =>
  value === "all" || (CATEGORY_SLUGS as readonly string[]).includes(value ?? "");

/** Category filters + grid. The active filter is mirrored in ?category= so it can be shared. */
export function GalleryExplorer({ images }: { images: GalleryImage[] }) {
  const params = useSearchParams();
  const initial = params.get("category");
  const [filter, setFilter] = useState<Filter>(isFilter(initial) ? initial : "all");

  const visible = filter === "all" ? images : images.filter((img) => img.category === filter);
  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: "All", count: images.length },
    ...categories.map((c) => ({
      value: c.slug,
      label: c.shortName,
      count: images.filter((i) => i.category === c.slug).length,
    })),
  ];

  const select = (value: Filter) => {
    setFilter(value);
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", value);
    window.history.replaceState(null, "", url);
  };

  return (
    <div className="flex flex-col gap-10">
      <div
        role="group"
        aria-label="Filter photographs by category"
        className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
      >
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
          {options.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => select(option.value)}
                aria-pressed={active}
                data-testid={`filter-${option.value}`}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-pill border px-5 text-sm whitespace-nowrap transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/50",
                )}
              >
                {option.label}
                <span className={cn("text-xs", active ? "text-primary-foreground" : "text-muted-foreground")}>
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photographs
      </p>
      {visible.length ? (
        <GalleryGrid key={filter} images={visible} />
      ) : (
        <EmptyState title="No photographs yet" description="New work in this category is coming soon." />
      )}
    </div>
  );
}
