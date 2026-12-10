import Link from "next/link";
import { Camera, Check, Clock, Images, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categoryName } from "@/content/categories";
import { addOnsFor, PRICES_ARE_DEMO } from "@/content/packages";
import type { PhotographyPackage } from "@/content/types";
import { formatDuration, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Package card: price, duration, edited photos, inclusions, optional add-ons and a booking CTA. */
export function PackageCard({
  pkg,
  showAddOns = true,
  className,
}: {
  pkg: PhotographyPackage;
  showAddOns?: boolean;
  className?: string;
}) {
  const extras = showAddOns ? addOnsFor(pkg) : [];
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-theme-lg border bg-card p-7 text-card-foreground shadow-card",
        pkg.popular ? "border-primary/50" : "border-border",
        className,
      )}
      data-testid="package-card"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline">
          <Camera aria-hidden />
          {categoryName(pkg.category)}
        </Badge>
        {pkg.popular ? (
          <Badge>
            <Sparkles aria-hidden />
            Most loved
          </Badge>
        ) : null}
      </div>
      <h3 className="mt-5 text-3xl">{pkg.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pkg.description}</p>

      <p className="mt-6 flex items-baseline gap-2">
        <span className="font-display text-4xl">{formatPrice(pkg.price)}</span>
        {PRICES_ARE_DEMO ? (
          <span
            className="text-xs font-medium tracking-wide text-muted-foreground uppercase"
            data-testid="demo-price"
          >
            Demo price
          </span>
        ) : null}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2 rounded-theme bg-muted px-3 py-2.5">
          <Clock aria-hidden className="size-4 text-primary" />
          <dt className="sr-only">Session duration</dt>
          <dd>{formatDuration(pkg.durationMinutes)}</dd>
        </div>
        <div className="flex items-center gap-2 rounded-theme bg-muted px-3 py-2.5">
          <Images aria-hidden className="size-4 text-primary" />
          <dt className="sr-only">Edited photographs</dt>
          <dd>{pkg.editedPhotos} edited photos</dd>
        </div>
      </dl>

      <h4 className="sr-only">Included</h4>
      <ul className="mt-6 flex flex-col gap-2.5 text-sm">
        {pkg.includes.map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>

      {extras.length ? (
        <details className="group mt-6 rounded-theme border border-border px-4 py-3 text-sm">
          <summary className="cursor-pointer font-medium marker:text-muted-foreground">
            Optional add-ons
          </summary>
          <ul className="mt-3 flex flex-col gap-2 text-muted-foreground">
            {extras.map((a) => (
              <li key={a.id} className="flex justify-between gap-4">
                <span>{a.name}</span>
                <span className="whitespace-nowrap text-foreground">
                  {formatPrice(a.price)}
                  {a.unit ? <span className="text-muted-foreground"> {a.unit}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      <div className="mt-auto pt-7">
        <Button asChild className="w-full" variant={pkg.popular ? "default" : "outline"}>
          <Link href={`/booking?category=${pkg.category}&package=${pkg.id}`}>Book {pkg.name}</Link>
        </Button>
      </div>
    </article>
  );
}
