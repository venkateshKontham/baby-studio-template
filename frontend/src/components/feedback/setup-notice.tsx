import { Settings2 } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Shown where a business detail has not been configured yet. It tells the
 * studio owner which variable to set, instead of displaying invented details.
 */
export function SetupNotice({
  title,
  envVar,
  children,
  className,
}: {
  title: string;
  envVar: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-theme border border-dashed border-border bg-muted/50 p-4 text-sm",
        className,
      )}
      data-testid={`setup-${envVar}`}
    >
      <Settings2 aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div className="flex flex-col gap-1">
        <p className="font-medium">{title}</p>
        <p className="text-muted-foreground">
          {children} <span className="whitespace-nowrap">Studio owner: set</span>{" "}
          <code className="rounded bg-background px-1.5 py-0.5 text-xs">{envVar}</code>.
        </p>
      </div>
    </div>
  );
}
