"use client";

import { Palette } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useTheme } from "@/themes/theme-provider";
import { isThemeId, THEMES, type ThemeDefinition } from "@/themes/themes";

function Swatches({ theme, className }: { theme: ThemeDefinition; className?: string }) {
  return (
    <span className={cn("flex -space-x-1.5", className)} aria-hidden>
      {theme.swatches.map((color) => (
        <span
          key={color}
          className="size-4 rounded-full border border-black/10 shadow-xs"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}

/** Dropdown theme picker. The trigger always shows the active theme (indicator); items are a radio group. */
export function ThemeSelector({ compact = false, className }: { compact?: boolean; className?: string }) {
  const { theme, setTheme, themes } = useTheme();
  const active = THEMES[theme];

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        data-testid="theme-selector"
        aria-label={`Change theme. Current theme: ${active.label}`}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-pill border border-border bg-card/70 px-3 text-sm text-foreground transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50",
          className,
        )}
      >
        <Palette aria-hidden className="size-4 text-muted-foreground" />
        <Swatches theme={active} />
        <span className={cn("font-medium", compact && "sr-only")} data-testid="active-theme-label">
          {active.label}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Choose a look for the website</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={theme} onValueChange={(value) => isThemeId(value) && setTheme(value)}>
          {themes.map((option) => (
            <DropdownMenuRadioItem
              key={option.id}
              value={option.id}
              data-testid={`theme-option-${option.id}`}
            >
              <Swatches theme={option} />
              <span className="flex flex-col">
                <span>{option.label}</span>
                <span className="text-xs font-normal text-muted-foreground">{option.typography}</span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
