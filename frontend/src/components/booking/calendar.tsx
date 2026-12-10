"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { parseDateKey, toDateKey } from "@/lib/format";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface CalendarProps {
  value: string | null;
  onChange: (dateKey: string) => void;
  isDateEnabled: (dateKey: string) => boolean;
  min: string;
  max: string;
}

function addDays(key: string, days: number) {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

/**
 * Accessible month calendar (date grid pattern): one tab stop, arrow keys move
 * by day/week, Home/End to week edges, PageUp/PageDown change month.
 */
export function Calendar({ value, onChange, isDateEnabled, min, max }: CalendarProps) {
  const initial = value ?? min;
  const [focusKey, setFocusKey] = useState(initial);
  const [month, setMonth] = useState(() => {
    const d = parseDateKey(initial);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(false);

  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7; // Monday-first
    const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const cells: (string | null)[] = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= daysInMonth; d++)
      cells.push(toDateKey(new Date(month.getFullYear(), month.getMonth(), d)));
    while (cells.length % 7) cells.push(null);
    return cells;
  }, [month]);

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focusKey}"]`)?.focus();
  }, [focusKey, month]);

  const minMonth = parseDateKey(min);
  const maxMonth = parseDateKey(max);
  const canPrev = month > new Date(minMonth.getFullYear(), minMonth.getMonth(), 1);
  const canNext = month < new Date(maxMonth.getFullYear(), maxMonth.getMonth(), 1);

  const moveFocus = (key: string) => {
    if (key < min || key > max) return;
    const d = parseDateKey(key);
    shouldFocus.current = true;
    setFocusKey(key);
    setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
  };

  const onKeyDown = (event: React.KeyboardEvent, key: string) => {
    const weekday = (parseDateKey(key).getDay() + 6) % 7;
    const moves: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -weekday,
      End: 6 - weekday,
      PageUp: -28,
      PageDown: 28,
    };
    if (event.key in moves) {
      event.preventDefault();
      moveFocus(addDays(key, moves[event.key]!));
    }
  };

  const changeMonth = (delta: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + delta, 1));
  const monthLabel = month.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const focusInMonth = days.includes(focusKey)
    ? focusKey
    : (days.find((d) => d && isDateEnabled(d)) ?? days.find(Boolean));

  return (
    <div
      className="w-full max-w-md rounded-theme-lg border border-border bg-card p-4 sm:p-6"
      data-testid="calendar"
    >
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          disabled={!canPrev}
          aria-label="Previous month"
          className="flex size-11 items-center justify-center rounded-pill hover:bg-accent disabled:opacity-30"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className="font-display text-xl" aria-live="polite" id="calendar-month">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => changeMonth(1)}
          disabled={!canNext}
          aria-label="Next month"
          className="flex size-11 items-center justify-center rounded-pill hover:bg-accent disabled:opacity-30"
          data-testid="calendar-next"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div role="grid" aria-labelledby="calendar-month" ref={gridRef}>
        <div role="row" className="grid grid-cols-7 text-center text-xs text-muted-foreground">
          {WEEKDAYS.map((d) => (
            <span role="columnheader" key={d} className="py-2" aria-label={d}>
              {d}
            </span>
          ))}
        </div>
        {Array.from({ length: days.length / 7 }, (_, row) => (
          <div role="row" key={row} className="grid grid-cols-7 gap-1">
            {days.slice(row * 7, row * 7 + 7).map((key, col) => {
              if (!key) return <span role="gridcell" key={`empty-${row}-${col}`} />;
              const enabled = isDateEnabled(key);
              const selected = key === value;
              const date = parseDateKey(key);
              return (
                <span role="gridcell" key={key} aria-selected={selected}>
                  <button
                    type="button"
                    data-date={key}
                    tabIndex={key === focusInMonth ? 0 : -1}
                    disabled={!enabled}
                    aria-disabled={!enabled}
                    aria-pressed={selected}
                    aria-label={`${date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}${enabled ? "" : ", unavailable"}`}
                    onClick={() => {
                      setFocusKey(key);
                      onChange(key);
                    }}
                    onKeyDown={(e) => onKeyDown(e, key)}
                    onFocus={() => setFocusKey(key)}
                    className={cn(
                      "mx-auto flex aspect-square w-full max-w-11 items-center justify-center rounded-pill text-sm transition-colors",
                      enabled
                        ? "hover:bg-accent"
                        : "cursor-not-allowed text-muted-foreground/40 line-through",
                      selected && "bg-primary font-semibold text-primary-foreground hover:bg-primary",
                    )}
                  >
                    {date.getDate()}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
