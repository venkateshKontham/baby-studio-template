import { CalendarDays, Camera, Clock, Package } from "lucide-react";

import { categoryName } from "@/content/categories";
import { getPackage, PRICES_ARE_DEMO } from "@/content/packages";
import type { CategorySlug } from "@/content/types";
import { formatDateKey, formatDuration, formatPrice, formatTime } from "@/lib/format";

export interface BookingDraft {
  category: CategorySlug | null;
  packageId: string | null;
  date: string | null;
  time: string | null;
}

/** Live summary of the visitor's selections. */
export function BookingSummary({ draft }: { draft: BookingDraft }) {
  const pkg = draft.packageId ? getPackage(draft.packageId) : undefined;
  const rows = [
    { icon: Camera, label: "Session", value: draft.category ? categoryName(draft.category) : null },
    {
      icon: Package,
      label: "Package",
      value: pkg ? `${pkg.name} · ${formatDuration(pkg.durationMinutes)}` : null,
    },
    { icon: CalendarDays, label: "Date", value: draft.date ? formatDateKey(draft.date) : null },
    { icon: Clock, label: "Time", value: draft.time ? `${formatTime(draft.time)} IST` : null },
  ];
  return (
    <div className="rounded-theme-lg border border-border bg-card p-6" data-testid="booking-summary">
      <h2 className="text-2xl">Your booking</h2>
      <dl className="mt-5 flex flex-col gap-4 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="relative flex flex-col pl-7">
            <dt className="text-muted-foreground">
              <row.icon aria-hidden className="absolute top-0.5 left-0 size-4 text-primary" />
              {row.label}
            </dt>
            <dd className={row.value ? "font-medium" : "text-muted-foreground italic"}>
              {row.value ?? "Not selected yet"}
            </dd>
          </div>
        ))}
      </dl>
      {pkg ? (
        <div className="mt-6 flex items-baseline justify-between border-t border-border pt-5">
          <span className="text-sm text-muted-foreground">Package price</span>
          <span className="text-right">
            <span className="font-display text-2xl">{formatPrice(pkg.price)}</span>
            {PRICES_ARE_DEMO ? <span className="block text-xs text-muted-foreground">Demo price</span> : null}
          </span>
        </div>
      ) : null}
    </div>
  );
}
