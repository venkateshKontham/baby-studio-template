import { Quote, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { categoryName } from "@/content/categories";
import type { Testimonial } from "@/content/types";
import { cn } from "@/lib/utils";

export function StarRating({ rating, className }: { rating: number; className?: string }) {
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn("size-4", i < rating ? "fill-primary text-primary" : "text-border")}
        />
      ))}
    </div>
  );
}

/** Testimonial card. Sample reviews are always labelled as such. */
export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col gap-5 rounded-theme-lg border border-border bg-card p-7 shadow-card",
        className,
      )}
      data-testid="testimonial-card"
    >
      <div className="flex items-center justify-between gap-3">
        <StarRating rating={testimonial.rating} />
        {testimonial.isSample ? <Badge variant="demo">Sample review</Badge> : null}
      </div>
      <Quote aria-hidden className="size-7 text-highlight" />
      <blockquote className="flex-1 font-display text-xl leading-snug">
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className="flex flex-col gap-1 border-t border-border pt-4 text-sm">
        <span className="font-medium">{testimonial.author}</span>
        <span className="text-muted-foreground">{categoryName(testimonial.category)} session</span>
      </figcaption>
    </figure>
  );
}
