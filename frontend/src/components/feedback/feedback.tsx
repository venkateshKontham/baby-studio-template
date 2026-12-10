import type { LucideIcon } from "lucide-react";
import { AlertCircle, ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

/** Loading indicator. Announced to assistive technology via role="status". */
export function Spinner({ label = "Loading", className }: { label?: string; className?: string }) {
  return (
    <span role="status" className={cn("inline-flex items-center gap-2 text-muted-foreground", className)}>
      <span
        aria-hidden
        className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}

interface StateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ title, description, icon: Icon = ImageOff, action, className }: StateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-theme-lg border border-dashed border-border px-6 py-14 text-center",
        className,
      )}
    >
      <Icon aria-hidden className="size-8 text-muted-foreground" />
      <p className="font-display text-xl">{title}</p>
      {description ? <p className="max-w-md text-sm text-muted-foreground">{description}</p> : null}
      {action}
    </div>
  );
}

export function ErrorState({ title, description, icon: Icon = AlertCircle, action, className }: StateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center gap-3 rounded-theme-lg border border-destructive/30 bg-destructive/5 px-6 py-14 text-center",
        className,
      )}
    >
      <Icon aria-hidden className="size-8 text-destructive" />
      <p className="font-display text-xl">{title}</p>
      {description ? <p className="max-w-md text-sm text-muted-foreground">{description}</p> : null}
      {action}
    </div>
  );
}
