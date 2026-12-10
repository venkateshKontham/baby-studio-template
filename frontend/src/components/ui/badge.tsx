import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-medium whitespace-nowrap [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        soft: "bg-secondary text-secondary-foreground",
        outline: "border border-border text-muted-foreground",
        /** Marks sample/demo content. Always visible, never decorative-only. */
        demo: "border border-dashed border-foreground/30 bg-background/85 text-foreground backdrop-blur-sm",
      },
    },
    defaultVariants: { variant: "soft" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
